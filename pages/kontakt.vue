<template>
  <section class="">
    <!-- HERO -->
    <section class="section1" itemscope aria-label="Kontakt – Hero" itemtype="https://schema.org/ContactPage">
      <v-row class="ma-0 align-center" style="min-height: 640px;">
        <v-col cols="12" md="7" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1">Kontakt – immowarto</h1>
            <h2 class="fade-in delay-2">Matterport-3D, virtuelle Rundgänge & Beratung</h2>
            <p class="fade-in pt-5 delay-3">
              Kostenlose Erstberatung. Wir melden uns in der Regel <strong>innerhalb von 24&nbsp;Stunden</strong>.
            </p>

            <div class="mt-6 btn-row fade-in mt-5 delay-4">
              <a class="btn btn-primary" style="font-size: 14px;" href="tel:+491629741116" aria-label="Jetzt anrufen">Anrufen: +49 162 9741116</a>
              <a class="btn btn-secondary" href="mailto:fastglobeit@gmail.com" aria-label="E-Mail senden">E-Mail schreiben</a>
            </div>
          </header>
        </v-col>

        <v-col cols="12" md="5" class="d-none d-sm-flex hide-on-mobile align-center justify-center">
          <NuxtImg
              class="fade-in delay-2"
              itemprop="image"
              src="/img/kontakt.webp"
              alt="Kontakt – immowarto | Digitale Immobilien & Matterport-3D"
              width="560"
              height="560"
              loading="lazy"
              title="Kontakt – immowarto"
          />
        </v-col>
      </v-row>
    </section>

    <!-- INFOS KOMPAKT -->
    <section class="section3 pt-5" aria-label="Kontaktinformationen" itemscope itemtype="https://schema.org/LocalBusiness">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="d-flex flex-column gap-4">
          <div class="info-box fade-scroll delay-1">
            <h3 class="mb-2">So erreichen Sie uns</h3>
            <p class="mb-2">
              <strong itemprop="name">immowarto</strong><br>
              <span itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
                <span itemprop="streetAddress">Roggenkamp&nbsp;8</span>,
                <span itemprop="postalCode">58093</span>
                <span itemprop="addressLocality">Hagen</span>,
                <span itemprop="addressCountry">DE</span>
              </span>
            </p>
            <p class="mb-1">
              <strong>Telefon:</strong> <a itemprop="telephone" href="tel:+49 162 9741116">+49 162 9741116</a><br>
              <strong>E-Mail:</strong> <a itemprop="email" href="mailto:fastglobeit@gmail.com">fastglobeit@gmail.com</a>
            </p>
          </div>

          <div class="info-grid">
            <div class="mini-card fade-scroll delay-2">
              <h4>Was wir klären</h4>
              <ul>
                <li>Objekttyp & Umfang (Hausaufnahme, Wohnungsaufnahme, Zusatzpakete)</li>
                <li>Einsatzbereich (Vermietung, Dokumentation, Servicekoordination)</li>
                <li>Zugänge/Termine, Budget & Zeitplan</li>
              </ul>
            </div>
            <div class="mini-card fade-scroll delay-3">
              <h4>Antwortzeit</h4>
              <p>Werktags meist <strong>≤ 24&nbsp;h</strong>. Nennen Sie gern Ihre Wunschzeit.</p>
            </div>
            <div class="mini-card fade-scroll delay-4">
              <h4>Datenschutz</h4>
              <p>Wir verarbeiten Ihre Angaben ausschließlich zur Bearbeitung der Anfrage. <NuxtLink to="/datenschutz">Mehr erfahren</NuxtLink>.</p>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>

    <!-- FORMULAR -->
    <section class="section3 contact-page" aria-label="Kontaktformular">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="center">
          <h2 class="fs-40 fade-scroll delay-2">Kontaktformular</h2>
          <p class="mt-3 fs-20 fade-scroll delay-3">
            Kurz Ihr Anliegen schildern – wir melden uns zeitnah zurück. <br>
            Auf Wunsch direkt mit Terminvorschlag für den Scan.
          </p>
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
            'email': 'fastglobeit@gmail.com',
            'telephone': '++49 162 9741116',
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
              'telephone': '++491629741116',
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
  background: #fff;
  color: #1e1e1e;
  border-radius: 16px;
  border: 3px solid #969262;
  box-shadow: 2px 4px 12px rgba(0,0,0,.15);
}
.hint{ color:#444; font-size: .95rem; }

/* Mini-Cards in Grid */
.info-grid{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
.mini-card{
  background: #ffffff;
  border-radius: 16px;
  border: 2px solid #e9e6d6;
  padding: 1rem 1.2rem;
  box-shadow: 2px 6px 18px rgba(0,0,0,.06);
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
</style>
