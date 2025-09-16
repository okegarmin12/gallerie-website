<template>
  <section class="">
    <!-- HERO -->
    <section class="section1" itemscope aria-label="Kontakt – Hero" itemtype="https://schema.org/ContactPage">
      <v-row class="ma-0 align-center" style="min-height: 640px;">
        <v-col cols="12" md="7" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1">Kontakt – FastglobeIT</h1>
            <h2 class="fade-in delay-2">Webentwicklung, SEO & Beratung aus NRW</h2>
            <p class="fade-in pt-5 delay-3">
              Kostenlose Erstberatung. Wir melden uns in der Regel <strong>innerhalb von 24&nbsp;Stunden</strong>.
            </p>

            <div class="mt-6 btn-row fade-in mt-5 delay-4">
              <a class="btn btn-primary " style="font-size: 14px;" href="tel:+491786565122" aria-label="Jetzt anrufen">Anrufen: +49&nbsp;178&nbsp;6565122</a>
              <a class="btn btn-secondary" href="mailto:fastglobeit@gmail.com" aria-label="E‑Mail senden">E‑Mail schreiben</a>
            </div>
          </header>
        </v-col>
        <v-col cols="12" md="5" class="d-none d-sm-flex hide-on-mobile align-center justify-center">
          <NuxtImg
              class="fade-in delay-2"
              itemprop="image"
              src="/img/kontakt.webp"
              alt="Kontakt – FastglobeIT Webagentur NRW"
              width="560"
              height="560"
              loading="lazy"
              title="Kontakt – FastglobeIT"
          />
        </v-col>
      </v-row>
    </section>

    <!-- INFOS KOMPAKT -->
    <section class="section3  pt-5" aria-label="Kontaktinformationen" itemscope itemtype="https://schema.org/Organization">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="d-flex flex-column gap-4">
          <div class="info-box fade-scroll delay-1">
            <h3 class="mb-2">So erreichen Sie uns</h3>
            <p class="mb-2">
              <strong>FastglobeIT Franke/Graf GbR</strong><br>
              <span itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
                <span itemprop="streetAddress">Roggenkamp&nbsp;8</span>,
                <span itemprop="postalCode">58093</span>
                <span itemprop="addressLocality">Hagen</span>,
                <span itemprop="addressCountry">DE</span>
              </span>
            </p>
            <p class="mb-1">
              <strong>Telefon:</strong> <a itemprop="telephone" href="tel:+491786565122">+49&nbsp;178&nbsp;6565122</a><br>
              <strong>E‑Mail:</strong> <a itemprop="email" href="mailto:fastglobeit@gmail.com">fastglobeit@gmail.com</a>
            </p>
            <p class="hint mt-2">Persönlich in <strong>Hagen</strong> & <strong>Dortmund</strong> – digital in ganz NRW/DE.</p>
          </div>

          <div class="info-grid">
            <div class="mini-card fade-scroll delay-2">
              <h4>Was wir klären</h4>
              <ul>
                <li>Status quo & Ziele (Sichtbarkeit, Leads, Relaunch)</li>
                <li>Leistungsumfang (Webdesign, SEO)</li>
                <li>Budgetrahmen & Zeitplan</li>
              </ul>
            </div>
            <div class="mini-card fade-scroll delay-3">
              <h4>Antwortzeit</h4>
              <p>Werktags meist <strong>≤ 24&nbsp;h</strong>. Notieren Sie gern Ihre Wunschzeit.</p>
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
    <section class="section3 contact-page  " aria-label="Kontaktformular">
      <v-row class="ma-0 justify-center">
        <v-col md="8" cols="12" class="center">
          <h2 class="fs-40 fade-scroll delay-2">Kontaktieren Sie uns über unser Kontaktformular</h2>
          <p class="mt-3 fs-20 fade-scroll delay-3">Wir antworten innerhalb kurzer Zeit. <br> Lassen Sie uns gerne vorab wissen worum es geht.</p>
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
  title: 'Kontakt | FastglobeIT – Webentwicklung, SEO & Beratung in NRW',
  htmlAttrs: { lang: 'de' },
  meta: [
    { name: 'description', content: 'Kontakt zur Webagentur FastglobeIT: Webentwicklung, SEO & digitale Strategien aus Hagen/Dortmund. Kostenlose Erstberatung & schnelle Rückmeldung.' },
    { name: 'keywords', content: 'Kontakt Webdesign Hagen, Kontakt SEO Dortmund, Webagentur NRW, kostenlose Erstberatung, digitale Strategie, FastglobeIT, Webentwicklung Kontakt' },
    { name: 'robots', content: 'index, follow' },
    { name: 'author', content: 'FastglobeIT Franke/Graf GbR' },
    { name: 'publisher', content: 'FastglobeIT Franke/Graf GbR' },
    { property: 'og:title', content: 'Kontakt | FastglobeIT – Webentwicklung, SEO & Beratung' },
    { property: 'og:description', content: 'Webentwicklung, SEO & digitale Beratung aus Hagen – jetzt kostenloses Erstgespräch anfragen.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fastglobeit.de/kontakt' },
    { property: 'og:image', content: 'https://fastglobeit.de/img/Logo.webp' }
  ],
  link: [ { rel: 'canonical', href: 'https://fastglobeit.de/kontakt' } ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            '@id': 'https://fastglobeit.de/kontakt#page',
            'name': 'Kontakt – FastglobeIT',
            'url': 'https://fastglobeit.de/kontakt',
            'inLanguage': 'de',
            'isPartOf': { '@id': 'https://fastglobeit.de/#website' },
            'about': { '@id': 'https://fastglobeit.de/#org' }
          },
          {
            '@type': 'Organization',
            '@id': 'https://fastglobeit.de/#org',
            'name': 'FastglobeIT Franke/Graf GbR',
            'url': 'https://fastglobeit.de/',
            'email': 'fastglobeit@gmail.com',
            'telephone': '+491786565122',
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
              'telephone': '+491786565122',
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

