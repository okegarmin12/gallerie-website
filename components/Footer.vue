<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer pt-5" role="contentinfo">
    <v-row style="width: 100%; height: 100%" class="ma-0 pt-5 d-flex justify-center">
      <!-- Logo -->
      <v-col sm="3" cols="10" class="d-flex justify-center mt-7">
        <NuxtLink to="/" title="Zur Startseite">
          <NuxtImg
              src="/img/Logo.webp"
              alt="Immo Warto – Digitale Immobilien & Matterport 3D"
              width="300"
              height="100"
              loading="lazy"
              title="Immo Warto  – Digitale Immobilien & Matterport 3D"
          />
        </NuxtLink>
      </v-col>

      <!-- Adresse & Kontakt -->
      <v-col class="" sm="2" cols="10">
        <div class="footer-legal" itemscope itemtype="http://schema.org/LocalBusiness">
          <h2 itemprop="name" class="footerh2">Immo Warto</h2><br><br><br>
          <span itemprop="address" itemscope itemtype="http://schema.org/PostalAddress">
            <span itemprop="streetAddress">[Straße]</span>,
            <span itemprop="postalCode">[PLZ]</span>,
            <span itemprop="addressLocality">[Ort]</span>
          </span><br>
          <span>Telefon: <a class="footerLink mt-1" title="+491786565122" href="tel:+491786565122" itemprop="telephone">[Telenummer]</a></span><br><br>
          <span class="mt-3">E-Mail: <a class="footerLink" title="fastglobeit@gmail.com" href="mailto:fastglobeit@gmail.com" itemprop="email">[Email]</a></span>
        </div>
      </v-col>

      <!-- Kurzbeschreibung (regional) -->
      <v-col class="d-flex" sm="2" cols="10">
        <div class="footer-legal">
          <h2 class="footerh2">
            Digitale Immobilien
          </h2>
          <span class="footerLink">
            Matterport-3D-Scans, virtuelle Rundgänge und digitale Hausaufnahmen im Saarland.
            <br>
            Ideal für Verwaltungen, Eigentümer und Dienstleister effizient, transparent, zukunftssicher.
          </span>
        </div>
      </v-col>

      <!-- CTA -->
      <v-col class="d-flex" sm="3" cols="10">
        <v-row class="ma-0">
          <v-col class="pa-0 ma-0" cols="12">
            <div class="footer-legal">
              <h2 class="footerh2">
                Bereit für den nächsten Schritt?
              </h2>
              <br><br>
              <span class="footerLink">
                Wir setzen Matterport für Ihre Objekte um. <br> Von der Planung bis zur Bereitstellung.
                <br>
                Jetzt unverbindlich anfragen.
              </span>
            </div>
          </v-col>
          <v-col cols="12">
            <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Kontakt aufnehmen">
              Kontakt
            </NuxtLink>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <div class="footer-separator" />

    <v-row class="footer-legal justify-center">
      <v-col cols="10">
        <p>&copy; {{ currentYear }} Immo Warto – Digitale Immobilienaufnahmen &amp; Matterport&nbsp;3D im Saarland</p>
        <ul class="footer-nav">
          <li><NuxtLink class="footerLink" title="Impressum" to="/impressum">Impressum</NuxtLink></li>
          <li class="mt-1"><NuxtLink title="Datenschutz" class="footerLink" to="/datenschutz">Datenschutz</NuxtLink></li>
        </ul>
      </v-col>
    </v-row>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #171717;
  color: #fff;
  padding: 2rem 1rem;
  font-size: 0.95rem;
  min-height: 400px;
}
.footerh2 {
  font-size: 40px;
}

/* Responsive */
.footer-separator {
  height: 1px;
  background-color: #969262;
  margin: 2rem auto 0 auto;
  width: 90%;
}
</style>
