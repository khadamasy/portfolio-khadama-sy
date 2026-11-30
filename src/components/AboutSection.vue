<template>
  <section id="a-propos" class="section">
    <div class="container">
      <SectionHeading eyebrow="À propos" title="Qui suis-je ?" />
      <div class="about">
        <div class="about__text" v-reveal>
          <p v-for="(p, i) in about.paragraphs" :key="i">{{ p }}</p>
          <ul class="about__contact" v-if="profile.location || profile.email">
            <li v-if="profile.location"><BaseIcon name="pin" :size="18" /> {{ profile.location }}</li>
            <li v-if="profile.email"><BaseIcon name="mail" :size="18" /> <a :href="'mailto:' + profile.email">{{ profile.email }}</a></li>
          </ul>
        </div>
        <div class="facts">
          <div v-for="(f, i) in about.facts" :key="f.label" class="fact card" v-reveal="i * 80">
            <span class="fact__icon"><BaseIcon :name="f.icon" /></span>
            <span class="fact__label">{{ f.label }}</span>
            <strong class="fact__value">{{ f.value }}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import BaseIcon from './BaseIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { about, profile } from '../data/profile.js'

export default {
  name: 'AboutSection',
  components: { BaseIcon, SectionHeading },
  setup() {
    return { about, profile }
  },
}
</script>
