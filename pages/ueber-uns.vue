<template>
  <div>
    <section class="section1 hero-background" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/LocalBusiness">
      <v-row style="width: 100%; height: 900px" class="ma-0">
        <v-col cols="12" md="7" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1" itemprop="name">
              Immobilien digital gedacht
            </h1>

            <h2 class="fade-in delay-2">
              Aus Verwaltungspraxis entstanden <br> für Ihren Alltag gebaut
            </h2>
            <p class="fade-in pt-5 delay-3" itemprop="description">
              Wir verbinden mehrjährige Erfahrung in der Immobilienverwaltung mit Matterport-3D, <br>
              damit Prozesse schlanker werden und Entscheidungen schneller fallen.
            </p>

            <p class="fade-in pt-5 delay-4">
              Unser Fokus: pragmatische Lösungen, klare Kommunikation und Ergebnisse, <br>
              die Zeit sparen und Transparenz schaffen.
            </p>
          </header>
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
                Wir kombinieren echte Verwaltungserfahrung mit moderner 3D-Technik, damit digitale Modelle im Alltag
                <br>
                wirklich helfen: weniger Vor-Ort-Termine, klarere Abstimmungen und belastbare Dokumentation.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <v-col md="3" cols="12" style="min-height: 350px" class="fade-scroll delay-1">
                  <div class="price-card1">
                    <div class="innercard ">
                      <h3 class="center fs-30">Transparente Doku.</h3>
                      <p class="center fs-22 text-white">Wichtige Punkte <br> werden markiert, Zustände nachvollziehbar festgehalten und sicher geteilt.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-2">
                  <div class="price-card1">
                    <div class="innercard">
                      <h3 class="center fs-30">Praxisnah &  effizient</h3>
                      <p class="center fs-22 text-white">Wir denken aus Sicht der Verwaltung: kurze Wege, klare Ergebnisse und 3D-Rundgänge, die sofort nutzbar sind.</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-3">
                  <div class="price-card1 ">
                    <div class="innercard">
                      <h3 class="center  fs-30">Support &  Pflege</h3>
                      <p class="center fs-22 text-white">Auf Wunsch übernehmen wir Updates, Rescans und Rechteverwaltung, damit Ihre Modelle aktuell bleiben.</p>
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
    <section class="section3 hero3-background d-flex align-center contact-page-white" itemscope aria-label="Team" itemtype="https://schema.org/Organization">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12">
          <v-row class="ma-0 justify-center">
            <v-col md="8" cols="12" class="center">
              <h2 class="fs-50 fade-scroll text-white delay-2">Das Team hinter Immowarto</h2>
              <p class="fs-24 mt-5 text-white fade-scroll delay-3">
                Wir arbeiten in festen Rollen zusammen, damit jeder Schritt sitzt: Beratung, <br>
                3D-Erfassung und die saubere Aufbereitung Ihrer Daten greifen nahtlos ineinander.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <!-- Person 1 -->
                <v-col md="4" cols="12" class="fade-scroll delay-1 d-flex justify-center">
                  <div class="price-card2" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard">
                      <h3 itemprop="name" class="center fs-24">Projektleitung & Beratung</h3>
                      <p class="center fs-18 mt-6">Klärt Ziel, Umfang und Timing, <br> führt durch den Prozess und <br> bleibt Ihr fester Kontakt.</p>
                    </div>
                  </div>
                </v-col>

                <!-- Person 2 -->
                <v-col md="4" cols="12" style="min-height: 290px" class="fade-scroll delay-2 d-flex justify-center">
                  <div class="price-card2" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard ">
                      <h3 itemprop="name" class="center fs-24">3D-Erfassung & Technik</h3>
                      <p class="center fs-18 mt-6">Plant den Scan vor Ort, <br> richtet Equipment ein und sorgt für <br> präzise, störungsarme Aufnahmen.</p>
                    </div>
                  </div>
                </v-col>

                <!-- Person 3 (optional placeholder) -->
                <v-col md="4" cols="12"  class="fade-scroll delay-3 d-flex justify-center">
                  <div class="price-card2" style="backdrop-filter: blur(20px)" itemscope itemtype="https://schema.org/Person">
                    <div class="innercard" >
                      <h3 itemprop="name" class="center fs-24">Digitale Verarbeitung</h3>
                      <p class="center mt-6 fs-18">Verarbeitet die Modelle, <br> setzt Labels, regelt Zugriffe/Passwörter
                        <br> und übernimmt Updates & Rescans.</p>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>

          </v-row>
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
                Was andere über unsere Zusammenarbeit sagen <br> echte Erfahrungen aus Verwaltung, Eigentum, Handwerk und Vermietung.
              </p>
            </v-col>

            <v-col md="10" cols="12" class="mt-6">
              <v-row class="ma-0 justify-center">
                <v-col md="3" cols="12" style="min-height: 300px" class="fade-scroll delay-1">
                  <div class="price-card1">
                    <div class="innercard">
                      <h3 class="text-white fs-24">Sebastian Vielberg</h3>
                      <p class="text-white fs-20">„Wir sind absolut begeistert! Von der ersten Kontaktaufnahme bis zur Umsetzung hat alles reibungslos funktioniert. Die Kommunikation war immer freundlich, transparent und zuverlässig. So wünscht man sich das als Kunde – klare Empfehlung!“</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-2">
                  <div class="price-card1">
                    <div class="innercard">
                      <h3 class="text-white fs-24">Patrick Berger</h3>
                      <p class="text-white fs-20">„Wir beauftragen die Firma regelmäßig mit der Objekterfassung für unser Unternehmen. Die Arbeit wurde stehts schnell, professionell und mit viel Liebe zum Detail erledigt. Man merkt bei jedem Auftrag, dass hier Erfahrung und Leidenschaft drinsteckt.“</p>
                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-3">
                  <div class="price-card1">
                    <div class="innercard">
                      <h3 class="text-white fs-24">Sabrina Spaniol</h3>
                      <p class="text-white fs-20">„Top Service, faire Preise und eine sehr kompetente Beratung. Besonders gefallen hat uns, dass auf unsere individuellen Wünsche eingegangen wurde. Das Ergebnis hat unsere Erwartungen sogar übertroffen.“</p>

                    </div>
                  </div>
                </v-col>
                <v-col md="3" cols="12" class="fade-scroll delay-4">
                  <div class="price-card1">
                    <div class="innercard">
                      <h3 class="text-white fs-24">Stefan Franke</h3>
                      <p class="text-white fs-20">„Sehr zuverlässig, pünktlich und kundenorientiert. Wir fühlen uns bestens betreut und können dieses Unternehmen ohne Einschränkungen weiterempfehlen. Hier stimmt einfach alles – von der Qualität bis zum Service.“</p>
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
              <p>Wir arbeiten mit Matterport-3D (Pro-Kameras/ kompatible Sensoren) <br>
                und liefern die Rundgänge über die Matterport-Cloud – teilbar per Link, <br>
                auf Wunsch passwortgeschützt. Labels/POIs,  <br>
                Snapshots und optional Grundriss-Exporte gehören dazu. <br>
                Datenspeicherung DSGVO-konform, Zugriffe nach Absprache.</p>
            </details>
            <details class="mb-4">
              <summary><strong>Betreut ihr auch nach dem Scan?</strong></summary>
              <p>Ja – mit unserem Paket „Pflege & Updates“: Monitoring der Rundgänge/Links, <br>
                Rescans bei Änderungen, Erweiterung der Labels/POIs, Rechte- und Zugriffsmanagement<br>
                sowie technische Aktualisierungen. Auf Wunsch mit SLA (Service Level Agreement) und festen Reaktionszeiten.<br>
              </p>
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
  title: 'Immowarto- Überuns | Digitale Immobilien & Matterport 3D',
  htmlAttrs: { lang: 'de' },
  meta: [
    { name: 'description', content: 'Über uns: Wir verbinden Verwaltungspraxis mit Matterport-3D. Digitale Haus- & Wohnungsaufnahmen, virtuelle Rundgänge und klare, belastbare Dokumentation – für weniger Vor-Ort-Termine und mehr Transparenz.' },
    { name: 'keywords', content: 'Immowarto, Matterport 3D, virtuelle Rundgänge, digitale Immobilienaufnahme, Hausaufnahme, Wohnungsaufnahme, WEG Verwaltung, Vermietung, Dokumentation, Saarland, Rheinland-Pfalz, NRW' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'author', content: 'immowarto' },
    { name: 'publisher', content: 'immowarto' },

// Open Graph
    { property: 'og:title', content: 'Über uns – Immowarto | Digitale Immobilien & Matterport 3D' },
    { property: 'og:description', content: 'Wir machen Immobilien digital erlebbar: Matterport-3D-Scans, virtuelle Rundgänge und praxisnahe Prozesse – aus Verwaltungserfahrung entstanden.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://immowarto.de/ueber-uns' },
    { property: 'og:image', content: 'https://immowarto.de/img/Logo.webp' },
    { property: 'og:locale', content: 'de_DE' },

// Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Über uns – immowarto' },
    { name: 'twitter:description', content: 'Matterport-3D, virtuelle Rundgänge & digitale Dokumentation – wer wir sind und wie wir arbeiten.' },
    { name: 'twitter:image', content: 'https://immowarto.de/img/Logo.webp' }
  ],
  link: [
    { rel: 'canonical', href: 'https://immowarto.de/ueber-uns' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': 'https://immowarto.de/ueber-uns#about',
            'url': 'https://immowarto.de/ueber-uns',
            'name': 'Über uns – immowarto',
            'isPartOf': { '@id': 'https://immowarto.de/#website' },
              'about': { '@id': 'https://immowarto.de/#org' },
                'inLanguage': 'de'
              },
          {
            '@type': 'Organization',
            '@id': 'https://immowarto.de/#org',
            'name': 'immowarto',
            'url': 'https://immowarto.de/',
            'logo': 'https://immowarto.de/img/Logo.webp',
            'image': 'https://immowarto.de/img/Logo.webp',
            'email': 'info@immowarte.de',
            'telephone': '+4916092690060',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': 'Kranichweg 4a',
              'postalCode': '66773',
              'addressLocality': 'Schwalbach',
              'addressCountry': 'DE'
            },
            'areaServed': [
              { '@type': 'AdministrativeArea', 'name': 'Nordrhein-Westfalen' },
              { '@type': 'Country', 'name': 'Deutschland' }
            ],
            'sameAs': []
          },
          {
            '@type': 'WebSite',
            '@id': 'https://immowarto.de/#website',
            'url': 'https://immowarto.de/',
            'name': 'immowarto',
            'inLanguage': 'de'
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://immowarto.de/ueber-uns#faq',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': 'Wie schnell könnt ihr starten?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'In der Regel innerhalb von 1–2 Wochen nach Klärung von Umfang, Zugängen und Terminen.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Welche Systeme nutzt ihr?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Matterport-3D (Pro-Kameras/kompatible Sensoren) mit Bereitstellung über die Matterport-Cloud – teilbar per Link, optional passwortgeschützt oder als Website-Einbettung. Inklusive Labels/POIs, Snapshots und auf Wunsch Grundriss-Export. DSGVO-konforme Speicherung, Zugriffe nach Absprache.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Betreut ihr auch nach dem Launch?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Ja – mit „Pflege & Updates“: Monitoring der Links, Rescans bei Änderungen, Erweiterung der Labels/POIs, Rechte- und Zugriffsmanagement sowie technische Aktualisierungen. Auf Wunsch mit SLA und festen Reaktionszeiten.'
                }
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

