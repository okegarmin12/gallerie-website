<template>
<div style="overflow-x: hidden">
  <section class="section1" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/LocalBusiness">
    <v-row style="width: 100%; height: 800px" class="ma-0">
      <v-col  cols="12" class="d-flex justify-center align-center" md="7">
        <header class="hero-text ">
          <h1 class="fade-in delay-1" itemprop="name">Die Zukunft der <br> Immobilienverwaltung <br> beginnt digital.</h1>

          <h2 class="fade-in delay-2">
            Digitale 3D-Rundgänge für effiziente Immobilienverwaltung
          </h2>
          <p class="fade-in pt-5 delay-3" itemprop="description">
            Wir erfassen Immobilien mit modernen 3D-Scans und schaffen digitale Rundgänge, <br>
            die Besichtigungen vereinfachen und Verwaltungsaufwand spürbar reduzieren.
          </p>

          <p class="fade-in pt-5 delay-4">
            So gewinnen Teams Zeit, entlasten den Alltag und präsentieren Objekte <br>
            professionell und zukunftsorientiert für Eigentümer, Mieter und Verwalter.
          </p>
        </header>
      </v-col>

      <v-col cols="12" md="5" class="d-none d-sm-flex hide-on-mobile align-center ">
        <NuxtImg
            ref="fadeImage"
            class="fade-in delay-2"
            itemprop="image"
            src="/img/Globus.webp"
            alt="FastglobeIT – Webdesign-Agentur für Unternehmen"
            width="600"
            height="600"
            loading="lazy"
            title="FastglobeIT – Webdesign & SEO für Unternehmen in NRW"
        />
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
            <NuxtLink class="btn fade-scroll d-none d-sm-inline-block" to="/projekte" title="Unsere Leistungen">
              Unsere Projekte
            </NuxtLink>
            </div>
          </v-col>
          <v-col md="6" cols="12" class="image-stack">
            <div class="image-wrapper hide-on-mobile">
              <NuxtImg
                  class="fade-scroll delay-1 image-desktop"
                  src="/img/mpudesktop.webp"
                  alt="Webdesign Desktop"
                  width="720"
                  height="390"
                  loading="lazy"
                  title="Webdesign Desktop FastglobeIT"
              />
              <NuxtImg
                  class="fade-scroll delay-2 image-tablet"
                  src="/img/mputablet.webp"
                  alt="Responsive Webdesign Tablet-Ansicht – FastglobeIT Agentur Hagen Dortmund NRW"
                  width="314"
                  height="420"
                  loading="lazy"
                  title="Webdesign Tablet FastglobeIT"
              />
              <NuxtImg
                  class="fade-scroll delay-3 image-mobile"
                  src="/img/mpuhandy.webp"
                  alt="Webdesign Mobile"
                  width="195"
                  height="335"
                  loading="lazy"
                  title="Webdesign Mobile FastglobeIT"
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
          <h2 class=" fs-50">Unsere Pakete für digitale Immobilienaufnahmen</h2>
          <p class=" fs-24 center mt-5">
            Ob Grundausstattung oder Rundumservice wählen Sie das Paket, das zu Ihrem Objekt passt. <br>
            Alle Angebote sind transparent kalkuliert und lassen sich flexibel kombinieren.
          </p>
        </div>
      </v-col>

      <v-row class="ma-0 pt-5 d-flex justify-center">
        <!-- Paket 1 – Starter -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-1" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-1 cardimg"
                  src="/img/card1.webp"
                  alt="Starter Webdesign – FastglobeIT"
                  width="350"
                  height="250"
                  loading="lazy"
                  title="Starter Webdesign – Für Einzelunternehmen"
              />
              <div class="innercard">
                <h3 itemprop="name">Starter</h3>
                <p class="price" itemprop="price">500 €</p>
                <p itemprop="description">
                  Für Einzelunternehmen oder lokale Dienstleister mit schlankem Onepager.
                </p>
                <ul>
                  <li>1 Seite im individuellen Design</li>
                  <li>Responsive & mobiloptimiert</li>
                  <li>Basis-SEO & Kontaktformular</li>
                  <li>DSGVO (Impressum, Datenschutz)</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Paket 2 – Business -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-2" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-2 cardimg"
                  src="/img/card2.webp"
                  alt="Business Webdesign – FastglobeIT"
                  width="350"
                  height="250"
                  loading="lazy"
                  title="Business Webdesign – Für KMUs"
              />
              <div class="innercard">
                <h3 itemprop="name">Business</h3>
                <p class="price" itemprop="price">1.200 €</p>
                <p itemprop="description">
                  Ideal für kleine Unternehmen mit Blogfunktion und erweiterter SEO.
                </p>
                <ul>
                  <li>Bis zu 5 Inhaltsseiten</li>
                  <li>Blogfunktion & CMS</li>
                  <li>Erweiterte OnPage-SEO</li>
                  <li>Analytics & Cookie-Banner</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Paket 3 – Premium -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-3" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-3 cardimg"
                  src="/img/card3.webp"
                  alt="Premium Webdesign – FastglobeIT"
                  width="350"
                  height="250"
                  loading="lazy"
                  title="Premium Webdesign – Für Unternehmen mit Anspruch"
              />
              <div class="innercard">
                <h3 itemprop="name">Premium</h3>
                <p class="price" itemprop="price">2.000 €</p>
                <p itemprop="description">
                  Für Unternehmen mit Fokus auf Sichtbarkeit, SEO & skalierbare Inhalte.
                </p>
                <ul>
                  <li>Bis zu 10 Seiten + Blog</li>
                  <li>Animationen & Effekte</li>
                  <li>Technische SEO (Sitemap, Schema)</li>
                  <li>Performance & Core Web Vitals</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Paket 4 – SEO & Pflege -->
        <v-col md="3" cols="12" class="d-flex mt-4 justify-center fade-scroll">
          <div style="min-height: 600px">
            <div class="price-card delay-4" itemscope itemtype="https://schema.org/Offer">
              <NuxtImg
                  ref="fadeImage"
                  class="fade-in delay-4 cardimg"
                  src="/img/card4.webp"
                  alt="SEO & Pflege – FastglobeIT"
                  width="350"
                  height="250"
                  loading="lazy"
                  title="SEO & laufende Pflege"
              />
              <div class="innercard">
                <h3 itemprop="name">SEO & Pflege</h3>
                <p class="price ml-4" itemprop="price">ab 150 €/Monat</p>
                <p itemprop="description">
                  Monatliche SEO-Optimierung & kleine Anpassungen für Bestandskunden.
                </p>
                <ul>
                  <li>SEO-Monitoring & Anpassungen</li>
                  <li>Kleine Designupdates</li>
                  <li>Performance-Optimierung</li>
                  <li>Monatsreport & Beratung</li>
                </ul>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>


    </v-row>
  </section>



  <section class="section5 d-flex align-center contact-page-black" itemscope aria-label="SEO-Bereich" itemtype="https://schema.org/Service">
    <v-row style="width: 100%;" class="ma-0 align-center">
      <v-col cols="12" class="d-flex align-center" md="12">
        <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">

          <v-col md="8" cols="12">
            <h2 style="color: white" class="center fade-scroll delay-2 fs-50">
              Warum SEO für Unternehmen so wichtig ist
            </h2>

          </v-col>

          <v-col md="8" cols="12">
            <p style="color: white" class="center fade-scroll fs-24 delay-3 mt-5">
              Als Webagentur aus der Region Hagen und Dortmund unterstützen wir kleine und mittelständische Unternehmen (KMU) in ganz Deutschland dabei, online sichtbar zu werden. Denn eine Website allein genügt nicht, sie muss bei Google gefunden werden.
              <br> <br> Unsere erfahrenen Webdesigner und SEO-Experten sorgen dafür, dass Ihre Seite technisch sauber, inhaltlich relevant und lokal auffindbar ist. Wir analysieren Suchbegriffe, optimieren Texte und verbessern die Ladegeschwindigkeit Ihrer Website. So machen wir Sie nicht nur bei Google sichtbar, sondern helfen Ihnen dabei, neue Kunden zu gewinnen, nachhaltig, messbar und individuell.
            </p>

            <p style="color: white" class="center fade-scroll fs-20 delay-4 mt-3">
              Gerne beraten wir Sie kostenlos und unverbindlich. Direkt vor Ort in Hagen oder Dortmund oder digital deutschlandweit. Wir zeigen Ihnen konkrete SEO-Potenziale für Ihre Website.
            </p>
          </v-col>

          <v-col md="8" cols="12" class="d-flex fade-scroll delay-4 justify-center">
            <NuxtLink class="btn d-none d-sm-inline-block" to="/kontakt" title="Beratung durch kontakt">
            Lass dich beraten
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
  title: 'Webdesign & SEO aus NRW – FastglobeIT',
  htmlAttrs: { lang: 'de' },
  meta: [
    { name: 'description', content: 'Ihre Webdesign-Agentur aus Hagen & Dortmund – moderne Websites, SEO & digitales Wachstum für KMU in Deutschland. Jetzt kostenlose Erstberatung sichern!' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'keywords', content: 'Webdesign NRW, SEO Agentur Hagen, SEO Dortmund, Website erstellen lassen, Webagentur KMU, Core Web Vitals, Responsive Webdesign, Technische SEO' },
    { name: 'author', content: 'FastglobeIT Franke/Graf GbR' },
    { name: 'publisher', content: 'FastglobeIT Franke/Graf GbR' },
    // Open Graph
    { property: 'og:title', content: 'Webdesign & SEO aus NRW – FastglobeIT' },
    { property: 'og:description', content: 'Ihre Agentur für Webentwicklung, SEO & digitale Strategien aus Hagen – mit High-End-Design & 100 % Strategie.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fastglobeit.de/' },
    { property: 'og:image', content: 'https://fastglobeit.de/img/Logo.webp' },
    { property: 'og:locale', content: 'de_DE' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'FastglobeIT – Webdesign & SEO aus NRW' },
    { name: 'twitter:description', content: 'Strategisches Webdesign & SEO für Unternehmen aus NRW. Jetzt starten mit FastglobeIT.' },
    { name: 'twitter:image', content: 'https://fastglobeit.de/img/Logoe.webp' }
  ],
  link: [
    { rel: 'canonical', href: 'https://fastglobeit.de/' },
    { rel: 'alternate', hreflang: 'de-DE', href: 'https://fastglobeit.de/' },
    { rel: 'preload', as: 'image', href: '/img/Globus.webp', imagesrcset: '/img/Globus.webp 600w', imagesizes: '(min-width:1024px) 600px, 70vw', fetchpriority: 'high' as any },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LocalBusiness',
            '@id': 'https://fastglobeit.de/#org',
            'name': 'FastglobeIT Franke/Graf GbR',
            'url': 'https://fastglobeit.de/',
            'logo': 'https://fastglobeit.de/img/Logo.webp',
            'image': 'https://fastglobeit.de/img/Logo.webp',
            'telephone': '+491786565122',
            'email': 'fastglobeit@gmail.com',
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
            'sameAs': [
            ]
          },
          {
            '@type': 'WebSite',
            '@id': 'https://fastglobeit.de/#website',
            'url': 'https://fastglobeit.de/',
            'name': 'FastglobeIT',
            'publisher': { '@id': 'https://fastglobeit.de/#org' },
            'inLanguage': 'de',
            'potentialAction': {
              '@type': 'SearchAction',
              'target': 'https://fastglobeit.de/suche?q={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://fastglobeit.de/#webpage',
            'url': 'https://fastglobeit.de/',
            'name': 'Webdesign & SEO aus NRW – FastglobeIT',
            'isPartOf': { '@id': 'https://fastglobeit.de/#website' },
            'inLanguage': 'de',
            'about': { '@id': 'https://fastglobeit.de/#org' },
            'primaryImageOfPage': {
              '@type': 'ImageObject',
              'contentUrl': 'https://fastglobeit.de/img/Logo.webp'
            }
          },
          {
            '@type': 'OfferCatalog',
            '@id': 'https://fastglobeit.de/#angebote',
            'name': 'Pakete',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'item': {
                  '@type': 'Offer',
                  '@id': 'https://fastglobeit.de/#offer-starter',
                  'name': 'Starter',
                  'priceCurrency': 'EUR',
                  'price': '500',
                  'availability': 'https://schema.org/InStock',
                  'category': 'Webdesign',
                  'seller': { '@id': 'https://fastglobeit.de/#org' }
                }
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'item': {
                  '@type': 'Offer',
                  '@id': 'https://fastglobeit.de/#offer-business',
                  'name': 'Business',
                  'priceCurrency': 'EUR',
                  'price': '1200',
                  'availability': 'https://schema.org/InStock',
                  'category': 'Webdesign',
                  'seller': { '@id': 'https://fastglobeit.de/#org' }
                }
              },
              {
                '@type': 'ListItem',
                'position': 3,
                'item': {
                  '@type': 'Offer',
                  '@id': 'https://fastglobeit.de/#offer-premium',
                  'name': 'Premium',
                  'priceCurrency': 'EUR',
                  'price': '2000',
                  'availability': 'https://schema.org/InStock',
                  'category': 'Webdesign',
                  'seller': { '@id': 'https://fastglobeit.de/#org' }
                }
              },
              {
                '@type': 'ListItem',
                'position': 4,
                'item': {
                  '@type': 'Offer',
                  '@id': 'https://fastglobeit.de/#offer-seo-pflege',
                  'name': 'SEO & Pflege',
                  'availability': 'https://schema.org/InStock',
                  'category': 'SEO',
                  'priceSpecification': {
                    '@type': 'UnitPriceSpecification',
                    'priceCurrency': 'EUR',
                    'price': 150,
                    'unitCode': 'MON'
                  },
                  'seller': { '@id': 'https://fastglobeit.de/#org' }
                }
              }
            ]
          },
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/#services',
            'name': 'Webdesign & SEO',
            'serviceType': 'Webdesign, SEO',
            'provider': { '@id': 'https://fastglobeit.de/#org' },
            'areaServed': 'Deutschland',
            'hasOfferCatalog': { '@id': 'https://fastglobeit.de/#angebote' }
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


</style>