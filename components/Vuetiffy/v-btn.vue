<template>
  <button
      :type="type"
      class="v-btn"
      :class="[
      variantClass,
      { 'v-btn--disabled': disabled }
    ]"
      :disabled="disabled"
      @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'outlined' | 'text'
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'click', value: MouseEvent): void
}>()

function handleClick(e: MouseEvent) {
  if (!props.disabled) {
    emit('click', e)
  }
}

const variantClass = computed(() => {
  switch (props.variant) {
    case 'outlined':
      return 'v-btn--outlined'
    case 'text':
      return 'v-btn--text'
    case 'secondary':
      return 'v-btn--secondary'
    default:
      return 'v-btn--primary'
  }
})
</script>


<style scoped>
.v-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
  text-align: center;
  text-decoration: none;
  user-select: none;
}

/* Variants */
.v-btn--primary {
  background-color: #fff;
  color: #111;
}
.v-btn--primary:hover {
  background-color: #222;
}

.v-btn--secondary {
  background-color: #eeeeee;
  color: #111;
}
.v-btn--secondary:hover {
  background-color: #ddd;
}

.v-btn--outlined {
  background-color: transparent;
  border: 2px solid #111;
  color: #111;
}
.v-btn--outlined:hover {
  background-color: #111;
  color: #fff;
}

.v-btn--text {
  background: none;
  color: #111;
}
.v-btn--text:hover {
  text-decoration: underline;
}

/* Disabled */
.v-btn--disabled {
  opacity: 0.6;
  pointer-events: none;
}
</style>
