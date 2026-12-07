<template>
  <Teleport to="body">
    <div
      class="theme-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
      @click.self="$emit('close')"
      @keydown.esc="$emit('close')"
    >
      <div class="theme-modal__panel" ref="panel" tabindex="-1">
        <h2 id="theme-modal-title" class="theme-modal__title">{{ ui.themeModalTitle }}</h2>
        <p class="theme-modal__sub">{{ ui.themeModalSubtitle }}</p>

        <div class="theme-modal__grid">
          <button
            type="button"
            class="palette-card"
            :class="{ 'palette-card--active': darkPalette === 'blue' }"
            @click="choose('blue')"
          >
            <span class="palette-card__name">{{ ui.paletteBlue }}</span>
            <span class="palette-card__dots" aria-hidden="true">
              <span class="palette-dot palette-dot--blue-1"></span>
              <span class="palette-dot palette-dot--blue-2"></span>
              <span class="palette-dot palette-dot--blue-3"></span>
            </span>
          </button>

          <button
            type="button"
            class="palette-card"
            :class="{ 'palette-card--active': darkPalette === 'teal' }"
            @click="choose('teal')"
          >
            <span class="palette-card__name">{{ ui.paletteTeal }}</span>
            <span class="palette-card__dots" aria-hidden="true">
              <span class="palette-dot palette-dot--teal-1"></span>
              <span class="palette-dot palette-dot--teal-2"></span>
              <span class="palette-dot palette-dot--teal-3"></span>
            </span>
          </button>
        </div>

        <button type="button" class="theme-modal__cancel" @click="$emit('close')">
          {{ ui.cancel }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePreferences } from '../composables/usePreferences.js'

export default {
  name: 'ThemeModal',
  emits: ['close'],
  setup(props, { emit }) {
    const { darkPalette, ui, setDarkTheme } = usePreferences()
    const panel = ref(null)

    const choose = (palette) => {
      setDarkTheme(palette)
      emit('close')
    }

    const onKey = (e) => {
      if (e.key === 'Escape') emit('close')
    }

    onMounted(async () => {
      document.body.classList.add('no-scroll')
      window.addEventListener('keydown', onKey)
      await nextTick()
      if (panel.value) panel.value.focus()
    })

    onBeforeUnmount(() => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
    })

    return { darkPalette, ui, panel, choose }
  },
}
</script>
