

<template>
  <form
      @submit.prevent="create"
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
          v-model="text"
          required
      />
      <div class="d-flex justify-center">
      <v-btn :loading="loading" type="submit">Absenden</v-btn>

      </div>
    </fieldset>
  </form>
</template>
<script setup lang="ts">
import VTextField from "~/components/Vuetiffy/v-text-field.vue";
import VTextarea from "~/components/Vuetiffy/v-textarea.vue";
import VBtn from "~/components/Vuetiffy/v-btn.vue";
</script>


<script lang="ts">
export default {
  name: 'ContactForm',
  data() {
    return {
      name: '',
      email: '',
      telefonnummer: '',
      text: '',
      loading: false,
    };
  },
  methods: {
    async create() {
      try {
        console.log('[create] Sende Kontaktanfrage…');

        var response = await $fetch('https://tier-gesundheitszentrum.com:8080/auth/kontaktaufnahme', {
          method: 'POST',
          body: {
            email: this.email,
            telefonnummer: this.telefonnummer,
            name: this.name,
            text: this.text,
          }
        });

        console.log('[create] Anfrage erfolgreich gesendet. Starte E-Mail-Versand…',response);
        await this.sendEmail();

        console.log('[create] Felder werden zurückgesetzt.');
        this.email = null;
        this.telefonnummer = null;
        this.text = null;

        console.log('[create] Vorgang abgeschlossen.');
      } catch (e) {
        console.error('[create] Fehler beim Absenden der Anfrage:', e);
      }
    },
    async sendEmail() {
      this.loading = true;
      console.log('[sendEmail] Starte E-Mail-Versand…');

      if (this.email !== '' && this.name !== '') {
        try {

          const responseAdmin = await $fetch('https://fastglobeit.de:8081/auth/sendMailAsHTML', {
            method: 'POST',
            body: {
              to: 'info@immowarto.de',
              subject: 'Neue Kontaktanfrage gestellt',
              htmlText: `
              <div>
                <h3>Hallo Patrick,</h3>
                <p>
                  Es wurde eine neue Kontaktanfrage gestellt.
                </p>
                <p>
                  Von: <br> ${this.name}<br> <br>
                  E-Mail: <br> ${this.email}<br> <br>
                  Telefonnummer: <br> ${this.telefonnummer}<br> <br>
                  Nachricht: <br> ${this.text}
                </p>
                <br>
                <p>
                  Mit freundlichen Grüßen<br>
                  FastGlobeIT
                </p>
                <i>Diese E-Mail wurde automatisch erzeugt.</i>
              </div>
            `
            }
          });

          console.log('[sendEmail] E-Mail an Andrea gesendet:', responseAdmin);

          // Bestätigung an Absender
          const responseUser = await $fetch('https://fastglobeit.de:8081/auth/sendMailAsHTML', {
            method: 'POST',
            body: {
              to: this.email,
              subject: 'Im Auftrag von Immowarto: Ihre Kontaktanfrage',
              htmlText: `
              <div>
                <h3>Hallo ${this.name}</h3>
                <p>
                  Ihre Kontaktanfrage ist bei uns eingegangen. Wir werden uns so schnell wie möglich bei Ihnen melden.
                </p>
                <p>
                  Bei weiteren Problemen oder Fragen können Sie sich gerne unter folgender E-Mail-Adresse melden:
                  <a href="info@immowarto.de">info@immowarto.de</a>
                </p>
                <br>
                <p>
                  Mit freundlichen Grüßen<br>
                  Ihr immowarto Team<br>
                </p>
                <i>Diese E-Mail wurde automatisch erzeugt.</i>
              </div>
            `
            }
          });

          console.log('[sendEmail] Bestätigungs-E-Mail an Nutzer gesendet:', responseUser);

          // Rücksetzen nach erfolgreicher E-Mail
          this.name = 'Vielen Dank für Ihre Anfrage.';
          this.email = '';
          this.telefonnummer = '';
          this.text = '';

          console.log('[sendEmail] E-Mail-Versand abgeschlossen.');
        } catch (e) {
          console.error('[sendEmail] Fehler beim E-Mail-Versand:', e);
        }
      } else {
        console.warn('[sendEmail] Fehlende Pflichtfelder: email oder name.');
      }

      this.loading = false;
    }
  }
}
</script>