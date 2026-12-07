<template>
  <section id="accueil" class="hero">
    <div class="hero__bg" aria-hidden="true">
      <svg class="hero__net" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <g class="hero__links">
          <line v-for="(l, i) in links" :key="'l' + i" :x1="l[0]" :y1="l[1]" :x2="l[2]" :y2="l[3]" />
        </g>
        <circle v-for="(n, i) in nodes" :key="'n' + i" :cx="n[0]" :cy="n[1]" :r="n[2]" class="hero__node" />
      </svg>
    </div>

    <div class="container hero__grid">
      <div class="hero__text">
        <p class="eyebrow" v-reveal><span class="eyebrow__dot"></span>{{ profile.title }}</p>
        <h1 class="hero__title" v-reveal="80">
          {{ ui.heroGreeting }}<br /><span class="gradient-text">{{ profile.name }}</span>
        </h1>
        <p class="hero__role" v-reveal="160" aria-live="polite">
          <BaseIcon name="layers" :size="20" />
          <span>{{ typed }}</span><span class="caret" aria-hidden="true"></span>
        </p>
        <p class="hero__lead" v-reveal="220">{{ profile.headline }}</p>

        <div class="hero__cta" v-reveal="280">
          <a :href="profile.cv" class="btn btn--primary" download>
            <BaseIcon name="download" :size="19" /> {{ ui.downloadCv }}
          </a>
          <a href="#contact" class="btn btn--ghost" @click.prevent="go('contact')">
            <BaseIcon name="mail" :size="19" /> {{ ui.contactMe }}
          </a>
        </div>

        <div class="socials" v-reveal="340">
          <a v-if="profile.github" :href="profile.github" target="_blank" rel="noopener noreferrer" class="social" :aria-label="ui.githubAria">
            <BaseIcon name="github" />
          </a>
          <a v-if="profile.linkedin" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="social" :aria-label="ui.linkedinAria">
            <BaseIcon name="linkedin" />
          </a>
          <a v-if="profile.email" :href="'mailto:' + profile.email" class="social" :aria-label="ui.emailAria">
            <BaseIcon name="mail" />
          </a>
        </div>
      </div>

      <div class="hero__visual" v-reveal="200">
        <div class="avatar">
          <div class="avatar__ring" aria-hidden="true"></div>
          <img v-if="profile.photo" :src="profile.photo" :alt="ui.photoOf + profile.name" class="avatar__img" width="420" height="420" />
          <div v-else class="avatar__placeholder" role="img" :aria-label="ui.photoPlaceholder + profile.name">
            <span>{{ profile.initials }}</span>
          </div>
          <div class="chip chip--float chip--a"><BaseIcon name="shield" :size="18" /> {{ ui.chipCyber }}</div>
          <div class="chip chip--float chip--b"><BaseIcon name="infinity" :size="18" /> {{ ui.chipDevops }}</div>
          <div class="chip chip--float chip--c"><BaseIcon name="network" :size="18" /> {{ ui.chipNetwork }}</div>
        </div>
      </div>
    </div>

    <a href="#a-propos" class="hero__scroll" @click.prevent="go('a-propos')" :aria-label="ui.goToAbout">
      <span></span>
    </a>
  </section>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { usePreferences } from '../composables/usePreferences.js'
import { scrollToSection } from '../composables/useActiveSection.js'

const NODES = [[90, 120, 3], [210, 70, 2.5], [330, 160, 3.5], [470, 90, 2.5], [620, 150, 3], [730, 60, 2.5], [140, 300, 2.5], [300, 330, 3], [520, 280, 3.5], [690, 330, 2.5], [80, 500, 3], [250, 480, 2.5], [430, 520, 3], [600, 470, 2.5], [760, 520, 3]]
const LINKS = []
NODES.forEach((a, i) => NODES.forEach((b, j) => {
  if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 200) LINKS.push([a[0], a[1], b[0], b[1]])
}))

export default {
  name: 'HeroSection',
  components: { BaseIcon },
  setup() {
    const { data, ui, lang } = usePreferences()
    const profile = computed(() => data.value.profile)
    const typed = ref(profile.value.roles[0])
    let timer = null

    const startTyping = () => {
      clearInterval(timer)
      const roles = profile.value.roles
      typed.value = roles[0]
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      let role = 0, pos = roles[0].length, deleting = true, pause = 22
      timer = setInterval(() => {
        if (pause > 0) { pause--; return }
        if (deleting) {
          pos--
          if (pos <= 0) { deleting = false; role = (role + 1) % roles.length }
        } else {
          pos++
          if (pos >= roles[role].length) { deleting = true; pause = 22 }
        }
        typed.value = roles[role].slice(0, Math.max(pos, 0))
      }, 70)
    }

    onMounted(startTyping)
    watch(lang, startTyping)
    onBeforeUnmount(() => clearInterval(timer))

    return { profile, ui, typed, nodes: NODES, links: LINKS, go: scrollToSection }
  },
}
</script>
