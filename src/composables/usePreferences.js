import { computed, ref } from 'vue'
import * as frData from '../data/profile.js'
import * as enData from '../data/profile.en.js'

const LANG_KEY = 'portfolio_lang'
const THEME_KEY = 'portfolio_theme'
const PALETTE_KEY = 'portfolio_dark_palette'

function readStorage(key, allowed, fallback) {
  try {
    const val = localStorage.getItem(key)
    return allowed.includes(val) ? val : fallback
  } catch {
    return fallback
  }
}

const lang = ref(readStorage(LANG_KEY, ['fr', 'en'], 'fr'))
const theme = ref(readStorage(THEME_KEY, ['dark', 'light'], 'dark'))
const darkPalette = ref(readStorage(PALETTE_KEY, ['blue', 'teal'], 'blue'))

function applyTheme(t, p = darkPalette.value) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', t)
  document.documentElement.setAttribute('data-palette', p)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', t === 'light' ? '#f4f7fc' : p === 'teal' ? '#0a1b22' : '#081027')
  }
}

function applyLang(l) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('lang', l)
  document.title =
    l === 'en'
      ? 'Khadama SY — Cybersecurity & DevOps | Portfolio'
      : 'Khadama SY — Cybersécurité & DevOps | Portfolio'
}

// Initialisation immédiate au chargement du module
applyTheme(theme.value)
applyLang(lang.value)

export function setLang(next) {
  if (next !== 'fr' && next !== 'en') return
  lang.value = next
  applyLang(next)
  try {
    localStorage.setItem(LANG_KEY, next)
  } catch {}
}

export function setLightTheme() {
  theme.value = 'light'
  applyTheme('light', darkPalette.value)
  try {
    localStorage.setItem(THEME_KEY, 'light')
  } catch {}
}

export function setDarkTheme(palette = darkPalette.value) {
  const validPalette = palette === 'teal' ? 'teal' : 'blue'
  darkPalette.value = validPalette
  theme.value = 'dark'
  applyTheme('dark', validPalette)
  try {
    localStorage.setItem(THEME_KEY, 'dark')
    localStorage.setItem(PALETTE_KEY, validPalette)
  } catch {}
}

export function toggleTheme() {
  if (theme.value === 'dark') {
    setLightTheme()
  } else {
    setDarkTheme(darkPalette.value)
  }
}

