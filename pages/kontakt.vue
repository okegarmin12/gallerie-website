<template>
  <section class="">
    <!-- HERO -->

    <section class="section1 hero-background" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/LocalBusiness">
      <v-row style="width: 100%; height: 900px" class="ma-0">
        <v-col cols="12" md="7" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1">Kontakt – immowarto</h1>
            <h2 class="fade-in delay-2">Matterport-3D, virtuelle Rundgänge & Beratung</h2>
            <p class="fade-in pt-5 delay-3">
              Kostenlose Erstberatung. Wir melden uns in der Regel <strong>innerhalb von 24&nbsp;Stunden</strong>.
            </p>

            <div class="mt-6 btn-row fade-in mt-5 delay-4">
              <a class="btn btn-primary" style="font-size: 14px;" href="tel:+4916092690060" aria-label="Jetzt anrufen">Anrufen: +49 160 92690060</a>
              <a class="btn btn-secondary" href="mailto:info@immowarto.de" aria-label="E-Mail senden">E-Mail schreiben</a>
            </div>
          </header>
        </v-col>
      </v-row>
    </section>


    <!-- INFOS KOMPAKT -->
    <section style="background-color: #171717; min-height: 300px" class="section3 pt-5" aria-label="Kontaktinformationen" itemscope itemtype="https://schema.org/LocalBusiness">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="d-flex flex-column gap-4">


          <div class="info-grid">
            <div class="mini-card fade-scroll delay-2">
              <h3 class="center fs-30">Was wir klären</h3>
              <ul>
                <li style="color: white">Objekttyp & Umfang (Hausaufnahme, Wohnungsaufnahme, Zusatzpakete)</li>
                <li style="color: white">Einsatzbereich (Vermietung, Dokumentation, Servicekoordination)</li>
                <li style="color: white">Zugänge/Termine, Budget & Zeitplan</li>
              </ul>
            </div>
            <div class="mini-card fade-scroll delay-3">
              <h3  class="center fs-30">Antwortzeit</h3>
              <p class="center"  style="color: white"> Wir melden uns innerhalb 24h bei Ihnen</p>
            </div>
            <div class="mini-card fade-scroll delay-4">
              <h3 class="center fs-30">Datenschutz</h3>
              <p  style="color: white" class="center">Wir verarbeiten Ihre Angaben ausschließlich zur Bearbeitung der Anfrage. <NuxtLink style="color: #9dc6f3;" to="/datenschutz">Mehr erfahren</NuxtLink>.</p>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>

    <!-- FORMULAR -->
    <section  style="background-color: #3c3c3c" class="section3 hero2-background contact-page" aria-label="Kontaktformular">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="center" >
          <div style="border: 2px grey solid; margin-left: 7%; margin-right: 7%; border-radius: 20px; backdrop-filter: blur(2px); box-shadow: 2px 4px 12px rgba(0,0,0,.15)">
            <h2 class="fs-40 fade-scroll delay-2">Kontaktformular</h2>
            <p class="mt-3 fs-20 fade-scroll delay-3">
              Kurz Ihr Anliegen schildern – wir melden uns zeitnah zurück. <br>
              Auf Wunsch direkt mit Terminvorschlag für den Scan.
            </p>

          </div>
        </v-col>

        <v-col md="8" cols="12" class="fade-scroll delay-2">
          <ContactForm />
        </v-col>
      </v-row>
    </section>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.2 })

  document.querySelectorAll('.fade-scroll').forEach((el) => observer.observe(el))
})

