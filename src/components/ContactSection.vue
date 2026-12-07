<template>
  <section id="contact" class="section section--alt">
    <div class="container">
      <SectionHeading :eyebrow="ui.contactEyebrow" :title="ui.contactTitle" :subtitle="ui.contactSubtitle" />
      <div class="contact">
        <div class="contact__side" v-reveal>
          <a v-if="profile.email" :href="'mailto:' + profile.email" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="mail" /></span>
            <span><small>{{ ui.emailLabel }}</small><strong>{{ profile.email }}</strong></span>
          </a>
          <a v-if="profile.phone" :href="'tel:' + profile.phone.replace(/\s/g, '')" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="phone" /></span>
            <span><small>{{ ui.phoneLabel }}</small><strong>{{ profile.phone }}</strong></span>
          </a>
          <a v-if="profile.github" :href="profile.github" target="_blank" rel="noopener noreferrer" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="github" /></span>
            <span><small>GitHub</small><strong>{{ profile.github.replace('https://', '') }}</strong></span>
          </a>
          <a v-if="profile.linkedin" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="linkedin" /></span>
            <span><small>LinkedIn</small><strong>{{ ui.viewProfile }}</strong></span>
          </a>
          <div class="contact__actions">
            <a v-if="profile.email" :href="'mailto:' + profile.email + '?subject=' + encodeURIComponent(ui.emailSubjectDefault)" class="btn btn--primary">
              <BaseIcon name="mail" :size="19" /> {{ ui.writeEmail }}
            </a>
            <a :href="profile.cv" class="btn btn--ghost" download>
              <BaseIcon name="download" :size="19" /> {{ ui.downloadCv }}
            </a>
          </div>
        </div>
        <ContactForm v-reveal="120" />
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import BaseIcon from './BaseIcon.vue'
import SectionHeading from './SectionHeading.vue'
import ContactForm from './ContactForm.vue'
import { usePreferences } from '../composables/usePreferences.js'

export default {
  name: 'ContactSection',
  components: { BaseIcon, SectionHeading, ContactForm },
  setup() {
    const { data, ui } = usePreferences()
    const profile = computed(() => data.value.profile)
    return { profile, ui }
  },
}
</script>
