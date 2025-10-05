<script setup lang="ts">
/**
 * Minimal, privacy-friendly share buttons.
 * - Uses Web Share API on capable devices.
 * - Falls back to classic share URLs (no external scripts).
 */
import { computed } from 'vue'

const props = defineProps<{
  url?: string
  title?: string
  text?: string
  utm?: string // e.g. 'utm_source=share&utm_medium=button&utm_campaign=page'
}>()

const origin = typeof window !== 'undefined' ? window.location.origin : ''
const path = typeof window !== 'undefined' ? window.location.pathname + window.location.search : ''
const canonicalUrl = computed(() => {
  const base = props.url || (origin ? origin + path : '')
  if (!base) return ''
  if (!props.utm) return base
  const sep = base.includes('?') ? '&' : '?'
  return `${base}${sep}${props.utm}`
})

function enc(v: string | undefined) {
  return encodeURIComponent(v || '')
}

const shareData = computed(() => ({
  title: props.title || document.title,
  text: props.text || '',
  url: canonicalUrl.value
}))

async function webShare() {
  // Use Web Share API where available
  if (navigator.share && canonicalUrl.value) {
    try {
      await navigator.share(shareData.value)
    } catch { /* user canceled */ }
  }
}

// Fallback share URLs (desktop / non-supporting browsers)
const links = computed(() => {
  const u = enc(canonicalUrl.value)
  const t = enc(props.title || document.title)
  const txt = enc(props.text || '')
  return {
    copy: canonicalUrl.value,
    whatsapp: `https://wa.me/?text=${t}%20${u}`,
    telegram: `https://t.me/share/url?url=${u}&text=${t}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    email: `mailto:?subject=${t}&body=${txt}%0A%0A${u}`
  }
})

async function copyLink() {
  if (!canonicalUrl.value) return
  try {
    await navigator.clipboard.writeText(canonicalUrl.value)
    alert('Link kopiert 👍')
  } catch {
    // fallback
    prompt('Link kopieren:', canonicalUrl.value)
  }
}
</script>

<template>
  <div class="share">
    <!-- Mobile-friendly primary button -->
    <button class="share__btn" type="button" @click="webShare" aria-label="Teilen">
      <!-- icon share -->
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a3 3 0 1 0-2.83-4H15a3 3 0 0 0 .17 1l-7.2 3.6a3 3 0 0 0-1.97-.76A3 3 0 1 0 8 12c.7 0 1.34-.24 1.84-.64l7.12 3.56A3 3 0 1 0 18 8Z"/></svg>
      Teilen
    </button>

    <!-- Fallback icons -->
    <nav class="share__list" aria-label="In sozialen Netzwerken teilen" v-if="canonicalUrl">
      <a :href="links.whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp teilen">WA</a>
      <a :href="links.telegram" target="_blank" rel="noopener" aria-label="Telegram teilen">TG</a>
      <a :href="links.facebook" target="_blank" rel="noopener" aria-label="Facebook teilen">Fb</a>
      <a :href="links.x" target="_blank" rel="noopener" aria-label="X teilen">X</a>
      <a :href="links.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn teilen">in</a>
      <a :href="links.email" aria-label="Per E-Mail teilen">✉︎</a>
      <button type="button" @click="copyLink" aria-label="Link kopieren">⧉</button>
    </nav>
  </div>
</template>

<style scoped>
.share { display:flex; align-items:center; gap:.75rem; }
.share__btn {
  display:inline-flex; align-items:center; gap:.5rem;
  padding:.6rem .9rem; border-radius:999px; border:1px solid rgba(0,0,0,.1);
  background:rgba(255,255,255,.8); backdrop-filter:saturate(1.2) blur(6px);
  cursor:pointer; font-weight:600;
}
.share__btn:hover { transform:translateY(-1px); }
.share__list { display:flex; gap:.5rem; }
.share__list > * {
  display:inline-flex; align-items:center; justify-content:center;
  width:2rem; height:2rem; border-radius:50%; border:1px solid rgba(0,0,0,.1);
  background:rgba(255,255,255,.8); text-decoration:none; font-size:.9rem;
}
</style>
