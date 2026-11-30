<template>
  <section id="competences" class="section section--alt">
    <div class="container">
      <SectionHeading eyebrow="Compétences" title="Compétences techniques" subtitle="Des réseaux à l'automatisation : les outils et technologies que je maîtrise." />
      <div class="skills">
        <article v-for="(s, i) in skills" :key="s.title" class="skill card" v-reveal="(i % 3) * 90">
          <div class="skill__head">
            <span class="skill__icon"><BaseIcon :name="s.icon" :size="24" /></span>
            <h3 class="skill__title">{{ s.title }}</h3>
          </div>
          <ul class="tags">
            <li v-for="item in s.items" :key="item" class="tag">
              <TechIcon :name="item" :size="18" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { skills } from '../data/profile.js'

export default {
  name: 'SkillsSection',
  components: { BaseIcon, TechIcon, SectionHeading },
  setup() {
    return { skills }
  },
}
</script>
