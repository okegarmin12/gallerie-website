<template>
  <div>
    <!-- Hero / Intro -->
    <section class="section1" itemscope aria-label="Hero-Über-uns" itemtype="https://schema.org/AboutPage">
      <v-row style="width: 100%; min-height: 720px" class="ma-0 align-center">
        <v-col cols="12" md="7" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1" itemprop="name">Über mich – FastglobeIT</h1>
            <h2 class="fade-in delay-2">Ehrlich. Strategisch. Ergebnisorientiert.</h2>
            <p class="fade-in pt-5 delay-3" itemprop="description">
              Wir sind Ihre Webdesign- & SEO-Agentur aus NRW. <br> Unser Anspruch: Websites, die nicht nur gut aussehen
              <br>
              sondern messbar  Kund:innen gewinnen. Handwerklich sauber, <br> suchmaschinenoptimiert und mit klarer Strategie.
            </p>
            <p class="fade-in pt-5 delay-4">
              Von Hagen & Dortmund aus betreuen wir <br> kleine und mittelständische Unternehmen deutschlandweit. <br>
              Persönlich, zuverlässig und mit einem Fokus: Ihr Wachstum.
            </p>
          </header>
        </v-col>
        <v-col cols="12" md="5" class="d-none d-sm-flex hide-on-mobile align-center justify-center">
          <NuxtImg
              class="fade-in delay-2"
              itemprop="image"
              src="/img/ueberuns.webp"
              alt="FastglobeIT – Teamfoto"
              width="600"
              height="400"
              loading="lazy"
              title="FastglobeIT Team"
          />
        </v-col>
      </v-row>
    </section>

    <!-- Werte / USP -->
    <section class="section2 d-flex align-center contact-page" itemscope aria-label="Unsere Werte" itemtype="https://schema.org/CreativeWork">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12" class="d-flex align-center">
          <v-row style="width: 100%;" class="ma-0 justify-center">
            <v-col md="8" cols="12" class="center">
              <h2 class="fs-50 fade-scroll delay-2" style="color: white">Dafür stehen wir</h2>
              <p class="fs-24 mt-5 fade-scroll delay-3" style="color: white">
                Jedes Projekt ist ein Versprechen: Transparenz, Qualität und Performance. <br>
                Wir entwickeln Websites, die zu Ihrem Geschäftsmodell passen – und
                langfristig Ergebnisse liefern.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <v-col md="3" cols="12" style="min-height: 350px" class="fade-scroll delay-1">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>Strategie vor Design</h3>
                      <p>Wir starten mit Ziel, Zielgruppe & Suchintention – erst dann gestalten wir.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-2">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>Performance & SEO</h3>
                      <p>Technisch sauber, schnell und indexierbar. Core Web Vitals inklusive.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-3">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>Partnerschaftlich</h3>
                      <p>Klar kommuniziert. Planbar umgesetzt. Langfristig begleitet.</p>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>

            <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center mt-6">
              <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Kontakt aufnehmen">
                Kostenlose Erstberatung
              </NuxtLink>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section>

    <!-- Team -->
    <section class="section3 d-flex align-center contact-page-white" itemscope aria-label="Team" itemtype="https://schema.org/Organization">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12">
          <v-row class="ma-0 justify-center">
            <v-col md="8" cols="12" class="center">
              <h2 class="fs-50 fade-scroll delay-2">Das Team hinter FastglobeIT</h2>
              <p class="fs-24 mt-5 fade-scroll delay-3">
                Wir kombinieren Design, Technik und Marketing – für Websites, die überzeugen.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <!-- Person 1 -->
                <v-col md="4" cols="12" class="fade-scroll delay-1 d-flex justify-center">
                  <div class="price-card" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard">
                      <h3 itemprop="name" class="center">Stefan Franke</h3>
                      <p  itemprop="jobTitle" class="center mb-2">Webdesign & SEO</p>
                      <p class="center">UX, OnPage-SEO, Performance & Struktur. Verantwortlich für Inhalte, Struktur & Sichtbarkeit.</p>
                    </div>
                  </div>
                </v-col>

                <!-- Person 2 -->
                <v-col md="4" cols="12" style="min-height: 290px" class="fade-scroll delay-2 d-flex justify-center">
                  <div class="price-card" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard">
                      <h3 itemprop="name" class="center">Leandro Graf </h3>
                      <p  itemprop="jobTitle" class="center mb-2">Development & Infrastruktur</p>
                      <p class="center">Headless CMS, Nuxt, Schnittstellen & Hosting. Verantwortlich für Technik & Skalierung.</p>
                    </div>
                  </div>
                </v-col>

                <!-- Person 3 (optional placeholder) -->
                <v-col md="4" cols="12" class="fade-scroll delay-3 d-flex justify-center">
                  <div class="price-card" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard">
                      <h3 itemprop="name" class="center">Partner-Netzwerk</h3>
                      <p  itemprop="jobTitle" class="center mb-2">Foto, Text, Ads</p>
                      <p class="center">Bei Bedarf binden wir Spezialist:innen aus unserem Netzwerk ein – für starke Kampagnen.</p>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>

          </v-row>
        </v-col>
      </v-row>
    </section>

    <!-- Vorgehen / Prozess -->
    <section class="section4 d-flex align-center contact-page-reverse" itemscope itemtype="https://schema.org/HowTo" aria-label="Unser Prozess">
      <v-row style="width: 100%;" class="ma-0 justify-center align-center">
        <v-col md="12" cols="12" class="d-flex justify-center">
          <div>
            <h2 class="fs-50 center fade-scroll delay-2">So arbeiten wir zusammen</h2>
            <p class="fs-24 center mt-5 fade-scroll delay-3">
              Klare Schritte, klare Verantwortlichkeiten – vom Kickoff bis zum Go‑Live.
            </p>
          </div>
        </v-col>

        <v-col md="10" cols="12"  class="mt-6 d-flex justify-center">
          <v-row class="ma-0 justify-center">
            <v-col md="3" cols="12" style="min-height: 300px" class="fade-scroll delay-1">
              <div class="price-card">
                <div class="innercard">
                  <h3>1. Analyse</h3>
                  <p>Ist-Stand, Ziele, Zielgruppe, Keywords & Wettbewerb.
                    <span itemprop="step">Anforderungen schärfen.</span>
                  </p>
                </div>
              </div>
            </v-col>
            <v-col md="3" cols="12" class="fade-scroll delay-2">
              <div class="price-card">
                <div class="innercard">
                  <h3>2. Konzept</h3>
                  <p>Informationsarchitektur, Wireframes, Content‑Plan & SEO‑Grundlage.</p>
                </div>
              </div>
            </v-col>
            <v-col md="3" cols="12" class="fade-scroll delay-3">
              <div class="price-card">
                <div class="innercard">
                  <h3>3. Umsetzung</h3>
                  <p>Design‑System, Development, OnPage‑SEO, Tracking & QA.</p>
                </div>
              </div>
            </v-col>
            <v-col md="3" cols="12" class="fade-scroll delay-4">
              <div class="price-card">
                <div class="innercard">
                  <h3>4. Go‑Live & Pflege</h3>
                  <p>Deployment, Monitoring & laufende Optimierung (SEO & Content).</p>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>

        <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center mt-6">
          <NuxtLink class="btn d-none d-sm-inline-block" to="/leistungen" title="Leistungen ansehen">
            Leistungen ansehen
          </NuxtLink>
        </v-col>
      </v-row>
    </section>

    <!-- Vertrauen / Zahlen -->
    <section class="section5 d-flex align-center contact-page-black" itemscope aria-label="Vertrauen" itemtype="https://schema.org/CreativeWork">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12" class="d-flex align-center">
          <v-row style="width: 100%;" class="ma-0 justify-center">
            <v-col md="8" cols="12" class="center">
              <h2 class="fs-50 fade-scroll delay-2" style="color: white">Warum Kund:innen mit uns arbeiten</h2>
              <p class="fs-24 mt-5 fade-scroll delay-3" style="color: white">
                Über 100 Projekte, branchenübergreifend – von lokalen Dienstleister:innen bis zu mittelständischen Unternehmen.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <v-col md="3" cols="12" style="min-height: 300px" class="fade-scroll delay-1">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>+ Sichtbarkeit</h3>
                      <p>Strukturierte Inhalte, klare Message & lokales SEO für bessere Rankings.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-2">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>+ Geschwindigkeit</h3>
                      <p>Schnelle Ladezeiten & CWV – spürbar für Nutzer:innen und Google.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-3">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>+ Planbarkeit</h3>
                      <p>Transparente Roadmaps, feste Meilensteine & verlässliche Kommunikation.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-4">
                  <div class="price-card">
                    <div class="innercard">
                      <h3>+ Betreuung</h3>
                      <p>Auf Wunsch: laufende SEO‑Pflege, Content‑Updates & Monitoring.</p>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>

            <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center mt-6">
              <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Kontakt aufnehmen">
                Projekt anfragen
              </NuxtLink>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section>

    <!-- FAQ -->
    <section class="section3 d-flex align-center contact-page-white" itemscope itemtype="https://schema.org/FAQPage" aria-label="FAQ">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col md="12" cols="12" class="d-flex justify-center flex-column mx-auto">
          <h2 class="fs-50 fade-scroll delay-2 center">Häufige Fragen</h2>

          <div class="mt-6 fade-scroll center delay-3 " style="cursor: pointer">
            <details class="mb-4">
              <summary><strong>Wie schnell könnt ihr starten?</strong></summary>
              <p>In der Regel innerhalb von 1–2 Wochen. Kleinere Projekte oft schneller.</p>
            </details>
            <details class="mb-4">
              <summary><strong>Welche Systeme nutzt ihr?</strong></summary>
              <p>Meist Nuxt/Vue, Headless‑CMS und moderne Hosting‑Setups – je nach Anforderungen.</p>
            </details>
            <details class="mb-4">
              <summary><strong>Betreut ihr auch nach dem Launch?</strong></summary>
              <p>Ja – mit unserem Paket „SEO & Pflege“ (Monitoring, Updates & Optimierung).</p>
            </details>
          </div>
        </v-col>
      </v-row>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
  )

  document.querySelectorAll('.fade-scroll').forEach((el) => observer.observe(el))
})

