<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer pt-5" role="contentinfo" >
    <v-row style="width: 100%; height: 100%" class="ma-0 pt-5 d-flex justify-center">
      <v-col sm="3" cols="10" class="d-flex justify-center mt-5">
          <NuxtLink to="/" title="Zur Startseite">
            <NuxtImg
                src="/img/logoVertikal.webp"
                alt="FastglobeIT – Webagentur Hagen"
                width="250"
                height="250"
                loading="lazy"
                title="FastglobeIT – Webagentur Hagen"
            />
          </NuxtLink>

      </v-col>
      <v-col class="" sm="2" cols="10">
        <div class="footer-legal " itemscope itemtype="http://schema.org/LocalBusiness">
          <h2 itemprop="name" class="footerh2">FastglobeIT</h2><br> <br> <br>
          <span itemprop="address" itemscope itemtype="http://schema.org/PostalAddress">
          <span itemprop="streetAddress">Roggenkamp 8</span>,
          <span itemprop="postalCode">58093</span>
          <span itemprop="addressLocality">Hagen</span>
         </span><br>
          <span>Telefon: <a class="footerLink mt-1" title="+491786565122" href="tel:+491786565122" itemprop="telephone">0178 6565122</a></span><br><br>
          <span class="mt-3">E-Mail: <a class="footerLink" title="fastglobeit@gmail.com" href="mailto:fastglobeit@gmail.com" itemprop="email">fastglobeit@gmail.com</a></span>
        </div>
      </v-col>
      <v-col class="d-flex " sm="2" cols="10">
        <div class="footer-legal">
          <h2 class="footerh2">
            Professionell und regional
          </h2>
          <span class="footerLink">
            FastglobeIT bietet professionelle Webentwicklung, SEO und digitale Lösungen in Nordrhein-Westfalen. Unter anderem in Hagen, Dortmund, Bochum, Essen, Köln, Düsseldorf, Wuppertal und Münster. <br>
            Unsere Leistungen richten sich an Unternehmen, Freiberufler und Organisationen mit Fokus auf Sichtbarkeit und Performance.
          </span>
        </div>
      </v-col>
      <v-col class="d-flex " sm="3" cols="10">
        <v-row class="ma-0">
          <v-col class="pa-0 ma-0" cols="12">
            <div class="footer-legal">
              <h2 class="footerh2">
                Bereit?
              </h2>
              <br>
              <br>
              <span class="footerLink">
              Digitale Lösungen, die wirken. <br>
              Jetzt Kontakt aufnehmen <br> und durchstarten!
              </span>
            </div>
          </v-col>
          <v-col cols="12">
            <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Kontakt aufnehmen">
              kontakt
            </NuxtLink>

          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <div  class="footer-separator" />
    <v-row class="footer-legal justify-center">
      <v-col cols="10">
      <p>&copy; {{ currentYear }} FastglobeIT – Webentwicklung Nähe Dortmund</p>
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
.footerh2{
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
