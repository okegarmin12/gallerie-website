<template>
<div style="overflow-x: hidden">
  <section class="section1 hero-background" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/LocalBusiness">
    <v-row style="width: 100%; height: 900px" class="ma-0">
      <v-col cols="12" md="7" class="d-flex justify-center align-center">
        <header class="hero-text">
          <h1 class="fade-in delay-1" itemprop="name">
            Digitale 3D-Rundgänge für effiziente Immobilienverwaltung
          </h1>

          <h2 class="fade-in delay-2">
            Die Zukunft der <br> Immobilienverwaltung <br> beginnt digital.
          </h2>
          <p class="fade-in pt-5 delay-3">
            Digitale 3D-Rundgänge für effiziente Immobilienverwaltung bringen Ihre Objekte online erlebbar ins Web –
            <br>
            mit modernen 3D-Scans, die Besichtigungen vereinfachen und Verwaltungsaufwand spürbar reduzieren.
          </p>

          <p class="fade-in pt-5 delay-4">
            So gewinnen Teams Zeit, entlasten den Alltag und präsentieren Objekte
            professionell, effizient und zukunftsorientiert für Eigentümer, Mieter und Verwalter.
            <br>
            <span class="sr-only">Die Zukunft der Immobilienverwaltung beginnt digital.</span>
          </p>
        </header>
      </v-col>

    </v-row>
  </section>




  <section class="section2 d-flex align-center contact-page" itemscope aria-label="Leistungen" itemtype="https://schema.org/Service">
    <v-row style="width: 100%;" class="ma-0 align-center">
      <v-col cols="12" class="d-flex align-center" md="12">
        <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">
          <v-col md="8" cols="12">
            <h2 style="color: white" class="center fade-scroll delay-2 fs-50" itemprop="name">
              Unsere Leistungen im Überblick
            </h2>
          </v-col>

          <v-col md="8" cols="12">
            <p style="color: white" class="center fade-scroll fs-24 delay-3 mt-5" itemprop="description">
              Von digitalen Hausaufnahmen bis zu ergänzenden Servicepaketen:
              Entdecken Sie, wie wir Immobilienprozesse vereinfachen und modern gestalten.
              Alle Details finden Sie auf unserer Leistungsseite.
            </p>
          </v-col>

          <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center">
            <NuxtLink class="btn d-none d-sm-inline-block" to="/leistungen" title="Unsere Leistungen">
              Zu den Leistungen
            </NuxtLink>
          </v-col>

        </v-row>
      </v-col>
    </v-row>
  </section>







  <section class="section3 d-flex align-center contact-page-white" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/CreativeWork">
    <v-row style="width: 100%;" class="ma-0 align-center">
      <v-col  cols="12" class="d-flex align-center" md="12">
        <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">
          <v-col md="6" cols="12" class="d-flex justify-center">
            <div>
              <h2  class=" fade-scroll delay-2 fs-50">Matterport 3D-Scans für <br> Ihre Immobilien</h2>
              <h3 class="fade-scroll fs-24 delay-3 mt-5">Gebäude digital erfassen, virtuell erleben, jederzeit teilen</h3>

              <p  class=" fade-scroll fs-24  delay-3 mt-5">
                Matterport ist ein innovatives 3D-Kamerasystem, <br>
                das reale Räume millimetergenau erfasst und daraus interaktive, <br>  begehbare Modelle erstellt. <br>
                <br>
                Mit diesen virtuellen Rundgängen lassen sich Immobilien online erkunden, <br>
                wichtige Details markieren und Grundrisse automatisch ableiten. <br>
                So werden Besichtigungen, Dokumentationen und Abstimmungen <br>
                schneller, einfacher und ortsunabhängig.
              </p>

            </div>
          </v-col>
          <v-col md="6" cols="12" class="image-stack">
            <div class="image-wrapper hide-on-mobile">
              <NuxtImg
                  class="fade-scroll delay-1 image-desktop"
                  src="/img/Matterport.png"
                  alt="Webdesign Desktop"
                  width="720"
                  height="390"
                  loading="lazy"
                  title="Inmmo warto Hausverwaltung"
              />
              <NuxtImg
                  class="fade-scroll delay-2 image-tablet"
                  src="/img/Matterport2.webp"
                  alt="Inmmo warto Saarland"
                  width="314"
                  height="420"
                  loading="lazy"
                  title="Inmmo warto vorschaubild digittalisierung"
              />
              <NuxtImg
                  class="fade-scroll delay-3 image-mobile"
                  src="/img/Matterport1.webp"
                  alt="Webdesign Mobile"
                  width="195"
                  height="335"
                  loading="lazy"
                  title="Inmmo warto Metaport"
              />
            </div>

          </v-col>


        </v-row>
      </v-col>
    </v-row>
  </section>


  <section id="angebote" class="section4 d-flex align-center contact-page-reverse" itemscope itemtype="https://schema.org/OfferCatalog" aria-label="Preise & Angebote"
  >
    <v-row style="width: 100%;" class="ma-0 align-center">
      <v-col md="12" cols="12" class="d-flex justify-center">
        <div>
          <h2 class="hero-text1 center " style="color: black">Unsere Pakete für digitale Immobilienaufnahmen</h2>
          <p class=" fs-24 center mt-5">
            Ob Grundausstattung oder Rundumservice wählen Sie das Paket, das zu Ihrem Objekt passt. <br>
            Alle Angebote sind transparent kalkuliert und lassen sich flexibel kombinieren.
          </p>
        </div>
      </v-col>

      <v-row class="ma-0 pt-5 d-flex justify-center">
        <!-- Paket 1 – Hauptpaket: Digitale Hausaufnahme -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-1" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-1 cardimg"
                  src="/img/Matterport.png"
                  alt="Hauptpaket – Digitale Hausaufnahme der Gemeinschaftsflächen"
                  width="350"
                  height="200"
                  loading="lazy"
                  title="Hauptpaket – Digitale Hausaufnahme (Gemeinschaftsflächen)"
              />
              <div class="innercard">
                <h3 itemprop="name" class="center">Digitales Grundpaket</h3>
                <p itemprop="description" class="center">
                  3D-Erfassung aller relevanten Gemeinschaftsflächen als Grundlage für Verwalter, Eigentümer, Mieter und Dienstleister.
                </p>
                <ul>
                  <li>Matterport-3D-Aufnahme von Eingangsbereich, Treppenhaus, Keller, Heizungsraum</li>
                  <li>Digitale Beschriftung der wichtigen Punkte</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Paket 2 – Wohnungsaufnahme (einzeln buchbar) -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-2" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-2 cardimg"
                  src="/img/Besichtigung.png"
                  alt="Wohnungsaufnahme – einzelne Einheiten als virtueller 3D-Rundgang"
                  width="350"
                  height="200"
                  loading="lazy"
                  title="Wohnungsaufnahme – einzeln buchbar"
              />
              <div class="innercard">
                <h3 itemprop="name" class="center">Digitale Wohnungsaufnahme</h3>
                <p itemprop="description" class="center">
                  Präzise 3D-Erfassung einzelner Wohneinheiten – ideal für Vermietung, Dokumentation und Abstimmungen.
                </p>
                <ul>
                  <li>Realistischer 3D-Rundgang der Einheit</li>

                  <li>Klare Darstellung von Zustand & Ausstattung</li>
                  <li>Optimal zur Vorbereitung virtueller Besichtigungen</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Paket 3 – Mieter-Komfort-Paket -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-3" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-3 cardimg"
                  src="/img/Besichtigung1.png"
                  alt="Mieter-Komfort-Paket – virtuelle Wohnungsbesichtigungen"
                  width="350"
                  height="200"
                  loading="lazy"
                  title="Mieter-Komfort-Paket"
              />
              <div class="innercard">
                <h3 itemprop="name" class="center">Besichtigungs-Komfort-Paket</h3>
                <p itemprop="description" class="center">
                  Virtuelle Besichtigungen für Interessenten bequem von zuhause.
                </p>
                <ul>
                  <li>Durchführung virtueller Wohnungsbesichtigungen</li>

                  <li>Einholung von Interessenten-Infos per Checkliste</li>

                  <li>Zeitsparende Vorauswahl & klare Kommunikation</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>


        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-4" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-4 cardimg"
                  src="/img/Besichtigung2.png"
                  alt="Vermietungs-Komplettpaket – Organisation, virtuelle Besichtigungen, Übergabedokumentation"
                  width="350"
                  height="200"
                  loading="lazy"
                  title="Vermietungs-Komplettpaket"
              />
              <div class="innercard">
                <h3 itemprop="name" class="center">Vermietungs-Komplettpaket</h3>
                <p itemprop="description" class="center">
                  Rundum-Service von A bis Z: virtuelles Vermietungsmanagement inklusive Übergabevorbereitung.
                </p>
                <ul>
                  <li> Besichtigungs-Komfort-Paket inklusiv</li>

                  <li>Organisation & Durchführung der virtuellen Besichtigungen</li>

                  <li>Vorbereitung der Übergabe inkl. Zustandsdokumentation</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>



    </v-row>
  </section>



  <section class="section5 d-flex align-center contact-page-black" itemscope aria-label="Digitale Immobilienverwaltung" itemtype="https://schema.org/Service">
    <v-row style="width: 100%;" class="ma-0 align-center">
      <v-col cols="12" class="d-flex align-center" md="12">
        <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">

          <!-- Überschrift -->
          <v-col md="8" cols="12">
            <h2 style="color: white" class="center fade-scroll delay-2 hero-text1">
              Immobilienverwaltung neu gedacht <br>
              digital und zukunftssicher
            </h2>
          </v-col>

          <!-- Textbereich -->
          <v-col md="8" cols="12">
            <p style="color: white" class="center fade-scroll fs-24 delay-3 mt-5">
              Die Anforderungen an moderne Immobilienverwaltungen wachsen stetig:
              mehr gesetzliche Vorgaben, höhere Service-Erwartungen, knappe Zeitressourcen.
              Digitale Lösungen werden so vom Vorteil zur Notwendigkeit.
              <br><br>
              Mit Matterport-3D-Scans lassen sich Gebäude vollständig und detailgenau abbilden.
              Virtuelle Rundgänge ersetzen viele Vor-Ort-Begehungen, erleichtern Abstimmungen
              und liefern eine dauerhafte, nachvollziehbare Dokumentation.
            </p>

            <p style="color: white" class="center fade-scroll fs-24 delay-4 mt-3">
              Unsere Aufgabe ist es, diese Technologie für Ihre Objekte nutzbar zu machen –
              von der Planung der Aufnahmen über die Umsetzung vor Ort bis zur
              strukturierten Bereitstellung der digitalen Modelle. So entsteht eine
              nahtlose Verbindung zwischen technischer Innovation und dem
              praktischen Alltag Ihrer Verwaltung.
            </p>
          </v-col>

          <!-- Call to Action -->
          <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center">
            <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Projekt besprechen">
              Projekt besprechen
            </NuxtLink>

          </v-col>

        </v-row>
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
            observer.unobserve(entry.target) // einmalig
          }
        })
      },
      {
        threshold: 0.2,
      }
  )

  document.querySelectorAll('.fade-scroll').forEach((el) => {
    observer.observe(el)
  })
})


