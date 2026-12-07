<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__bar">
      <a href="#accueil" class="brand" @click.prevent="go('accueil')" :aria-label="ui.backHome">
        <span class="brand__mark">{{ profile.initials }}</span>
        <span class="brand__name">{{ profile.name }}</span>
      </a>

      <nav id="menu" class="nav" :class="{ 'nav--open': open }" :aria-label="ui.mainNav">
        <a
          v-for="item in nav"
          :key="item.id"
          :href="'#' + item.id"
          class="nav__link"
          :class="{ 'nav__link--active': active === item.id }"
          :aria-current="active === item.id ? 'page' : null"
          @click.prevent="go(item.id)"
        >
          <BaseIcon v-if="item.icon" :name="item.icon" :size="17" />
          <span>{{ item.label }}</span>
        </a>
        <a :href="profile.cv" class="btn btn--primary btn--sm nav__cv" download>
          <BaseIcon name="download" :size="17" /> CV
        </a>
      </nav>

      <div class="header__controls">
        <div class="lang-switch" role="group" :aria-label="ui.langLabel">
          <button
            type="button"
            class="lang-switch__btn"
            :class="{ 'lang-switch__btn--active': lang === 'fr' }"
            :aria-pressed="lang === 'fr' ? 'true' : 'false'"
            @click="setLang('fr')"
          >FR</button>
          <button
            type="button"
            class="lang-switch__btn"
            :class="{ 'lang-switch__btn--active': lang === 'en' }"
            :aria-pressed="lang === 'en' ? 'true' : 'false'"
            @click="setLang('en')"
          >EN</button>
        </div>

        <button
          type="button"
          class="theme-toggle"
          :aria-label="theme === 'dark' ? ui.switchToLight : ui.switchToDark"
          :title="theme === 'dark' ? ui.switchToLight : ui.switchToDark"
          @click="onThemeClick"
        >
          <BaseIcon :name="theme === 'dark' ? 'moon' : 'sun'" :size="18" />
        </button>

        <button
          class="burger"
          type="button"
          :aria-expanded="open ? 'true' : 'false'"
          aria-controls="menu"
          :aria-label="open ? ui.closeMenu : ui.openMenu"
          @click="open = !open"
        >
          <BaseIcon :name="open ? 'close' : 'menu'" :size="26" />
        </button>
      </div>
    </div>
    <ThemeModal v-if="themeModalOpen" @close="themeModalOpen = false" />
  </header>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import ThemeModal from './ThemeModal.vue'
import { usePreferences } from '../composables/usePreferences.js'
import { scrollToSection, useActiveSection } from '../composables/useActiveSection.js'

export default {
  name: 'AppHeader',
  components: { BaseIcon, ThemeModal },
  setup() {
    const open = ref(false)
    const scrolled = ref(false)
    const themeModalOpen = ref(false)
    const { lang, theme, data, ui, setLang, setLightTheme } = usePreferences()
    const nav = computed(() => data.value.nav)
    const profile = computed(() => data.value.profile)
    const active = useActiveSection()

    const onThemeClick = () => {
      if (theme.value === 'dark') {
        setLightTheme()
      } else {
        themeModalOpen.value = true
      }
    }

    const onScroll = () => { scrolled.value = window.scrollY > 10 }
    const onKey = (e) => { if (e.key === 'Escape') open.value = false }
    onMounted(() => {
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('keydown', onKey)
    })
    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    })

    const go = (id) => {
      open.value = false
      scrollToSection(id)
    }
    return { nav, profile, ui, lang, theme, setLang, onThemeClick, themeModalOpen, open, scrolled, active, go }
  },
}
</script>
