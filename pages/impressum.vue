
<template>

  <section class="contact-page" itemscope itemtype="https://schema.org/Organization">
    <h1 style="color: white">Impressum</h1>

    <address style="color: white">
      <p itemprop="name">FastGlobe IT Franke/Graf GbR</p>
      <p>
        <span class="footerLink" itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
          <span itemprop="streetAddress">Roggenkamp 8</span><br>
          <span itemprop="postalCode">58093</span> <span itemprop="addressLocality">Hagen</span>
        </span><br>
        Tel: <a class="footerLink"  itemprop="telephone" href="tel:+491786565122">0178 6565122</a><br>
        E-Mail: <a class="footerLink  " itemprop="email" href="mailto:FastGlobeIt@gmail.com">FastGlobeIt@gmail.com</a>
      </p>
    </address>

    <section style="color: white">
      <h2>Website erstellt von</h2>
      <ul>
        <li><a class="footerLink" href="https://franke-arts.de" target="_blank" rel="noopener">Stefan Franke</a></li>
        <li><a class="footerLink" href="https://leandro-graf.de" target="_blank" rel="noopener">Leandro Graf</a></li>
      </ul>
    </section>

    <article>
      <h2>Haftung für Inhalte</h2>
      <p>
        Als Seitenbetreiber sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
        Nach §§ 8 bis 10 TMG sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen,
        die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        Eine entsprechende Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
      </p>
    </article>

    <article>
      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
        Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft.
        Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
        Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
      </p>
    </article>

    <article>
      <h2>Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
        Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
        Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
        Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet.
        Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis.
        Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
      </p>
    </article>
  </section>
</template>


<script setup lang="ts">
useHead({
  title: 'Impressum – FastGlobe IT Franke/Graf GbR',
  htmlAttrs: {
    lang: 'de',
  },
  meta: [
    {
      name: 'description',
      content:
          'Impressum der FastGlobe IT Franke/Graf GbR: Angaben gemäß § 5 TMG, Kontaktdaten, Verantwortliche, Urheberrecht und Haftungsausschluss.',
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
      content:
          'Impressum, Anbieterkennzeichnung, FastGlobeIT, Stefan Franke, Leandro Graf, Kontakt, TMG, IT-Dienstleister Hagen',
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://fastglobeit.de/impressum',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Impressum – FastGlobe IT Franke/Graf GbR",
        "url": "https://fastglobeit.de/impressum",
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
