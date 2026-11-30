<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__bar">
      <a href="#accueil" class="brand" @click.prevent="go('accueil')" aria-label="Retour à l'accueil">
        <span class="brand__mark">{{ profile.initials }}</span>
        <span class="brand__name">{{ profile.name }}</span>
      </a>

      <nav id="menu" class="nav" :class="{ 'nav--open': open }" aria-label="Navigation principale">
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

      <button
        class="burger"
        type="button"
        :aria-expanded="open ? 'true' : 'false'"
        aria-controls="menu"
        :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="open = !open"
      >
        <BaseIcon :name="open ? 'close' : 'menu'" :size="26" />
      </button>
    </div>
  </header>
</template>

<script>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { nav, profile } from '../data/profile.js'
import { scrollToSection, useActiveSection } from '../composables/useActiveSection.js'

export default {
  name: 'AppHeader',
  components: { BaseIcon },
  setup() {
    const open = ref(false)
    const scrolled = ref(false)
    const active = useActiveSection(nav.map((n) => n.id))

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
    return { nav, profile, open, scrolled, active, go }
  },
}
</script>
