<template>
  <div
      class="upload-area"
      @dragover.prevent
      @drop.prevent="handleDrop"
      @click="triggerFileInput"
  >
    <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileChange"
    />
    <div class="upload-content">
      <p v-if="!preview">
        {{ props.label }}<br /> <br>
        Klicken oder ziehen Sie eine Datei hierher, um sie hochzuladen.
      </p>
      <img v-if="preview" :src="preview" alt="Vorschau" class="preview-image" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from 'vue'

const props = defineProps<{
  modelValue: string | null
  width?: number      // Nur Breite vorgeben
  quality?: number
  label: string
}>()

const emit = defineEmits(['update:modelValue'])

const fileInput = ref<HTMLInputElement | null>(null)
const preview = ref<string | null>(props.modelValue ?? null)

watch(() => props.modelValue, (val) => {
  preview.value = val
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileChange(event: Event) {
  const files = (event.target as HTMLInputElement).files
  if (files && files.length > 0) {
    compressAndConvert(files[0])
  }
}

function handleDrop(event: DragEvent) {
  const files = event.dataTransfer?.files
  if (files && files.length > 0) {
    compressAndConvert(files[0])
  }
}

function compressAndConvert(file: File) {
  const reader = new FileReader()

  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      const originalWidth = img.width
      const originalHeight = img.height

      const targetWidth = props.width || originalWidth
      const ratio = targetWidth / originalWidth
      const targetHeight = originalHeight * ratio

      const canvas = document.createElement('canvas')
      canvas.width = targetWidth
      canvas.height = targetHeight

      const ctx = canvas.getContext('2d', { alpha: false })  // Alpha-Kanal explizit deaktivieren
      if (!ctx) return

      // ❗ Hier: Hintergrund setzen → kein Alpha → echte WebP-Komprimierung
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Bild einzeichnen
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

      const quality = (props.quality ?? 80) / 100
      const base64 = canvas.toDataURL('image/webp', quality)

      preview.value = base64
      emit('update:modelValue', base64)
    }

    img.src = reader.result as string
  }

  reader.readAsDataURL(file)
}

</script>

<style scoped>
.upload-area {
  position: relative;
  border: 2px dashed #000000;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
  color: #000;
  z-index: 0;

  /* Bild zentriert, nicht skaliert/verzogen */
  background-image: url('/img/uploadbg.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain; /* ← verhindert Zuschneiden */
  background-color: #fff;    /* optionaler Hintergrund */
}

/* Halbtransparente Überlagerung */
.upload-area::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.84);
  z-index: 1;
  pointer-events: none;
}

/* Inhalte oberhalb des Overlays */
.upload-area > * {
  position: relative;
  z-index: 2;
}


.upload-area:hover {
  background-color: #f8f8f8;
}
.upload-content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.preview-image {
  max-width: 100%;
  max-height: 200px;
  margin-top: 10px;
  border-radius: 4px;
}
.hidden {
  display: none;
}
</style>
