<template>
  <section id="formation" class="section">
    <div class="container">
      <SectionHeading eyebrow="Formation" title="Parcours académique" />
      <ol class="timeline">
        <li v-for="(e, i) in education" :key="e.degree" class="timeline__item" v-reveal="i * 80">
          <span class="timeline__dot"><BaseIcon name="graduation" :size="18" /></span>
          <div class="card timeline__card">
            <p class="timeline__period">{{ e.period }}</p>
            <h3 class="timeline__title">{{ e.degree }}</h3>
            <p class="timeline__meta">
              <BaseIcon name="building" :size="16" /> {{ e.school }}
            </p>
            <div class="badges">
              <span v-if="e.mention" class="badge badge--gold"><BaseIcon name="award" :size="16" /> {{ e.mention }}</span>
              <span v-if="e.speciality" class="badge"><BaseIcon name="shield" :size="16" /> {{ e.speciality }}</span>
            </div>
            <ul v-if="e.domains" class="tags tags--sm">
              <li v-for="d in e.domains" :key="d" class="tag">
                <TechIcon :name="d" :size="15" />
                <span>{{ d }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { education } from '../data/profile.js'

export default {
  name: 'EducationSection',
  components: { BaseIcon, TechIcon, SectionHeading },
  setup() {
    return { education }
  },
}
</script>
