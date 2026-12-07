<template>
  <form class="form card" novalidate @submit.prevent="submit">
    <div class="form__row">
      <div class="field" :class="{ 'field--error': errors.name }">
        <label for="cf-name">{{ ui.formName }}</label>
        <input id="cf-name" v-model.trim="form.name" type="text" name="name" autocomplete="name" maxlength="80" :aria-invalid="errors.name ? 'true' : 'false'" aria-describedby="cf-name-err" />
        <p id="cf-name-err" class="field__error" v-if="errors.name">{{ errors.name }}</p>
      </div>
      <div class="field" :class="{ 'field--error': errors.email }">
        <label for="cf-email">{{ ui.formEmail }}</label>
        <input id="cf-email" v-model.trim="form.email" type="email" name="email" autocomplete="email" maxlength="120" :aria-invalid="errors.email ? 'true' : 'false'" aria-describedby="cf-email-err" />
        <p id="cf-email-err" class="field__error" v-if="errors.email">{{ errors.email }}</p>
      </div>
    </div>
    <div class="field">
      <label for="cf-subject">{{ ui.formSubject }} <span class="field__opt">{{ ui.formOptional }}</span></label>
      <input id="cf-subject" v-model.trim="form.subject" type="text" name="subject" maxlength="120" />
    </div>
    <div class="field" :class="{ 'field--error': errors.message }">
      <label for="cf-message">{{ ui.formMessage }}</label>
      <textarea id="cf-message" v-model.trim="form.message" name="message" rows="5" maxlength="2000" :aria-invalid="errors.message ? 'true' : 'false'" aria-describedby="cf-message-err"></textarea>
      <p id="cf-message-err" class="field__error" v-if="errors.message">{{ errors.message }}</p>
    </div>

    <!-- Champ piège invisible contre les robots (honeypot) -->
    <div class="hp" aria-hidden="true">
      <label for="cf-website">{{ ui.formHoneypot }}</label>
      <input id="cf-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
    </div>

    <button type="submit" class="btn btn--primary" :disabled="status === 'sending'">
      <BaseIcon name="send" :size="18" />
      {{ status === 'sending' ? ui.formSending : ui.formSubmit }}
    </button>

    <p v-if="feedback" class="form__feedback" :class="'form__feedback--' + feedbackType" role="status" aria-live="polite">
      <BaseIcon :name="feedbackType === 'ok' ? 'check' : 'alert'" :size="18" /> {{ feedback }}
    </p>
  </form>
</template>

<script>
import { computed, reactive, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { usePreferences } from '../composables/usePreferences.js'

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const FORMSPREE_RE = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/

// Nettoyage anti-injection d'en-têtes (CRLF) et caractères de contrôle
const cleanSingleLine = (str, max = 120) =>
  String(str || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

const cleanMultiLine = (str, max = 2000) =>
  String(str || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max)

export default {
  name: 'ContactForm',
  components: { BaseIcon },
  setup() {
    const { data, ui } = usePreferences()
    const profile = computed(() => data.value.profile)
    const form = reactive({ name: '', email: '', subject: '', message: '', website: '' })
    const errors = reactive({ name: '', email: '', message: '' })
    const status = ref('idle')
    const feedback = ref('')
    const feedbackType = ref('ok')
    const mountedAt = Date.now()
    let lastSent = 0

    const validate = () => {
      const safeName = cleanSingleLine(form.name, 80)
      const safeEmail = cleanSingleLine(form.email, 120)
      const safeMsg = cleanMultiLine(form.message, 2000)
      errors.name = safeName.length >= 2 ? '' : ui.value.errName
      errors.email = EMAIL_RE.test(safeEmail) ? '' : ui.value.errEmail
      errors.message = safeMsg.length >= 10 ? '' : ui.value.errMessage
      return !errors.name && !errors.email && !errors.message
    }
    const say = (msg, type) => { feedback.value = msg; feedbackType.value = type }
    const reset = () => { form.name = form.email = form.subject = form.message = '' }

    const submit = async () => {
      feedback.value = ''
      // Détection anti-robot : champ honeypot rempli ou soumission en moins de 1,5 s
      if (form.website || Date.now() - mountedAt < 1500) return
      if (!validate()) { say(ui.value.errFixFields, 'error'); return }
      if (Date.now() - lastSent < 30000) { say(ui.value.errRateLimit, 'error'); return }

      const safeName = cleanSingleLine(form.name, 80)
      const safeEmail = cleanSingleLine(form.email, 120)
      const safeSubject = cleanSingleLine(form.subject, 120) || `${ui.value.formSubjectPrefix}${safeName}`
      const safeMessage = cleanMultiLine(form.message, 2000)

      // 1) Service de formulaire (Formspree) s'il est configuré et validé
      if (profile.value.formEndpoint) {
        if (!FORMSPREE_RE.test(profile.value.formEndpoint)) {
          say(ui.value.errInvalidEndpoint, 'error')
          return
        }
        status.value = 'sending'
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000)
        try {
          const res = await fetch(profile.value.formEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: safeName, email: safeEmail, subject: safeSubject, message: safeMessage, _replyto: safeEmail }),
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            signal: controller.signal,
          })
          if (!res.ok) throw new Error(String(res.status))
          lastSent = Date.now(); reset()
          say(ui.value.okSent, 'ok')
        } catch (e) {
          say(ui.value.errSendFailed, 'error')
        } finally {
          clearTimeout(timeoutId)
          status.value = 'idle'
        }
        return
      }

      // 2) Sinon : ouverture de la messagerie avec le message pré-rempli et nettoyé
      if (!profile.value.email || !EMAIL_RE.test(profile.value.email)) {
        say(ui.value.errNoEmail, 'error')
        return
      }
      const body = `${safeMessage}\n\n— ${safeName} (${safeEmail})`
      window.location.href = `mailto:${encodeURIComponent(profile.value.email)}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(body)}`
      lastSent = Date.now()
      say(ui.value.okMailto, 'ok')
    }

    return { form, errors, status, feedback, feedbackType, submit, ui }
  },
}
</script>
