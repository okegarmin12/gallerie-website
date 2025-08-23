<template>
  <div
      class="v-row"
      :style="{
      gap: typeof gap === 'number' ? `${gap}px` : gap
    }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  gap?: number | string
}>()
</script>