useHead({
  title: 'Über uns – FastglobeIT | Webdesign & SEO aus NRW',
  htmlAttrs: { lang: 'de' },
  meta: [
    { name: 'description', content: 'Lernen Sie FastglobeIT kennen: Webdesign & SEO aus Hagen/Dortmund für KMU. Strategisch, performant und messbar. Jetzt unverbindlich kennenlernen.' },
    { name: 'keywords', content: 'FastglobeIT, Webdesign NRW, SEO Hagen, SEO Dortmund, Website erstellen lassen, Webagentur KMU, Responsive Webdesign, Core Web Vitals, Technische SEO, Online Marketing NRW' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'author', content: 'FastglobeIT Franke/Graf GbR' },
    { name: 'publisher', content: 'FastglobeIT Franke/Graf GbR' },
    // Open Graph
    { property: 'og:title', content: 'Über uns – FastglobeIT | Webdesign & SEO aus NRW' },
    { property: 'og:description', content: 'Wir gestalten Websites, die wachsen – mit SEO, Performance & klarer Strategie.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fastglobeit.de/ueber-uns' },
    { property: 'og:image', content: 'https://fastglobeit.de/img/Logo.webp' },
    { property: 'og:locale', content: 'de_DE' },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Über uns – FastglobeIT' },
    { name: 'twitter:description', content: 'Webdesign & SEO aus NRW. Lernen Sie unser Team & unseren Prozess kennen.' },
    { name: 'twitter:image', content: 'https://fastglobeit.de/img/Logo.webp' }
  ],
  link: [
    { rel: 'canonical', href: 'https://fastglobeit.de/ueber-uns' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': 'https://fastglobeit.de/ueber-uns#about',
            'url': 'https://fastglobeit.de/ueber-uns',
            'name': 'Über uns – FastglobeIT',
            'isPartOf': { '@id': 'https://fastglobeit.de/#website' },
            'about': { '@id': 'https://fastglobeit.de/#org' },
            'inLanguage': 'de'
          },
          {
            '@type': 'Organization',
            '@id': 'https://fastglobeit.de/#org',
            'name': 'FastglobeIT Franke/Graf GbR',
            'url': 'https://fastglobeit.de/',
            'logo': 'https://fastglobeit.de/img/Logo.webp',
            'image': 'https://fastglobeit.de/img/Logo.webp',
            'email': 'fastglobeit@gmail.com',
            'telephone': '+491786565122',
            'founder': [
              { '@type': 'Person', 'name': 'Leandro Graf' },
              { '@type': 'Person', 'name': 'Stefan Franke' }
            ],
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
            ]
          },
          {
            '@type': 'WebSite',
            '@id': 'https://fastglobeit.de/#website',
            'url': 'https://fastglobeit.de/',
            'name': 'FastglobeIT',
            'inLanguage': 'de'
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://fastglobeit.de/ueber-uns#faq',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': 'Wie schnell könnt ihr starten?',
                'acceptedAnswer': { '@type': 'Answer', 'text': 'In der Regel innerhalb von 1–2 Wochen.' }
              },
              {
                '@type': 'Question',
                'name': 'Welche Systeme nutzt ihr?',
                'acceptedAnswer': { '@type': 'Answer', 'text': 'Nuxt/Vue, Headless‑CMS und moderne Hosting‑Setups.' }
              },
              {
                '@type': 'Question',
                'name': 'Betreut ihr auch nach dem Launch?',
                'acceptedAnswer': { '@type': 'Answer', 'text': 'Ja – mit „SEO & Pflege“ als laufendem Service.' }
              }
            ]
          }
        ]
      })
    }
  ]
})
</script>

<style>
/* Reuse existing styles and components from the Startseite */
.section1{
  background-color: black;
  min-height: 800px;
  box-shadow: 4px 4px 8px black;
}

/* Cards reuse the price-card aesthetics for visual consistency */
.price-card {
  background-color: #ffffff;
  border-radius: 20px;
  width: 100%;
  min-height: 260px;
  max-width: 350px;
  box-shadow: 4px 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}
.price-card:hover {
  transform: scale(1.05);
  border: 3px solid #969262;
  box-shadow: 10px 13px 20px rgba(9, 9, 9, 0.99);
}
.price-card h3 { font-size: 1.3rem; font-weight: 700; margin-bottom: 0.5rem; }
.price-card p { font-size: 1rem; color: #444; }
.cardimg{ border-radius: 19px 19px 0 0 !important; }
.innercard{
  padding: 10px;
  justify-items: center;
}

/* Small cosmetic helpers */
.summary { cursor: pointer; }

@media (max-width: 768px) {
  .price-card { margin-bottom: 2rem; }
}
</style>
