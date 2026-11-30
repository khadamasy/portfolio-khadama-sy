<template>
  <form class="form card" novalidate @submit.prevent="submit">
    <div class="form__row">
      <div class="field" :class="{ 'field--error': errors.name }">
        <label for="cf-name">Nom complet</label>
        <input id="cf-name" v-model.trim="form.name" type="text" name="name" autocomplete="name" maxlength="80" :aria-invalid="errors.name ? 'true' : 'false'" aria-describedby="cf-name-err" />
        <p id="cf-name-err" class="field__error" v-if="errors.name">{{ errors.name }}</p>
      </div>
      <div class="field" :class="{ 'field--error': errors.email }">
        <label for="cf-email">Adresse e-mail</label>
        <input id="cf-email" v-model.trim="form.email" type="email" name="email" autocomplete="email" maxlength="120" :aria-invalid="errors.email ? 'true' : 'false'" aria-describedby="cf-email-err" />
        <p id="cf-email-err" class="field__error" v-if="errors.email">{{ errors.email }}</p>
      </div>
    </div>
    <div class="field">
      <label for="cf-subject">Objet <span class="field__opt">(facultatif)</span></label>
      <input id="cf-subject" v-model.trim="form.subject" type="text" name="subject" maxlength="120" />
    </div>
    <div class="field" :class="{ 'field--error': errors.message }">
      <label for="cf-message">Message</label>
      <textarea id="cf-message" v-model.trim="form.message" name="message" rows="5" maxlength="2000" :aria-invalid="errors.message ? 'true' : 'false'" aria-describedby="cf-message-err"></textarea>
      <p id="cf-message-err" class="field__error" v-if="errors.message">{{ errors.message }}</p>
    </div>

    <!-- Champ piège invisible contre les robots (honeypot) -->
    <div class="hp" aria-hidden="true">
      <label for="cf-website">Ne pas remplir</label>
      <input id="cf-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
    </div>

    <button type="submit" class="btn btn--primary" :disabled="status === 'sending'">
      <BaseIcon name="send" :size="18" />
      {{ status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message' }}
    </button>

    <p v-if="feedback" class="form__feedback" :class="'form__feedback--' + feedbackType" role="status" aria-live="polite">
      <BaseIcon :name="feedbackType === 'ok' ? 'check' : 'alert'" :size="18" /> {{ feedback }}
    </p>
  </form>
</template>

<script>
import { reactive, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { profile } from '../data/profile.js'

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
      errors.name = safeName.length >= 2 ? '' : 'Indiquez votre nom (2 caractères minimum).'
      errors.email = EMAIL_RE.test(safeEmail) ? '' : 'Indiquez une adresse e-mail valide.'
      errors.message = safeMsg.length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.'
      return !errors.name && !errors.email && !errors.message
    }
    const say = (msg, type) => { feedback.value = msg; feedbackType.value = type }
    const reset = () => { form.name = form.email = form.subject = form.message = '' }

    const submit = async () => {
      feedback.value = ''
      // Détection anti-robot : champ honeypot rempli ou soumission en moins de 1,5 s
      if (form.website || Date.now() - mountedAt < 1500) return
      if (!validate()) { say('Merci de corriger les champs indiqués.', 'error'); return }
      if (Date.now() - lastSent < 30000) { say('Message déjà envoyé. Patientez quelques secondes avant d’en envoyer un autre.', 'error'); return }

      const safeName = cleanSingleLine(form.name, 80)
      const safeEmail = cleanSingleLine(form.email, 120)
      const safeSubject = cleanSingleLine(form.subject, 120) || `Contact portfolio — ${safeName}`
      const safeMessage = cleanMultiLine(form.message, 2000)

      // 1) Service de formulaire (Formspree) s'il est configuré et validé
      if (profile.formEndpoint) {
        if (!FORMSPREE_RE.test(profile.formEndpoint)) {
          say('Adresse du service de formulaire non valide.', 'error')
          return
        }
        status.value = 'sending'
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000)
        try {
          const res = await fetch(profile.formEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: safeName, email: safeEmail, subject: safeSubject, message: safeMessage, _replyto: safeEmail }),
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            signal: controller.signal,
          })
          if (!res.ok) throw new Error(String(res.status))
          lastSent = Date.now(); reset()
          say('Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.', 'ok')
        } catch (e) {
          say('L’envoi a échoué. Réessayez, ou écrivez-moi directement par e-mail.', 'error')
        } finally {
          clearTimeout(timeoutId)
          status.value = 'idle'
        }
        return
      }

      // 2) Sinon : ouverture de la messagerie avec le message pré-rempli et nettoyé
      if (!profile.email || !EMAIL_RE.test(profile.email)) {
        say('Le formulaire n’est pas encore relié à une adresse e-mail.', 'error')
        return
      }
      const body = `${safeMessage}\n\n— ${safeName} (${safeEmail})`
      window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(body)}`
      lastSent = Date.now()
      say('Votre messagerie s’ouvre avec le message pré-rempli : il ne reste plus qu’à l’envoyer.', 'ok')
    }

    return { form, errors, status, feedback, feedbackType, submit }
  },
}
</script>
