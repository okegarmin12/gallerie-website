<script setup lang="ts">
import { ref } from 'vue'
import VTextField from "~/components/Vuetiffy/v-text-field.vue";
import VTextarea from "~/components/Vuetiffy/v-textarea.vue";
import VBtn from "~/components/Vuetiffy/v-btn.vue";

const name = ref('')
const email = ref('')
const message = ref('')
const telefonnummer = ref('')

const sendForm = () => {
  alert(`Nachricht gesendet von ${name.value} (${email.value})`)
}
</script>

<template>
  <form
      @submit.prevent="sendForm"
      itemscope
      itemtype="http://schema.org/ContactPage"
      role="form"
      aria-label="Kontaktformular"
  >
    <fieldset>
      <legend class="sr-only">Kontaktformular</legend>

      <v-text-field
          class="mt-5"
          id="Name"
          v-model="name"

          label="Name"
          required
          autocomplete="name"
      />
      <v-text-field
          id="Email"
          v-model="email"
          label="E-Mail"
          type="email"
          required
          autocomplete="email"
      />
      <v-text-field
          id="Telefonnummer"
          v-model="telefonnummer"
          label="Telefonnummer"
          type="tel"
          autocomplete="tel"
      />
      <v-textarea
          id="Nachricht"
          label="Nachricht"
          v-model="message"
          required
      />
      <div class="d-flex justify-center">
      <v-btn  type="submit">Absenden</v-btn>

      </div>
    </fieldset>
  </form>
</template>