useHead({
  title: 'Digitale Immobilien & Matterport 3D | Virtuelle Rundgänge',
  htmlAttrs: { lang: 'de' },
  meta: [

    { name: 'description', content: 'Matterport-3D-Scans, digitale Hausaufnahmen und virtuelle Rundgänge für Mehrfamilienhäuser. Weniger Vor-Ort-Termine, mehr Transparenz und Effizient.' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'keywords', content: 'Matterport 3D Scan, virtuelle Rundgänge, digitale Immobilienverwaltung, Hausaufnahme, Wohnungsaufnahme, Saarland, Rheinland-Pfalz' },

    // Open Graph
    { property: 'og:title', content: 'immowarto – Digitale Immobilien & Matterport 3D' },
    { property: 'og:description', content: 'Digitale 3D-Rundgänge und Hausaufnahmen mit Matterport: effizient, transparent, ortsunabhängig.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://immowarto.de/' },
    { property: 'og:image', content: 'https://immowarto.de/img/Logo.webp' },
    { property: 'og:locale', content: 'de_DE' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'immowarto – Digitale Immobilien & Matterport 3D' },
    { name: 'twitter:description', content: '3D-Scans, virtuelle Rundgänge und digitale Dokumentation für Immobilien.' },
    { name: 'twitter:image', content: 'https://immowarto.de/img/Logo.webp' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/img/Logo.png' },
    { rel: 'canonical', href: 'https://immowarto.de/' },
    { rel: 'alternate', hreflang: 'de-DE', href: 'https://immowarto.de/' },
    { rel: 'preload', as: 'image', href: '/img/Logo.png', imagesrcset: '/img/Logo.png 600w', imagesizes: '(min-width:1024px) 600px, 70vw', fetchpriority: 'high' as any },
    {rel: 'preload', as: 'image', href: '/img/bgStartseite.webp', fetchpriority: 'high'}

  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://immowarto.de/#org',
            'name': 'immowarto',
            'url': 'https://immowarto.de/',
            'logo': 'https://immowarto.de/img/Logo.webp',
            'image': 'https://immowarto.de/img/Logo.webp',
            'sameAs': []
          },
          {
            '@type': 'WebSite',
            '@id': 'https://immowarto.de/#website',
            'url': 'https://immowarto.de/',
            'name': 'immowarto',
            'publisher': { '@id': 'https://immowarto.de/#org' },
            'inLanguage': 'de',
            'potentialAction': {
              '@type': 'SearchAction',
              'target': 'https://immowarto.de/suche?q={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://immowarto.de/#webpage',
            'url': 'https://immowarto.de/',
            'name': 'Digitale Immobilien & Matterport 3D – immowarto',
            'isPartOf': { '@id': 'https://immowarto.de/#website' },
            'inLanguage': 'de',
            'about': { '@id': 'https://immowarto.de/#org' },
            'primaryImageOfPage': {
              '@type': 'ImageObject',
              'contentUrl': 'https://immowarto.de/img/logo-immowarto.webp'
            }
          },
          {
            '@type': 'OfferCatalog',
            '@id': 'https://immowarto.de/#angebote',
            'name': 'Pakete – Digitale Immobilienaufnahmen',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'item': { '@type': 'Offer', '@id': 'https://immowarto.de/#offer-hausaufnahme', 'name': 'Digitale Hausaufnahme (Gemeinschaftsflächen)', 'category': 'Matterport 3D-Scan' } },
              { '@type': 'ListItem', 'position': 2, 'item': { '@type': 'Offer', '@id': 'https://immowarto.de/#offer-wohnungsaufnahme', 'name': 'Digitale Wohnungsaufnahme (einzeln buchbar)', 'category': 'Matterport 3D-Scan' } },
              { '@type': 'ListItem', 'position': 3, 'item': { '@type': 'Offer', '@id': 'https://immowarto.de/#offer-mieter-komfort', 'name': 'Mieter-Komfort-Paket (virtuelle Besichtigungen)', 'category': 'Virtuelle Besichtigungen' } },
              { '@type': 'ListItem', 'position': 4, 'item': { '@type': 'Offer', '@id': 'https://immowarto.de/#offer-vermietung-komplett', 'name': 'Vermietungs-Komplettpaket', 'category': 'Vermietungsmanagement' } }
            ]
          },
          {
            '@type': 'Service',
            '@id': 'https://immowarto.de/#services',
            'name': 'Digitale Immobilien & Matterport 3D',
            'serviceType': 'Matterport 3D-Scan, Digitale Hausaufnahme, Virtuelle Rundgänge',
            'provider': { '@id': 'https://immowarto.de/#org' },
            'areaServed': 'Deutschland',
            'hasOfferCatalog': { '@id': 'https://immowarto.de/#angebote' }
          }
        ]
      })
    }
  ]
})


