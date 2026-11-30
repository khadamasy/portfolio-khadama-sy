<template>
  <div class="section-heading" v-reveal>
    <p class="eyebrow"><span class="eyebrow__dot"></span>{{ eyebrow }}</p>
    <h2 class="section-heading__title">{{ title }}</h2>
    <p v-if="subtitle" class="section-heading__sub">{{ subtitle }}</p>
  </div>
</template>

<script>
export default {
  name: 'SectionHeading',
  props: {
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
  },
}
</script>