useHead({
  title: 'Kontakt | immowarto – Matterport-3D & virtuelle Rundgänge',
  htmlAttrs: { lang: 'de' },
  meta: [
    { name: 'description', content: 'Kontakt zu immowarto: Matterport-3D-Scans, digitale Hausaufnahmen und virtuelle Rundgänge. Kostenlose Erstberatung & schnelle Rückmeldung.' },
    { name: 'keywords', content: 'Kontakt Matterport, virtuelle Rundgänge, digitale Immobilienaufnahme, Hausaufnahme, Wohnungsaufnahme, Saarlnad' },
    { name: 'robots', content: 'index, follow' },
    { name: 'author', content: 'immowarto' },
    { name: 'publisher', content: 'immowarto' },

    // Open Graph
    { property: 'og:title', content: 'Kontakt | immowarto – Matterport-3D & virtuelle Rundgänge' },
    { property: 'og:description', content: 'Digitale Immobilienaufnahme mit Matterport. Kontaktieren Sie uns für eine unverbindliche Erstberatung.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://immowarto.de/kontakt' },
    { property: 'og:image', content: 'https://immowarto.de/img/logo-immowarto.webp' },
    { property: 'og:locale', content: 'de_DE' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Kontakt | immowarto – Matterport-3D & virtuelle Rundgänge' },
    { name: 'twitter:description', content: '3D-Scans, virtuelle Rundgänge und digitale Dokumentation – jetzt anfragen.' },
    { name: 'twitter:image', content: 'https://immowarto.de/img/Logo.webp' }
  ],
  link: [
    { rel: 'canonical', href: 'https://immowarto.de/kontakt' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': 'https://immowarto.de/#website',
            'url': 'https://immowarto.de/',
            'name': 'immowarto',
            'inLanguage': 'de'
          },
          {
            '@type': 'ContactPage',
            '@id': 'https://immowarto.de/kontakt#page',
            'name': 'Kontakt – immowarto',
            'url': 'https://immowarto.de/kontakt',
            'inLanguage': 'de',
            'isPartOf': { '@id': 'https://immowarto.de/#website' },
            'about': { '@id': 'https://immowarto.de/#org' }
          },
          {
            '@type': 'LocalBusiness',
            '@id': 'https://immowarto.de/#org',
            'name': 'immowarto',
            'url': 'https://immowarto.de/',
            'email': 'info@immowarto.de',
            'telephone': '+4916092690060',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': 'Roggenkamp 8',
              'postalCode': '58093',
              'addressLocality': 'Hagen',
              'addressCountry': 'DE'
            },
            'areaServed': [
              { '@type': 'AdministrativeArea', 'name': 'Nordrhein-Westfalen' },
              { '@type': 'Country', 'name': 'Deutschland' }
            ],
            'contactPoint': {
              '@type': 'ContactPoint',
              'telephone': '+4916092690060',
              'contactType': 'customer service',
              'areaServed': 'DE',
              'availableLanguage': ['de']
            }
          }
        ]
      })
    }
  ]
})
</script>

<style scoped>
.center { text-align: center; }

/* kompakte Info-Box */
.info-box{
  padding: 1.5rem;
  background: #000000;
  color: #ffffff;
  border-radius: 16px;
  border: 3px solid #969262;
  box-shadow: 2px 4px 12px rgba(0,0,0,.15);
}
.hint{ color:#444; font-size: .95rem; }

/* Mini-Cards in Grid */
.info-grid{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
.mini-card{

  padding: 1rem 1.2rem;
  color: white;

}
.mini-card h4{ font-size: 1.05rem; margin-bottom: .4rem; }
.mini-card p, .mini-card li{ color:#444; }

/* Buttons */
.btn-row{ display:flex; gap:.75rem; flex-wrap:wrap; }
.btn-primary{ background:#969262; color:#fff; padding:.8rem 1rem; border-radius:12px; display:inline-block; }
.btn-secondary{ background:#fff; color:#000; padding:.8rem 1rem; border-radius:12px; display:inline-block; border:2px solid #969262; }
.btn-primary:hover, .btn-secondary:hover{ filter:brightness(.95); }

/* Sektionen wie Startseite */
.section1{ background-color:black; box-shadow:4px 4px 8px black; }
.section3{ background:#fff; }
.section5{ background:#000; padding:40px 0; }

@media (max-width: 1024px){ .info-grid{ grid-template-columns: 1fr; } }
@media (max-width: 768px){ .btn-row{ justify-content:center; } }

.hero2-background {
  background-image: url('/img/kontakt.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;
}

</style>
