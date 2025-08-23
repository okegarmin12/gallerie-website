<template>
  <div  class="contact-page" itemscope itemtype="https://schema.org/Organization">
    <section >
      <div style="color: white">
        <h1>Datenschutzerklärung</h1>
        <h2>1. Datenschutz auf einen Blick</h2>
        <h3>Allgemeine Hinweise</h3>
        <p>Diese Hinweise geben einen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen.</p>

        <h3>Datenerfassung auf dieser Website</h3>
        <h4>Wer ist verantwortlich?</h4>
        <p>FastGlobeIT Franke/Graf GbR<br/>Roggenkamp 8, 58093 Hagen<br/>E-Mail: fastglobeit@gmail.com</p>

      <h4>Wie erfassen wir Ihre Daten?</h4>
      <ul>
        <li>Durch Ihre Angaben im Kontaktformular</li>
        <li>Automatisch durch unsere IT-Systeme (z. B. Browser, Uhrzeit)</li>
      </ul>
      </div>



      <h4>Wofür nutzen wir Ihre Daten?</h4>
      <p>Zur Bereitstellung, Analyse und Sicherheit der Website sowie zur Kontaktaufnahme bei Anfragen.</p>

      <h4>Ihre Rechte</h4>
      <ul>
        <li>Auskunft, Berichtigung, Löschung</li>
        <li>Widerspruch gegen bestimmte Verarbeitungen</li>
        <li>Widerruf Ihrer Einwilligung</li>
        <li>Beschwerderecht bei einer Datenschutzbehörde</li>
      </ul>
    </section>

    <section>
      <h2>2. Hosting</h2>
      <p>Unsere Website wird bei <strong>Strato AG</strong> gehostet.</p>
      <p>Adresse: Otto-Ostrowski-Straße 7, 10249 Berlin<br/>
        Datenschutzerklärung: <a href="https://www.strato.de/datenschutz/" target="_blank">strato.de/datenschutz</a></p>
    </section>

    <section>
      <h2>3. Ihre Rechte im Detail</h2>
      <ul>
        <li><strong>Widerruf Ihrer Einwilligung:</strong> jederzeit möglich</li>
        <li><strong>Widerspruchsrecht:</strong> insbesondere bei Direktwerbung</li>
        <li><strong>Recht auf Datenübertragbarkeit</strong></li>
        <li><strong>Beschwerderecht</strong> bei einer Datenschutzbehörde</li>
      </ul>
    </section>

    <section>
      <h2>4. Cookies und Tracking</h2>
      <p>Wir verwenden technisch notwendige Cookies zur Funktionalität der Seite. Analyse- oder Marketing-Cookies nur nach Ihrer Zustimmung (Consent-Banner).</p>
      <p>Sie können Cookies jederzeit über Ihre Browsereinstellungen deaktivieren.</p>
    </section>

    <section>
      <h2>5. Auftragsverarbeitung</h2>
      <p>Wir haben mit unserem Hosting-Anbieter einen AV-Vertrag abgeschlossen. Ihre Daten werden nur nach Weisung und DSGVO-konform verarbeitet.</p>
    </section>

  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Datenschutzerklärung – FastGlobe IT Franke/Graf GbR',
  htmlAttrs: {
    lang: 'de'
  },
  meta: [
    {
      name: 'description',
      content:
          'In unserer Datenschutzerklärung erfahren Sie, wie FastGlobe IT Franke/Graf GbR mit personenbezogenen Daten umgeht: Art der Datenverarbeitung gemäß DSGVO.',
    },
    {
      name: 'robots',
      content: 'index, follow',
    },
    {
      name: 'author',
      content: 'FastGlobe IT Franke/Graf GbR',
    },
    {
      name: 'publisher',
      content: 'FastGlobe IT Franke/Graf GbR',
    },
    {
      name: 'keywords',
      content: 'Datenschutzerklärung, Datenschutz, DSGVO, FastGlobeIT, Hagen, personenbezogene Daten, IT-Dienstleister, Website-Sicherheit',
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://fastglobeit.de/datenschutz',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "PrivacyPolicy",
        "name": "Datenschutzerklärung – FastGlobe IT",
        "url": "https://fastglobeit.de/datenschutz",
        "inLanguage": "de",
        "publisher": {
          "@type": "Organization",
          "name": "FastGlobe IT Franke/Graf GbR",
          "url": "https://fastglobeit.de",
          "email": "fastglobeit@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Roggenkamp 8",
            "addressLocality": "Hagen",
            "postalCode": "58093",
            "addressCountry": "DE"
          }
        }
      }),
    },
  ],
})


</script>

<style scoped>

h1, h2 {
  margin-top: 2rem;
}

</style>