export const UI_STRINGS = {
  fr: {
    skipToContent: 'Aller au contenu',
    backHome: "Retour à l'accueil",
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    langLabel: 'Choisir la langue',
    switchToLight: 'Passer en mode clair',
    switchToDark: 'Passer en mode sombre',
    themeModalTitle: 'Choisir une couleur pour le thème sombre',
    themeModalSubtitle: 'Sélectionne la palette à utiliser en mode sombre.',
    paletteBlue: 'Bleu original',
    paletteTeal: 'Vert canard',
    cancel: 'Annuler',
    heroGreeting: 'Bonjour, je suis',
    downloadCv: 'Télécharger mon CV',
    contactMe: 'Me contacter',
    githubAria: 'Mon profil GitHub',
    linkedinAria: 'Mon profil LinkedIn',
    emailAria: "M'écrire un e-mail",
    photoOf: 'Photo de ',
    photoPlaceholder: 'Emplacement photo de ',
    chipCyber: 'Cybersécurité',
    chipDevops: 'DevOps',
    chipNetwork: 'Réseaux',
    goToAbout: 'Aller à la section À propos',
    aboutEyebrow: 'À propos',
    aboutTitle: 'Qui suis-je ?',
    skillsEyebrow: 'Compétences',
    skillsTitle: 'Compétences techniques',
    skillsSubtitle: "Des réseaux à l'automatisation : les outils et technologies que je maîtrise.",
    expEyebrow: 'Parcours',
    expTitle: 'Expériences professionnelles',
    expEmptyTitle: 'Mes expériences professionnelles seront bientôt présentées ici.',
    expEmptyText: 'En attendant, découvrez mes projets ou contactez-moi pour en savoir plus sur mon parcours.',
    viewProjects: 'Voir mes projets',
    certificationsTitle: 'Certifications',
    viewCertification: 'Voir la certification ',
    projectsEyebrow: 'Réalisations',
    projectsTitle: 'Projets réalisés',
    projectsSubtitle: 'Cliquez sur un projet pour découvrir sa présentation détaillée.',
    projectPreviewAlt: 'Aperçu du projet ',
    viewDetail: 'Voir le détail',
    closeModal: 'Fermer la présentation du projet',
    technologiesTitle: 'Technologies',
    eduEyebrow: 'Formation',
    eduTitle: 'Parcours académique',
    contactEyebrow: 'Contact',
    contactTitle: 'Travaillons ensemble',
    contactSubtitle: 'Recruteurs, entreprises : je serai ravi d’échanger avec vous.',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    viewProfile: 'Voir mon profil',
    writeEmail: 'M’écrire un e-mail',
    emailSubjectDefault: 'Proposition / prise de contact',
    formName: 'Nom complet',
    formEmail: 'Adresse e-mail',
    formSubject: 'Objet',
    formOptional: '(facultatif)',
    formMessage: 'Message',
    formHoneypot: 'Ne pas remplir',
    formSending: 'Envoi en cours…',
    formSubmit: 'Envoyer le message',
    errName: 'Indiquez votre nom (2 caractères minimum).',
    errEmail: 'Indiquez une adresse e-mail valide.',
    errMessage: 'Votre message doit contenir au moins 10 caractères.',
    errFixFields: 'Merci de corriger les champs indiqués.',
    errRateLimit: 'Message déjà envoyé. Patientez quelques secondes avant d’en envoyer un autre.',
    errInvalidEndpoint: 'Adresse du service de formulaire non valide.',
    errSendFailed: 'L’envoi a échoué. Réessayez, ou écrivez-moi directement par e-mail.',
    errNoEmail: 'Le formulaire n’est pas encore relié à une adresse e-mail.',
    okSent: 'Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.',
    okMailto: 'Votre messagerie s’ouvre avec le message pré-rempli : il ne reste plus qu’à l’envoyer.',
    formSubjectPrefix: 'Contact portfolio — ',
    backToTop: 'Revenir en haut de la page',
  },
  en: {
    skipToContent: 'Skip to content',
    backHome: 'Back to home',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langLabel: 'Select language',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    themeModalTitle: 'Choose a dark theme color',
    themeModalSubtitle: 'Select the palette to use in dark mode.',
    paletteBlue: 'Original Blue',
    paletteTeal: 'Teal Green',
    cancel: 'Cancel',
    heroGreeting: 'Hello, I am',
    downloadCv: 'Download my CV',
    contactMe: 'Contact me',
    githubAria: 'My GitHub profile',
    linkedinAria: 'My LinkedIn profile',
    emailAria: 'Send me an email',
    photoOf: 'Photo of ',
    photoPlaceholder: 'Photo placeholder of ',
    chipCyber: 'Cybersecurity',
    chipDevops: 'DevOps',
    chipNetwork: 'Networking',
    goToAbout: 'Go to About section',
    aboutEyebrow: 'About',
    aboutTitle: 'Who am I?',
    skillsEyebrow: 'Skills',
    skillsTitle: 'Technical Skills',
    skillsSubtitle: 'From networking to automation: the tools and technologies I work with.',
    expEyebrow: 'Background',
    expTitle: 'Work Experience',
    expEmptyTitle: 'My professional experiences will be presented here soon.',
    expEmptyText: 'Meanwhile, feel free to explore my projects or contact me to learn more.',
    viewProjects: 'View my projects',
    certificationsTitle: 'Certifications',
    viewCertification: 'View certification ',
    projectsEyebrow: 'Portfolio',
    projectsTitle: 'Featured Projects',
    projectsSubtitle: 'Click on any project to explore its detailed architecture and results.',
    projectPreviewAlt: 'Preview of project ',
    viewDetail: 'View details',
    closeModal: 'Close project details',
    technologiesTitle: 'Technologies',
    eduEyebrow: 'Education',
    eduTitle: 'Academic Background',
    contactEyebrow: 'Contact',
    contactTitle: "Let's work together",
    contactSubtitle: 'Recruiters, companies: I would be glad to connect and discuss opportunities.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    viewProfile: 'View my profile',
    writeEmail: 'Send me an email',
    emailSubjectDefault: 'Opportunity / Contact inquiry',
    formName: 'Full name',
    formEmail: 'Email address',
    formSubject: 'Subject',
    formOptional: '(optional)',
    formMessage: 'Message',
    formHoneypot: 'Do not fill',
    formSending: 'Sending…',
    formSubmit: 'Send message',
    errName: 'Please enter your name (at least 2 characters).',
    errEmail: 'Please enter a valid email address.',
    errMessage: 'Your message must be at least 10 characters long.',
    errFixFields: 'Please fix the highlighted fields.',
    errRateLimit: 'Message already sent. Please wait a few seconds before sending another one.',
    errInvalidEndpoint: 'Invalid form service endpoint.',
    errSendFailed: 'Sending failed. Please try again or email me directly.',
    errNoEmail: 'The form is not connected to an email address yet.',
    okSent: 'Thank you! Your message has been sent. I will get back to you shortly.',
    okMailto: 'Your email client is opening with your pre-filled message — just hit send.',
    formSubjectPrefix: 'Portfolio contact — ',
    backToTop: 'Back to top',
  },
}

export function usePreferences() {
  const data = computed(() => (lang.value === 'en' ? enData : frData))
  const ui = computed(() => UI_STRINGS[lang.value])
  return { lang, theme, darkPalette, data, ui, setLang, toggleTheme, setLightTheme, setDarkTheme }
}
