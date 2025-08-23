<template>
  <div class="pa-2" :class="colClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  cols?: string
  sm?: string
  md?: string
  lg?: string
  xl?: string
}>()

const colClass = computed(() => {
  const classes = ['v-col']
  if (props.cols) classes.push(`v-col-${props.cols}`)
  if (props.sm) classes.push(`v-col-sm-${props.sm}`)
  if (props.md) classes.push(`v-col-md-${props.md}`)
  if (props.lg) classes.push(`v-col-lg-${props.lg}`)
  if (props.xl) classes.push(`v-col-xl-${props.xl}`)
  return classes.join(' ')
})
</script>

