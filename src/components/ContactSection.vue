<template>
  <section id="contact" class="section section--alt">
    <div class="container">
      <SectionHeading eyebrow="Contact" title="Travaillons ensemble" subtitle="Recruteurs, entreprises : je serai ravi d’échanger avec vous." />
      <div class="contact">
        <div class="contact__side" v-reveal>
          <a v-if="profile.email" :href="'mailto:' + profile.email" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="mail" /></span>
            <span><small>E-mail</small><strong>{{ profile.email }}</strong></span>
          </a>
          <a v-if="profile.phone" :href="'tel:' + profile.phone.replace(/\s/g, '')" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="phone" /></span>
            <span><small>Téléphone</small><strong>{{ profile.phone }}</strong></span>
          </a>
          <a v-if="profile.github" :href="profile.github" target="_blank" rel="noopener noreferrer" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="github" /></span>
            <span><small>GitHub</small><strong>{{ profile.github.replace('https://', '') }}</strong></span>
          </a>
          <a v-if="profile.linkedin" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="contact__item card">
            <span class="contact__icon"><BaseIcon name="linkedin" /></span>
            <span><small>LinkedIn</small><strong>Voir mon profil</strong></span>
          </a>
          <div class="contact__actions">
            <a v-if="profile.email" :href="'mailto:' + profile.email + '?subject=' + encodeURIComponent('Proposition / prise de contact')" class="btn btn--primary">
              <BaseIcon name="mail" :size="19" /> M’écrire un e-mail
            </a>
            <a :href="profile.cv" class="btn btn--ghost" download>
              <BaseIcon name="download" :size="19" /> Télécharger mon CV
            </a>
          </div>
        </div>
        <ContactForm v-reveal="120" />
      </div>
    </div>
  </section>
</template>

<script>
import BaseIcon from './BaseIcon.vue'
import SectionHeading from './SectionHeading.vue'
import ContactForm from './ContactForm.vue'
import { profile } from '../data/profile.js'

export default {
  name: 'ContactSection',
  components: { BaseIcon, SectionHeading, ContactForm },
  setup() {
    return { profile }
  },
}
</script>
