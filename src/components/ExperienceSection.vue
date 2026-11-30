<template>
  <section id="experiences" class="section">
    <div class="container">
      <SectionHeading eyebrow="Parcours" title="Expériences professionnelles" />

      <ol v-if="experiences.length" class="timeline">
        <li v-for="(e, i) in experiences" :key="e.role + e.company" class="timeline__item" v-reveal="i * 80">
          <span class="timeline__dot"><BaseIcon name="briefcase" :size="18" /></span>
          <div class="card timeline__card">
            <p class="timeline__period">{{ e.period }}</p>
            <h3 class="timeline__title">{{ e.role }}</h3>
            <p class="timeline__meta">{{ e.company }}<span v-if="e.place"> · {{ e.place }}</span></p>
            <ul v-if="e.tasks && e.tasks.length" class="list">
              <li v-for="t in e.tasks" :key="t"><BaseIcon name="check" :size="16" /> {{ t }}</li>
            </ul>
            <ul v-if="e.tags && e.tags.length" class="tags tags--sm">
              <li v-for="t in e.tags" :key="t" class="tag">
                <TechIcon :name="t" :size="15" />
                <span>{{ t }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>

      <div v-else class="card empty" v-reveal>
        <span class="empty__icon"><BaseIcon name="briefcase" :size="28" /></span>
        <div>
          <h3>Mes expériences professionnelles seront bientôt présentées ici.</h3>
          <p>En attendant, découvrez mes projets ou contactez-moi pour en savoir plus sur mon parcours.</p>
          <div class="empty__actions">
            <a href="#projets" class="btn btn--ghost btn--sm" @click.prevent="go('projets')">Voir mes projets</a>
            <a href="#contact" class="btn btn--primary btn--sm" @click.prevent="go('contact')">Me contacter</a>
          </div>
        </div>
      </div>

      <div v-if="certifications.length" class="certs">
        <h3 class="certs__title">Certifications</h3>
        <ul class="certs__list">
          <li v-for="c in certifications" :key="c.name" class="card cert" v-reveal>
            <BaseIcon name="award" />
            <div>
              <strong>{{ c.name }}</strong>
              <span>{{ c.issuer }}<template v-if="c.year"> · {{ c.year }}</template></span>
            </div>
            <a v-if="c.url" :href="c.url" target="_blank" rel="noopener noreferrer" class="cert__link" :aria-label="'Voir la certification ' + c.name">
              <BaseIcon name="external" :size="18" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { certifications, experiences } from '../data/profile.js'
import { scrollToSection } from '../composables/useActiveSection.js'

export default {
  name: 'ExperienceSection',
  components: { BaseIcon, TechIcon, SectionHeading },
  setup() {
    return { experiences, certifications, go: scrollToSection }
  },
}
</script>
