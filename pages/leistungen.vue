<template>
  <div class="" itemscope itemtype="https://schema.org/Service">

    <section class="section1 hero-background" itemscope aria-label="Hero-Startbereich" itemtype="https://schema.org/LocalBusiness">
      <v-row style="width: 100%; height: 900px" class="ma-0">
        <v-col cols="6" class="d-flex justify-center align-center">
          <header class="hero-text">
            <h1 class="fade-in delay-1" itemprop="name">
              Leistungen <br> Digitale Immobilienaufnahmen <br> mit Matterport
            </h1>


            <p class="fade-in pt-5 delay-3">
              Wir erfassen Gebäude mit präzisen 3D-Scans und erstellen interaktive, virtuelle Rundgänge. <br>
              So reduzieren Sie Vor-Ort-Termine, dokumentieren Zustände nachvollziehbar <br>
              und vereinfachen Abstimmungen zwischen Verwaltung, Eigentümern, Mietern und Dinstleistern.
            </p>
          </header>
        </v-col>
        <v-col cols="6">

        </v-col>
      </v-row>
    </section>
    <!-- Leistung 1: Digitale Hausaufnahme -->
    <section class=" d-flex justify-center align-center section2 contact-page" itemscope itemtype="https://schema.org/Service">
      <div>
        <h2 class="fs-40 center mt-10" itemprop="name">
          Digitale Hausaufnahme
        </h2>

        <p class="fs-23 center mt-5" itemprop="description">
          Vollständige 3D-Erfassung der relevanten Gemeinschaftsbereiche als belastbare Grundlage <br>
          für Verwaltung und Serviceeinsätze. Inklusive digitaler Beschriftung zentraler Punkte.
        </p>

        <h3 class="fs-32 center mt-10">Umfang & Nutzen</h3>
        <p class="fs-23 d-flex center align-center justify-center text-center mt-3">
          Erfasst werden u. a. Eingangsbereich, Treppenhaus, Keller, Technik-/Heizungsraum. <br>
          Beschriftung wichtiger Elemente wie Haupt- und Stromzähler, APL, Heizungsanlage. <br>
          Ergebnis: Weniger Begehungen, klare Zustandsdokumentation, transparente Kommunikation. <br>
        </p>

        <h3 class="fs-32 center mt-10">Liefergegenstände</h3>
        <p class="fs-23 d-flex center align-center justify-center text-center mt-3">
          Teilen-Link zum 3D-Rundgang, Markierungen/Labels, Export von Schnappschüssen (bei Bedarf), <br>
          optional Grundriss-Ableitungen und einfache Rechtevergabe für interne/externe Teams.
        </p>

        <div class="d-flex justify-center mt-5">
          <ul class="mt-3">
            <li class="fs-22">Matterport-3D-Aufnahme der Gemeinschaftsflächen</li>
            <li class="fs-22">Digitale Beschriftungen/POIs (Zähler, Anlagen, Zugänge)</li>
            <li class="fs-22">Teilen-Link & Zugriff für Dienstleister</li>
            <li class="fs-22">Nachvollziehbare Zustandsdokumentation</li>
            <li class="fs-22">Optionale Grundriss-/Snapshot-Exporte</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Leistung 2: Digitale Wohnungsaufnahme -->
    <section class="section3 d-flex align-center contact-page-reverse" itemscope itemtype="https://schema.org/Service">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12" class="d-flex align-center" md="12">
          <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">
            <v-col md="6" cols="12" class="d-flex justify-center">
              <div>
                <h2 class="center fs-30">
                  Digitale Wohnungsaufnahme
                </h2>
                <p class="fs-23 mt-5" itemprop="description">
                  Realistische 3D-Rundgänge einzelner Einheiten <br>
                  ideal für Vermietung, Übergaben, Abnahmen und <br>
                  Abstimmungen mit Eigentümern oder Handwerkern <br>
                  ohne Vor-Ort-Termin.
                </p>
                <div>
                  <ul class="mt-3">
                    <li class="fs-22">Exakte Darstellung von Zustand & Ausstattung</li>
                    <li class="fs-22">Vorbereitung virtueller Besichtigungen</li>
                    <li class="fs-22">Gezielte Klärung von Fragen vor Ort-Einsätzen</li>
                    <li class="fs-22">Teilen-Link & optional passwortgeschützt</li>
                  </ul>
                </div>
              </div>
            </v-col>

            <!-- Bilder (Pfade beibehalten, Alt/Title angepasst) -->
            <v-col md="6" cols="12" class="desktop">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/wohnungsaufnahme.png"
                    alt="Digitale Wohnungsaufnahme – Matterport 3D Rundgang (Desktop)"
                    width="720"
                    height="390"
                    loading="lazy"
                    title="Wohnungsaufnahme – Matterport 3D"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack mobile hide-on-mobile">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/seobildmobile.webp"
                    alt="Digitale Wohnungsaufnahme – Matterport 3D Rundgang (Mobile)"
                    width="315"
                    height="195"
                    loading="lazy"
                    title="Wohnungsaufnahme – Matterport 3D"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack tablet hide-on-mobile">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/seobild.webp"
                    alt="Digitale Wohnungsaufnahme – Matterport 3D Rundgang (Tablet)"
                    width="540"
                    height="292"
                    loading="lazy"
                    title="Wohnungsaufnahme – Matterport 3D"
                />
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section>

    <!-- Zusatzpakete -->
    <section class="section3 d-flex align-center contact-page-black" itemscope itemtype="https://schema.org/Service">
      <v-row style="width: 100%;" class="ma-0 align-center">
        <v-col cols="12" class="d-flex align-center" md="12">
          <v-row style="width: 100%; height: 100%" class="ma-0 justify-center">

            <!-- Bilderseite (Pfade beibehalten) -->
            <v-col md="6" cols="12" class="image-stack desktop">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/zusatzpaket.png"
                    alt="Zubuchbare Zusatzpakete – Virtuelle Prozesse rund um Vermietung"
                    width="720"
                    height="480"
                    loading="lazy"
                    title="Zusatzpakete – Virtuelle Prozesse"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack tablet">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/blogbild.webp"
                    alt="Zubuchbare Zusatzpakete – Virtuelle Prozesse (Tablet)"
                    width="540"
                    height="330"
                    loading="lazy"
                    title="Zusatzpakete – Virtuelle Prozesse"
                />
              </div>
            </v-col>
            <v-col md="6" cols="12" class="image-stack mobile">
              <div class="image-wrapper">
                <NuxtImg
                    class="image-desktop"
                    src="/img/blogmobile.webp"
                    alt="Zubuchbare Zusatzpakete – Virtuelle Prozesse (Mobile)"
                    width="330"
                    height="220"
                    loading="lazy"
                    title="Zusatzpakete – Virtuelle Prozesse"
                />
              </div>
            </v-col>

            <!-- Textseite -->
            <v-col md="6" cols="12" class="d-flex justify-center">
              <div >
                <h2 style="color: #000;" class="center text-white fs-45">
                  Zubuchbare Zusatzpakete
                </h2>
                <p style="color: #000;" class="fs-26 center mt-5 text-white" itemprop="description">
                  Ergänzende Services, die Ihre Prozesse abrunden und den Aufwand im Tagesgeschäft weiter reduzieren.
                </p>
                <div>
                  <ul style="color: #000;" class="mt-5 text-white">
                    <li class="fs-22"><strong>Mieter-Komfort-Paket:</strong> Virtuelle Besichtigungen für Interessenten,<br>
                      strukturierte Abfrage relevanter Angaben (Checkliste), effiziente Vorauswahl.</li>
                    <br>
                    <li class="fs-22"><strong>Vermietungs-Komplettpaket:</strong> Organisation & Durchführung der virtuellen<br>
                      Besichtigungen, Vorbereitung der Übergabe inkl. Zustandsdokumentation.</li>
                    <br>
                    <li class="fs-22"><strong>Daten-/Zugriffsmanagement:</strong> Rechtevergabe, Passwortschutz, geteilte Links
                      <br> für Dienstleister & Eigentümer.</li>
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
          Aktualisierung, Pflege & Rescans
        </h2>
        <p class="fs-23 text-white center mt-5" itemprop="description">
          Ob Modernisierung, Umbau oder Mieterwechsel: Wir aktualisieren Ihre digitalen Rundgänge, <br>
          erweitern Beschriftungen und halten Links/Lizenzen aktuell für eine verlässliche, langfristige Dokumentation.
        </p>
        <div class="d-flex text-white justify-center align-center">
          <ul class="mt-3">
            <li class="fs-22">Rescans & Ergänzungen (z. B. neue POIs)</li>
            <li class="fs-22">Export/Archiv-Snapshots auf Wunsch</li>
            <li class="fs-22">Zugriffs-/Rechtemanagement & Support</li>
            <li class="fs-22">Optionale jährliche Aktualisierungszyklen</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Region -->
    <section class="leistung-block section5 contact-page hero1-background d-flex justify-center align-center" itemscope itemtype="https://schema.org/Service">
      <div>
        <h2 class="fs-33 center mt-10" style="color:#ffffff" itemprop="name">
          Einsatzgebiet: Saarland und Reihnland-Pfalz
        </h2>
        <p style="color:#dddddd" class="fs-23 center mt-5" itemprop="description">
          Auf Anfrage im gesamten Saarland und in Rheinland-Pfalz. <br>
          Wir planen pragmatisch, arbeiten terminfest und liefern Ergebnisse, die im Alltag sofort nutzbar sind.
        </p>
      </div>
    </section>

    <!-- CTA -->
    <div class="text-center pb-5 mt-10">
      <h3 class="fs-32 center">Lassen Sie uns gemeinsam starten!</h3>
      <p class="fs-24 center mt-3">
        Vereinbaren Sie jetzt eine kostenlose Erstberatung – telefonisch, digital oder vor Ort.
      </p>
      <div class="d-flex justify-center">
        <NuxtLink class="btn mt-4" to="/kontakt" title="Jetzt beraten lassen">
          Kostenlos beraten lassen
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Leistungen – Matterport 3D & virtuelle Rundgänge | immowarto',
  htmlAttrs: { lang: 'de' },
  meta: [
    {
      name: 'description',
      content: 'Digitale Hausaufnahme, Wohnungsaufnahme, Zusatzpakete (virtuelle Besichtigungen) sowie Pflege & Rescans. Matterport-3D für effiziente, transparente Immobilienprozesse.'
    },
    { name: 'keywords', content: 'Matterport 3D Scan, Digitale Hausaufnahme, Digitale Wohnungsaufnahme, Virtuelle Rundgänge, Vermietung digital, Saarland, Hagen, Dortmund' },
    { name: 'author', content: 'immowarto' },
    { name: 'publisher', content: 'immowarto' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },

    // Open Graph
    { property: 'og:title', content: 'Leistungen – Matterport 3D & virtuelle Rundgänge | immowarto' },
    { property: 'og:description', content: 'Digitale Immobilienaufnahmen mit Matterport: Hausaufnahme, Wohnungsaufnahme, Zusatzpakete, Pflege & Rescans.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://immowarto.de/leistungen' },
    { property: 'og:image', content: 'https://immowarto.de/img/logo-immowarto.webp' },
    { property: 'og:site_name', content: 'immowarto' },
    { property: 'og:locale', content: 'de_DE' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Leistungen – Matterport 3D & virtuelle Rundgänge | immowarto' },
    { name: 'twitter:description', content: 'Digitale Haus- & Wohnungsaufnahmen, Zusatzpakete und Pflege/Rescans – effizient & transparent.' },
    { name: 'twitter:image', content: 'https://immowarto.de/img/logo-immowarto.webp' }
  ],
  link: [
    { rel: 'canonical', href: 'https://immowarto.de/leistungen' },
    { rel: 'alternate', hreflang: 'de-DE', href: 'https://immowarto.de/leistungen' },
    { rel: 'preload', as: 'image', href: '/img/mpudesktop.webp' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LocalBusiness',
            '@id': 'https://immowarto.de/#org',
            'name': 'immowarto',
            'url': 'https://immowarto.de/',
            'logo': 'https://immowarto.de/img/logo-immowarto.webp',
            'image': 'https://immowarto.de/img/logo-immowarto.webp',
            'email': 'info@immowarte.de',
            'telephone': '+491629741116',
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
            '@id': 'https://immowarto.de/leistungen#webpage',
            'url': 'https://immowarto.de/leistungen',
            'name': 'Leistungen – Matterport 3D & virtuelle Rundgänge | immowarto',
            'isPartOf': { '@id': 'https://immowarto.de/#website' },
            'inLanguage': 'de',
            'about': { '@id': 'https://immowarto.de/#org' },
            'primaryImageOfPage': {
              '@type': 'ImageObject',
              'contentUrl': 'https://immowarto.de/img/logo-immowarto.webp'
            },
            'publisher': { '@id': 'https://immowarto.de/#org' }
          },

          /* Services auf dieser Seite */
          {
            '@type': 'Service',
            '@id': 'https://immowarto.de/leistungen#service-hausaufnahme',
            'name': 'Digitale Hausaufnahme (Gemeinschaftsflächen)',
            'serviceType': 'Matterport 3D-Scan',
            'description': '3D-Erfassung von Eingangsbereich, Treppenhaus, Keller, Technik/Heizung inkl. Labels/POIs.',
            'provider': { '@id': 'https://immowarto.de/#org' },
            'areaServed': 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://immowarto.de/leistungen#service-wohnungsaufnahme',
            'name': 'Digitale Wohnungsaufnahme (einzeln buchbar)',
            'serviceType': 'Matterport 3D-Scan',
            'description': '3D-Rundgänge einzelner Einheiten – Vermietung, Übergaben, Abnahmen, Abstimmungen.',
            'provider': { '@id': 'https://immowarto.de/#org' },
            'areaServed': 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://immowarto.de/leistungen#service-zusatzpakete',
            'name': 'Zusatzpakete (Virtuelle Besichtigungen, Vermietung)',
            'serviceType': 'Virtuelle Prozesse',
            'description': 'Mieter-Komfort-Paket und Vermietungs-Komplettpaket inkl. Organisation, Checklisten & Doku.',
            'provider': { '@id': 'https://immowarto.de/#org' },
            'areaServed': 'Deutschland'
          },
          {
            '@type': 'Service',
            '@id': 'https://immowarto.de/leistungen#service-pflege',
            'name': 'Aktualisierung, Pflege & Rescans',
            'serviceType': 'Service & Support',
            'description': 'Rescans, Label-Erweiterungen, Exporte sowie Zugriffs-/Rechtemanagement.',
            'provider': { '@id': 'https://immowarto.de/#org' },
            'areaServed': 'Deutschland'
          },

          /* Breadcrumbs */
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://immowarto.de/leistungen#breadcrumbs',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'item': { '@id': 'https://immowarto.de/', 'name': 'Startseite' } },
              { '@type': 'ListItem', 'position': 2, 'item': { '@id': 'https://immowarto.de/leistungen', 'name': 'Leistungen' } }
            ]
          }
        ]
      })
    }
  ]
})
</script>

<style scoped>
.desktop { display: none !important; }
@media (min-width:1264px){ .desktop { display: initial !important; } }

.center { text-align:center; }

.image-wrapper { position:relative; }
.image-desktop{
  border:#969262 3px solid;
  border-radius:20px;
}

.section1{ background-color:black; box-shadow:4px 4px 8px black; }
.section2{ background:#fff; }
.section3{ background:#fff; }
.section4{ background:#000; padding:40px 0; }
.section5{ background: #3c3c3c; padding:40px 0; }
.hero-background::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4); /* dunkler Overlay */
}
.hero1-background {
  background-image: url('/img/bgLeistungen.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;
}
</style>
