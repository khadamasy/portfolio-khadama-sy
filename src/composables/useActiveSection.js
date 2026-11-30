import { onBeforeUnmount, onMounted, ref } from 'vue'
import { nav } from '../data/profile.js'

const VALID_IDS = nav.map((n) => n.id)
const activePage = ref('accueil')

function syncFromHash() {
  const hash = (window.location.hash || '').replace(/^#/, '')
  if (!hash) {
    activePage.value = 'accueil'
    return
  }
  if (hash.startsWith('projet-')) {
    activePage.value = 'projets'
    return
  }
  if (VALID_IDS.includes(hash)) {
    activePage.value = hash
  }
}

// Renvoie l'identifiant de la page active (navigation par onglets / pages séparées).
export function useActiveSection() {
  onMounted(() => {
    syncFromHash()
    window.addEventListener('popstate', syncFromHash)
    window.addEventListener('hashchange', syncFromHash)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('popstate', syncFromHash)
    window.removeEventListener('hashchange', syncFromHash)
  })

  return activePage
}

// Change de page vers la section demandée et remonte en haut de l'écran.
export function scrollToSection(id) {
  if (!VALID_IDS.includes(id)) return
  activePage.value = id
  history.pushState(null, '', `#${id}`)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
