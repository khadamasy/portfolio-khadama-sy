<template>
  <a href="#contenu" class="skip-link">{{ ui.skipToContent }}</a>
  <AppHeader />
  <main id="contenu" class="page-main">
    <Transition name="page" mode="out-in">
      <HeroSection v-if="active === 'accueil'" key="accueil" />
      <AboutSection v-else-if="active === 'a-propos'" key="a-propos" />
      <SkillsSection v-else-if="active === 'competences'" key="competences" />
      <ExperienceSection v-else-if="active === 'experiences'" key="experiences" />
      <ProjectsSection v-else-if="active === 'projets'" key="projets" />
      <EducationSection v-else-if="active === 'formation'" key="formation" />
      <ContactSection v-else-if="active === 'contact'" key="contact" />
    </Transition>
  </main>
  <AppFooter />
</template>

<script>
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import EducationSection from './components/EducationSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import { useActiveSection } from './composables/useActiveSection.js'
import { usePreferences } from './composables/usePreferences.js'

export default {
  name: 'App',
  components: {
    AppHeader,
    HeroSection,
    AboutSection,
    SkillsSection,
    ExperienceSection,
    ProjectsSection,
    EducationSection,
    ContactSection,
    AppFooter,
  },
  setup() {
    const active = useActiveSection()
    const { ui } = usePreferences()
    return { active, ui }
  },
}
</script>
