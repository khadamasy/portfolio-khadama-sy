<template>
  <section id="experiences" class="section">
    <div class="container">
      <SectionHeading :eyebrow="ui.expEyebrow" :title="ui.expTitle" />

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
          <h3>{{ ui.expEmptyTitle }}</h3>
          <p>{{ ui.expEmptyText }}</p>
          <div class="empty__actions">
            <a href="#projets" class="btn btn--ghost btn--sm" @click.prevent="go('projets')">{{ ui.viewProjects }}</a>
            <a href="#contact" class="btn btn--primary btn--sm" @click.prevent="go('contact')">{{ ui.contactMe }}</a>
          </div>
        </div>
      </div>

      <div v-if="certifications.length" class="certs">
        <h3 class="certs__title">{{ ui.certificationsTitle }}</h3>
        <ul class="certs__list">
          <li v-for="c in certifications" :key="c.name" class="card cert" v-reveal>
            <BaseIcon name="award" />
            <div>
              <strong>{{ c.name }}</strong>
              <span>{{ c.issuer }}<template v-if="c.year"> · {{ c.year }}</template></span>
            </div>
            <a v-if="c.url" :href="c.url" target="_blank" rel="noopener noreferrer" class="cert__link" :aria-label="ui.viewCertification + c.name">
              <BaseIcon name="external" :size="18" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { usePreferences } from '../composables/usePreferences.js'
import { scrollToSection } from '../composables/useActiveSection.js'

export default {
  name: 'ExperienceSection',
  components: { BaseIcon, TechIcon, SectionHeading },
  setup() {
    const { data, ui } = usePreferences()
    const experiences = computed(() => data.value.experiences)
    const certifications = computed(() => data.value.certifications)
    return { experiences, certifications, ui, go: scrollToSection }
  },
}
</script>
