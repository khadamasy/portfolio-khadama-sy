<template>
  <Teleport to="body">
    <div class="modal" role="dialog" aria-modal="true" :aria-labelledby="'titre-' + project.slug" @click.self="$emit('close')" @keydown="onKey">
      <div class="modal__panel" ref="panel" tabindex="-1">
        <button type="button" class="modal__close" :aria-label="ui.closeModal" @click="$emit('close')">
          <BaseIcon name="close" :size="24" />
        </button>

        <div v-if="project.image" class="modal__media">
          <img :src="project.image" :alt="ui.projectPreviewAlt + project.title" />
        </div>

        <div class="modal__content">
          <ul class="tags tags--sm">
            <li v-for="t in project.tags" :key="t" class="tag">
              <TechIcon :name="t" :size="15" />
              <span>{{ t }}</span>
            </li>
          </ul>
          <h2 :id="'titre-' + project.slug" class="modal__title">{{ project.title }}</h2>

          <section v-for="s in project.sections" :key="s.title" class="modal__block">
            <h3>{{ s.title }}</h3>
            <p v-if="s.text">{{ s.text }}</p>
            <ul v-if="s.list" class="list">
              <li v-for="item in s.list" :key="item"><BaseIcon name="check" :size="16" /> {{ item }}</li>
            </ul>
          </section>

          <section v-if="project.stack.length" class="modal__block">
            <h3>{{ ui.technologiesTitle }}</h3>
            <ul class="tags">
              <li v-for="t in project.stack" :key="t" class="tag">
                <TechIcon :name="t" :size="18" />
                <span>{{ t }}</span>
              </li>
            </ul>
          </section>

          <div v-if="safeLinks.length" class="modal__links">
            <a v-for="l in safeLinks" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="btn btn--primary btn--sm">
              <BaseIcon :name="l.url.includes('github.com') ? 'github' : 'external'" :size="18" /> {{ l.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import TechIcon from './TechIcon.vue'
import { usePreferences } from '../composables/usePreferences.js'

export default {
  name: 'ProjectModal',
  components: { BaseIcon, TechIcon },
  props: { project: { type: Object, required: true } },
  emits: ['close'],
  setup(props, { emit }) {
    const { ui } = usePreferences()
    const panel = ref(null)
    const safeLinks = computed(() =>
      (props.project.links || []).filter(
        (l) => l && typeof l.url === 'string' && (/^https:\/\/[^\s]+$/i.test(l.url) || /^\/[^\s/][^\s]*$/.test(l.url))
      )
    )

    // Garde le focus clavier dans la fenêtre et ferme avec Échap
    const onKey = (e) => {
      if (e.key === 'Escape') { emit('close'); return }
      if (e.key !== 'Tab' || !panel.value) return
      const f = panel.value.querySelectorAll('a[href], button:not([disabled])')
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }

    onMounted(async () => {
      document.body.classList.add('no-scroll')
      await nextTick()
      const btn = panel.value && panel.value.querySelector('.modal__close')
      if (btn) btn.focus()
    })
    onBeforeUnmount(() => document.body.classList.remove('no-scroll'))

    return { panel, onKey, safeLinks, ui }
  },
}
</script>