</script>

<style>
.section1{
  background-color: black;
  min-height: 800px;
  box-shadow: 4px 4px 8px black;
}

.image-stack {
  position: relative;
  height: 700px;
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.image-desktop {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  border: #969262 3px solid;
  border-radius: 20px;
}

.image-tablet {
  position: absolute;
  top: 250px;
  left: 130px;
  z-index: 2;
  border: #969262 3px solid;
  border-radius: 20px;
}

.image-mobile {
  position: absolute;
  top: 300px;
  left: 400px;
  z-index: 3;
  border: #969262 3px solid;
  border-radius: 20px;
}

@media (max-width: 768px) {
  .image-desktop,
  .image-tablet,
  .image-mobile {
    position: static;
    display: block;
    margin: 20px auto;
  }

  .image-stack {
    height: auto;
    text-align: center;
  }
}
.price-card {
  background-color: #ffffff;
  border-radius: 20px;
  width: 100%;
  min-height: 550px;
  max-width: 350px;
  box-shadow: 4px 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

}
.price-card:hover {
  transform: scale(1.1);
  border: 3px solid #969262;
  box-shadow: 10px 13px 20px rgba(9, 9, 9, 0.99);
}

.price-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.price-card .price {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.price-card p {
  font-size: 1rem;
  color: #444;
}
.cardimg{
border-radius: 19px 19px 0 0 !important;
}
.innercard{
  padding: 0 10px 10px 10px;
}
@media (max-width: 768px) {
  .price-card {
    margin-bottom: 2rem;
  }
}
.hero-background {
  background-image: url('/img/bgStartseite.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.hero-background::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4); /* dunkler Overlay */
}


</style>