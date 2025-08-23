<template>
  <div class="form-group">
    <label :for="id" class="form-label">{{ label }}</label>
    <textarea
        :id="id"
        :placeholder="placeholder"
        :value="modelValue"
        class="form-textarea"
        @input="$emit('update:modelValue', $event.target.value)"
        :required="required"
        :rows="rows"
    />
    <small v-if="hint" class="form-hint">{{ hint }}</small>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id?: string
  label: string
  modelValue: string
  placeholder?: string
  required?: boolean
  hint?: string
  rows?: number
}>()

defineEmits(['update:modelValue'])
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
.form-textarea {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.5rem;
  font-size: 1rem;
  resize: vertical;
  outline: none;
}
.form-textarea:focus {
  border-color: #888;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
}
.form-hint {
  font-size: 0.85rem;
  color: #777;
  margin-top: 0.25rem;
}
</style>