.price-card1 {
  width: 100%;
  min-height: 310px;
  max-width: 350px;
  transition: transform 0.3s ease;
  border-left: 1px solid rgba(221, 221, 221, 0.63);
  border-top: 1px solid rgba(221, 221, 221, 0.6);
  border-radius: 16px;
  box-shadow: 2px 4px 12px rgba(0, 0, 0, 0.15);
  background-color: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(100px);
}
.price-card2 {
  width: 100%;
  min-height: 260px;
  max-width: 350px;
  transition: transform 0.3s ease;
  border-left: 1px solid rgba(221, 221, 221, 0.63);
  border-top: 1px solid rgba(221, 221, 221, 0.6);
  border-radius: 16px;
  box-shadow: 2px 4px 12px rgba(0, 0, 0, 0.15);
  background-color: rgba(35, 35, 35, 0.54);
  position: relative;
  color: white;
}

.price-card2 .innercard { position: relative; z-index: 1; }
.price-card h3 { font-size: 1.3rem; font-weight: 700; margin-bottom: 0.5rem; }
.price-card p { font-size: 1rem; color: #444; }
.cardimg{ border-radius: 19px 19px 0 0 !important; }
.innercard{
  padding: 10px;
  justify-items: center;

}

/* Small cosmetic helpers */
.summary { cursor: pointer; }

.hero3-background {
  background-image: url('/img/team.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;
}

@media (max-width: 768px) {
  .price-card { margin-bottom: 2rem; }
}
</style>
