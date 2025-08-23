<template>
  <div class="form-group">
    <label :for="id" class="form-label">{{ label }}</label>
    <select
        :id="id"
        class="form-select"
        :value="modelValue"
        @change="$emit('update:modelValue', $event.target.value)"
        :required="required"
    >
      <option disabled value="">{{ placeholder || 'Bitte wählen' }}</option>

      <!-- Wenn items Strings sind -->
      <option
          v-for="(item, index) in items"
          :key="index"
          :value="isObjectArray ? item[itemValue] : item"
      >
        {{ isObjectArray ? item[itemLabel] : item }}
      </option>
    </select>
    <small v-if="hint" class="form-hint">{{ hint }}</small>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id?: string
  label: string
  modelValue: string | number
  items: any[] // Array of strings or objects
  itemLabel?: string
  itemValue?: string
  placeholder?: string
  required?: boolean
  hint?: string
}>()

defineEmits(['update:modelValue'])

const isObjectArray = computed(() =>
    props.items.length > 0 && typeof props.items[0] === 'object'
)
</script>
<style scoped>
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
}

.form-label {
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-select {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.5rem;
  font-size: 1rem;
  outline: none;
  background-color: #fff;
  appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg fill='gray' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1.2em;
}

.form-select:focus {
  border-color: #888;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
}

.form-hint {
  font-size: 0.85rem;
  color: #777;
  margin-top: 0.25rem;
}

</style>