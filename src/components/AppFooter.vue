<template>
  <footer class="footer">
    <div class="container footer__bar">
      <p>© {{ year }} {{ profile.name }} — {{ profile.title }}</p>
      <div class="socials socials--sm">
        <a v-if="profile.github" :href="profile.github" target="_blank" rel="noopener noreferrer" class="social" aria-label="GitHub"><BaseIcon name="github" :size="19" /></a>
        <a v-if="profile.linkedin" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="social" aria-label="LinkedIn"><BaseIcon name="linkedin" :size="19" /></a>
        <a v-if="profile.email" :href="'mailto:' + profile.email" class="social" :aria-label="ui.emailLabel"><BaseIcon name="mail" :size="19" /></a>
      </div>
    </div>
    <button v-show="showTop" type="button" class="to-top" :aria-label="ui.backToTop" @click="toTop">
      <BaseIcon name="arrowUp" :size="22" />
    </button>
  </footer>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { usePreferences } from '../composables/usePreferences.js'

export default {
  name: 'AppFooter',
  components: { BaseIcon },
  setup() {
    const { data, ui } = usePreferences()
    const profile = computed(() => data.value.profile)
    const showTop = ref(false)
    const onScroll = () => { showTop.value = window.scrollY > 600 }
    onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
    onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
    const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
    return { profile, ui, year: new Date().getFullYear(), showTop, toTop }
  },
}
</script>
