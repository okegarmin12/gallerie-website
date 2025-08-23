<template>
  <div class="section-leistungen" itemscope itemtype="https://schema.org/Service">

    <!-- Einleitung -->
    <div class=" contact-page section1 ">
      <div style="padding-top: 100px" class="px-4">
        <div class="desktop">
        <br><br><br><br>
        </div>
        <h1 class="fs-40  center" style="color: #e6e4e4;" itemprop="name">
          Unsere Leistungen für Ihren digitalen Erfolg
        </h1>
        <p class="fs-20 text-white center mt-5" itemprop="description">
          Als Webdesign- und SEO-Agentur aus Hagen und Dortmund bieten wir kleinen und mittelständischen <br> Unternehmen in ganz NRW digitale Lösungen mit Strategie, Design und messbarem Mehrwert.
          <br>
          Hier finden Sie unsere Leistungen im Überblick.
        </p>
      </div>
    </div>


    <!-- Webdesign -->
    <section class="leistung-block contact-page-white d-flex justify-center align-center section2" itemscope itemtype="https://schema.org/Service">
      <div>
        <!-- Hauptüberschrift -->
        <h2 class="fs-40 center a mt-10" itemprop="name">
          Webdesign & Entwicklung
        </h2>

        <!-- Einleitung -->
        <p class="fs-23  center  mt-5" itemprop="description">
          Wir entwickeln moderne, performante Websites – keine Templates, keine Baukästen, sondern individuell programmierte Lösungen,
          <br> die zu Ihrer Marke und Ihren Zielen passen.
        </p>

        <!-- h3: Zielgruppe -->
        <h3 class="fs-32 center  mt-10">
          Maßgeschneiderte Webentwicklung für Unternehmen mit Anspruch
        </h3>
        <p class="fs-23 d-flex center align-center justify-center text-center mt-3">
          Unsere Webprojekte richten sich an kleine und mittelständische Unternehmen, die mehr wollen als nur eine Online-Visitenkarte.
          <br> Wir entwickeln vollständig eigenständige Websites – strategisch geplant, <br>
          technisch durchdacht und optisch auf Ihre Zielgruppe zugeschnitten.
        </p>

        <!-- h3: Technik & SEO -->
        <h3 class="fs-32 center mt-10">
          Technische Exzellenz trifft auf smarte User Experience
        </h3>
        <p class="fs-23 d-flex center align-center justify-center text-center mt-3">
          Unsere Seiten basieren auf modernen Technologien wie Vue.js und Nuxt – dadurch sind sie besonders schnell,<br>
          schlank und suchmaschinenfreundlich. Wir achten auf saubere semantische Struktur, minimale Ladezeiten und maximale Flexibilität
          <br> ohne unnötige Plugins oder CMS-Ballast.
        </p>

        <!-- Bulletpoints -->
        <div class="d-flex justify-center mt-5">
          <ul class="mt-3">
            <li class="fs-22">Individuell programmiertes Design – kein Theme, kein Baukasten</li>
            <li class="fs-22">Optimiert für alle Geräte (responsiv & mobilfreundlich)</li>
            <li class="fs-22">Technische SEO & Core Web Vitals von Anfang an mitgedacht</li>
            <li class="fs-22">Barrierearme, DSGVO-konforme Umsetzung mit klarer Struktur</li>
            <li class="fs-22">100 % erweiterbar – keine Systemabhängigkeit, keine Einschränkungen</li>
          </ul>
        </div>

        <!-- CTA innerhalb der Section -->
        <div class="text-center mt-10">
          <p class="fs-23 center">
            Sie suchen kein Baukastensystem, sondern eine durchdachte, professionelle Website mit echter Wirkung? <br>
            Dann lassen Sie uns darüber sprechen – oder werfen Sie vorab einen Blick in unseren

              Blog, <br> in dem wir regelmäßig über moderne Webentwicklung mit Nuxt, Vue und SEO schreiben.
          </p>
          <div class="d-flex justify-center">

          </div>

        </div>
      </div>
    </section>

    <!-- SEO -->
    <section class="section3 d-flex align-center contact-page-reverse" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/Service">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col  cols="12" class="d-flex align-center" md="12">
          <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">
            <v-col md="6" cols="12" class="d-flex justify-center">
              <div>
                <h2  class="center  delay-2 fs-30">
                  Suchmaschinen - Optimierung <br> (SEO)
                </h2>
                <p class="fs-23 mt-5" itemprop="description">
                  Eine gute Website bringt wenig, wenn sie nicht gefunden wird. <br>
                   Deshalb bieten wir Ihnen umfassende SEO-Maßnahmen –
                  <br>
                  lokal, technisch und inhaltlich. So erreichen Sie genau die Kunden, <br> die wirklich nach Ihnen suchen.
                </p>
                <div class="">
                  <ul class="mt-3">
                    <li class="fs-22">SEO-Audit & Keyword-Analyse</li>
                    <li class="fs-22">OnPage-Optimierung (Texte, Struktur, Meta-Daten)</li>
                    <li class="fs-22">Technische Optimierung (Core Web Vitals, Indexierung)</li>
                    <li class="fs-22">Lokale Sichtbarkeit für Google Maps & Umgebung</li>
                  </ul>
                  </div>
              </div>
            </v-col>
            <v-col md="6" cols="12" class=" desktop  ">
              <div class="image-wrapper ">
                <NuxtImg
                    class="  image-desktop"
                    src="/img/seobild.webp"
                    alt="Webdesign Desktop"
                    width="720"
                    height="390"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack mobile hide-on-mobile">
              <div class="image-wrapper ">
                <NuxtImg
                    class="  image-desktop"
                    src="/img/seobildmobile.webp"
                    alt="Webdesign Desktop"
                    width="315"
                    height="195"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack tablet hide-on-mobile">
              <div class="image-wrapper ">
                <NuxtImg
                    class="  image-desktop"
                    src="/img/seobild.webp"
                    alt="Webdesign Desktop"
                    width="540"
                    height="292"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section>

    <section class="section3 d-flex align-center contact-page-black" itemscope aria-label="Blog-Funktion" itemtype="https://schema.org/Service">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12" class="d-flex align-center" md="12">
          <v-row style="width: 100%; height: 100%" class="ma-0 justify-center ">

            <v-col md="6" cols="12" class="image-stack desktop">
              <div class="image-wrapper ">
                <NuxtImg
                    class="  image-desktop"
                    src="/img/blogbild.webp"
                    alt="Webdesign Desktop"
                    width="720"
                    height="480"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack  tablet">
              <div class="image-wrapper ">
                <NuxtImg
                    class="  image-desktop"
                    src="/img/blogbild.webp"
                    alt="Webdesign Desktop"
                    width="540"
                    height="330"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col> <v-col md="6" cols="12" class="image-stack  mobile">
              <div class="image-wrapper ">
                <NuxtImg
                    class="image-desktop"
                    src="/img/blogmobile.webp"
                    alt="Webdesign Desktop"
                    width="330"
                    height="220"
                    loading="lazy"
                    title="Webdesign Desktop FastglobeIT"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="d-flex justify-center">
              <div>
                <h2 class=" center text-white fs-45">
                  Dynamisches Blog-System <br> mit SEO-Struktur
                </h2>
                <p class="fs-26 center mt-5 text-white" itemprop="description">
                  Mit unserem selbstentwickelten Blog-System können Sie Inhalte <br>
                  nicht nur veröffentlichen, sondern strategisch für Google aufbereiten – <br>
                  ganz ohne technisches Vorwissen. Jede Seite wird automatisch <br>
                  suchmaschinenfreundlich generiert – individuell, performant <br>
                  und kinderleicht zu bedienen.
                </p>
                <div>
                  <ul class="mt-5 text-white">
                    <li class="fs-22">Erstellung eigener Blogartikel in wenigen Schritten</li>
                    <li class="fs-22">Freie URL-Vergabe, Meta-Beschreibung und Keywords</li>
                    <li class="fs-22">Strukturierte Felder für Titel, Zwischenüberschriften und Inhalte</li>
                    <li class="fs-22">Automatische Seiten-Generierung mit semantischem HTML</li>
                    <li class="fs-22">Autor:in und Veröffentlichungsdatum frei wählbar</li>
                    <li class="fs-22">Interne und externe Verlinkungen möglich</li>
                    <li class="fs-22">Intuitive Bedienoberfläche – direkt im CMS integriert</li>
                  </ul>
                </div>
              </div>
            </v-col>

          </v-row>
        </v-col>
      </v-row>
    </section>

    <!-- Pflege -->
    <section class="leistung-block section4 d-flex justify-center align-center contact-page-black" itemscope itemtype="https://schema.org/Service">
      <div>
        <h2 class="fs-33 center text-white mt-10" itemprop="name">
          Wartung, Pflege & Weiterentwicklung
        </h2>
        <p class="fs-23 text-white center  mt-5" itemprop="description">
          Wir lassen Sie nach dem Launch nicht allein. Unsere monatlichen Pflegepakete halten Ihre Website sicher, aktuell
          <br>
          und leistungsfähig – inklusive technischer Überwachung, Updates und Wunschänderungen.
        </p>
        <div class="d-flex text-white justify-center align-center">
          <ul class="mt-3">
            <li class="fs-22">Monatliche Sicherheitsupdates & Backups</li>
            <li class="fs-22">Kleinere Layout-Anpassungen & Textergänzungen</li>
            <li class="fs-22">Performance-Monitoring & Ladezeitenoptimierung</li>
            <li class="fs-22">Monatlicher Report & SEO-Feinjustierung</li>
          </ul>
      </div>
      </div>
    </section>

    <!-- Lokal -->
    <section class="leistung-block section5 contact-page d-flex justify-center align-center" itemscope itemtype="https://schema.org/Service">
      <div>
        <h2 class="fs-33 center  mt-10" style="color: #dddddd" itemprop="name">
          Webdesign & SEO in Hagen, Dortmund & NRW
        </h2>
        <p style="color: #dddddd" class="fs-23 center mt-5" itemprop="description">
          Wir kennen den regionalen Markt. Ob Sie als Handwerksbetrieb in Dortmund, Dienstleister in Hagen oder KMU in ganz NRW
          <br>
          unterwegs sind – wir entwickeln Lösungen, die Ihre Zielgruppe wirklich ansprechen. Mit lokalem SEO, passenden Texten
          <br>
          und Design, das Vertrauen schafft.
        </p>
      </div>
    </section>

    <!-- CTA -->
    <div class="text-center pb-5  mt-10">
      <h3 class="fs-32 center">
        Lassen Sie uns gemeinsam starten!
      </h3>
      <p class="fs-24 center mt-3">
        Vereinbaren Sie jetzt eine kostenlose Erstberatung – telefonisch, digital oder vor Ort in Hagen oder Dortmund.
      </p>
      <div class="d-flex justify-center ">
        <NuxtLink class="btn mt-4 " to="/kontakt" title="Jetzt beraten lassen">
          Jetzt kostenlose Beraten
        </NuxtLink>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
