<template>
  <section id="projets" class="section section--alt">
    <div class="container">
      <SectionHeading :eyebrow="ui.projectsEyebrow" :title="ui.projectsTitle" :subtitle="ui.projectsSubtitle" />
      <div class="projects">
        <article v-for="(p, i) in projects" :key="p.slug" class="project card" v-reveal="i * 120">
          <div class="project__media" :class="{ 'project__media--icon': !p.image }">
            <img v-if="p.image" :src="p.image" :alt="ui.projectPreviewAlt + p.title" loading="lazy" />
            <span v-else class="project__bigicon"><BaseIcon :name="p.icon" :size="64" /></span>
          </div>
          <div class="project__body">
            <ul class="tags tags--sm">
              <li v-for="t in p.tags" :key="t" class="tag">
                <TechIcon :name="t" :size="15" />
                <span>{{ t }}</span>
              </li>
            </ul>
            <h3 class="project__title">{{ p.title }}</h3>
            <p class="project__short">{{ p.short }}</p>
            <div class="project__actions">
              <button type="button" class="btn btn--ghost btn--sm project__more" @click="openProject(p.slug, $event)">
                {{ ui.viewDetail }} <BaseIcon name="arrowRight" :size="17" />
              </button>
              <a
                v-for="l in safeLinks(p.links)"
                :key="l.url"
                :href="l.url"
                target="_blank"
                rel="noopener noreferrer"
                referrerpolicy="no-referrer"
                class="btn btn--primary btn--sm"
              >
                <BaseIcon :name="l.url.includes('github.com') ? 'github' : 'external'" :size="16" />
                {{ l.label }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <ProjectModal v-if="current" :project="current" @close="closeProject" />
  </section>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import SectionHeading from './SectionHeading.vue'
import ProjectModal from './ProjectModal.vue'
import { usePreferences } from '../composables/usePreferences.js'

export default {
  name: 'ProjectsSection',
  components: { BaseIcon, TechIcon, SectionHeading, ProjectModal },
  setup() {
    const { data, ui } = usePreferences()
    const projects = computed(() => data.value.projects)
    const slug = ref('')
    let opener = null
    const current = computed(() => projects.value.find((p) => p.slug === slug.value) || null)

    // Chaque projet a son adresse partageable : #projet-<slug>
    const readHash = () => {
      const m = location.hash.match(/^#projet-(.+)$/)
      slug.value = m && projects.value.some((p) => p.slug === m[1]) ? m[1] : ''
    }
    const openProject = (s, ev) => {
      opener = ev && ev.currentTarget
      slug.value = s
      history.pushState(null, '', `#projet-${s}`)
    }
    const closeProject = () => {
      slug.value = ''
      history.pushState(null, '', '#projets')
      if (opener) opener.focus()
    }
    const safeLinks = (links) =>
      (links || []).filter((l) => l && typeof l.url === 'string' && (/^https:\/\/[^\s]+$/i.test(l.url) || /^\/[^\s/][^\s]*$/.test(l.url)))

    onMounted(() => { readHash(); window.addEventListener('popstate', readHash) })
    onBeforeUnmount(() => window.removeEventListener('popstate', readHash))

    return { projects, ui, current, openProject, closeProject, safeLinks }
  },
}
</script>