useHead({
  title: 'Leistungen – Webdesign & SEO in NRW | FastglobeIT',
  htmlAttrs: { lang: 'de' },
  meta: [
    {
      name: 'description',
      content: 'Webdesign, Entwicklung, SEO, dynamisches Blog-System sowie Wartung & Pflege Leistungen für KMU, Dortmund und ganz NRW. Strategisch, performant, messbar.'
    },
    { name: 'keywords', content: 'Leistungen, Webdesign NRW, SEO Agentur, Nuxt, Vue, Website Entwicklung, Technische SEO, Wartung, Pflege, Hagen, Dortmund' },
    { name: 'author', content: 'FastglobeIT Franke/Graf GbR' },
    { name: 'publisher', content: 'FastglobeIT Franke/Graf GbR' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },

    // Open Graph
    { property: 'og:title', content: 'Leistungen – Webdesign & SEO in NRW | FastglobeIT' },
    { property: 'og:description', content: 'Webdesign & SEO für KMU in Hagen, Dortmund & NRW: Strategie, Performance und messbare Ergebnisse.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://fastglobeit.de/leistungen' },
    { property: 'og:image', content: 'https://fastglobeit.de/img/Logo.webp' },
    { property: 'og:site_name', content: 'FastglobeIT' },
    { property: 'og:locale', content: 'de_DE' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Leistungen – Webdesign & SEO in NRW | FastglobeIT' },
    { name: 'twitter:description', content: 'Strategisches Webdesign, SEO, Blog-System sowie Wartung & Pflege für Unternehmen in NRW.' },
    { name: 'twitter:image', content: 'https://fastglobeit.de/img/og-image.webp' }
    // Optional: { name: 'twitter:site', content: '@DeinHandle' }
  ],
  link: [
    { rel: 'canonical', href: 'https://fastglobeit.de/leistungen' },
    { rel: 'alternate', hreflang: 'de-DE', href: 'https://fastglobeit.de/leistungen' },

    // Preload eines großen, sichtbaren Bilds dieser Seite (falls LCP)
    // Passe den Pfad an das tatsächliche Hero-/Key-Bild dieser Seite an:
    { rel: 'preload', as: 'image', href: '/img/mpudesktop.webp' }
    // Optional, falls lokal gehostete Webfonts:
    // { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/Inter-Variable.woff2', crossorigin: '' }
    // Optional preconnects zu externen CDNs:
    // { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    // { rel: 'preconnect', href: 'https://fonts.googleapis.com' }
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
            name: 'FastglobeIT Franke/Graf GbR',
            url: 'https://fastglobeit.de/',
            logo: 'https://fastglobeit.de/img/og-image.webp',
            image: 'https://fastglobeit.de/img/og-image.webp',
            email: 'fastglobeit@gmail.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Roggenkamp 8',
              postalCode: '58093',
              addressLocality: 'Hagen',
              addressCountry: 'DE'
            },
            areaServed: [
              { '@type': 'AdministrativeArea', name: 'Nordrhein-Westfalen' },
              { '@type': 'Country', name: 'Deutschland' }
            ]
          },
          {
            '@type': 'WebSite',
            '@id': 'https://fastglobeit.de/#website',
            url: 'https://fastglobeit.de/',
            name: 'FastglobeIT',
            publisher: { '@id': 'https://fastglobeit.de/#org' },
            inLanguage: 'de',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://fastglobeit.de/suche?q={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://fastglobeit.de/leistungen#webpage',
            url: 'https://fastglobeit.de/leistungen',
            name: 'Leistungen – Webdesign & SEO in NRW | FastglobeIT',
            isPartOf: { '@id': 'https://fastglobeit.de/#website' },
            inLanguage: 'de',
            about: { '@id': 'https://fastglobeit.de/#org' },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              contentUrl: 'https://fastglobeit.de/img/Logo.webp'
            },
            publisher: { '@id': 'https://fastglobeit.de/#org' }
          },

          // Services dieser Seite
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/leistungen#service-webdesign',
            name: 'Webdesign & Entwicklung',
            serviceType: 'Webdesign, Webentwicklung',
            description:
                'Individuell programmierte, performante Websites ohne Baukasten – responsiv, barrierearm, DSGVO-konform und SEO-fundiert.',
            provider: { '@id': 'https://fastglobeit.de/#org' },
            areaServed: 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/leistungen#service-seo',
            name: 'Suchmaschinenoptimierung (SEO)',
            serviceType: 'SEO',
            description:
                'SEO-Audits, Keyword-Analysen, OnPage-Optimierung, technische SEO (Core Web Vitals, Indexierung) und lokale Sichtbarkeit.',
            provider: { '@id': 'https://fastglobeit.de/#org' },
            areaServed: 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/leistungen#service-blogsystem',
            name: 'Dynamisches Blog-System mit SEO-Struktur',
            serviceType: 'Content Management / Blog',
            description:
                'Eigenes Blog-System mit strukturierter Eingabe, sprechenden URLs, Meta-Daten und semantischer HTML-Generierung.',
            provider: { '@id': 'https://fastglobeit.de/#org' },
            areaServed: 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/leistungen#service-wartung',
            name: 'Wartung, Pflege & Weiterentwicklung',
            serviceType: 'Wartung & Pflege',
            description:
                'Monatliche Sicherheitsupdates, Backups, kleinere Anpassungen, Performance-Monitoring und SEO-Feinjustierung.',
            provider: { '@id': 'https://fastglobeit.de/#org' },
            areaServed: 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://fastglobeit.de/leistungen#service-lokal',
            name: 'Webdesign & SEO in Hagen, Dortmund & NRW',
            serviceType: 'Lokales Webdesign & SEO',
            description:
                'Regionale Lösungen mit lokalem SEO, passenden Texten und zielgruppenorientiertem Design für Unternehmen in NRW.',
            provider: { '@id': 'https://fastglobeit.de/#org' },
            areaServed: [
              'Hagen',
              'Dortmund',
              'Nordrhein-Westfalen',
              'Deutschland'
            ]
          },

          // Breadcrumbs
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://fastglobeit.de/leistungen#breadcrumbs',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                item: { '@id': 'https://fastglobeit.de/', name: 'Startseite' }
              },
              {
                '@type': 'ListItem',
                position: 2,
                item: {
                  '@id': 'https://fastglobeit.de/leistungen',
                  name: 'Leistungen'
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


<style scoped>
.desktop {
  display: none !important;
}

@media (min-width: 1264px) {
  .desktop {
    display: initial !important;
  }
}

</style>