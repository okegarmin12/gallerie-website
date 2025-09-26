
<template>

  <section class="contact-page" itemscope itemtype="https://schema.org/Organization">
    <h1 style="color: white">Impressum</h1>

    <address style="color: white">
      <p itemprop="name">Immowarto</p>
      <p>
        <span class="footerLink" itemprop="address" itemscope itemtype="https://sc hema.org/PostalAddress">
          <span itemprop="streetAddress">Malstatter Markt 7</span><br>
          <span itemprop="postalCode">66115</span> <span itemprop="addressLocality">Saarbrücken</span>
        </span><br>
        Tel: <a class="footerLink"  itemprop="telephone" href="tel:+4916092690060">+49 160 92690060</a><br>
        E-Mail: <a class="footerLink  " itemprop="email" href="mailto:info@immowarto.de">info@immowarto.de</a>
      </p>
    </address>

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
  title: 'Impressum – Immowarto',
  htmlAttrs: {
    lang: 'de',
  },
  meta: [
    {
      name: 'description',
      content:
          'Impressum von Immowarto: Angaben gemäß § 5 TMG, Kontaktdaten, Verantwortliche, Urheberrecht und Haftungsausschluss.',
    },
    {
      name: 'robots',
      content: 'index, follow',
    },
    {
      name: 'author',
      content: 'Immowarto',
    },
    {
      name: 'publisher',
      content: 'Immowarto',
    },
    {
      name: 'keywords',
      content:
          'Impressum, Anbieterkennzeichnung, Immowarto, Kontakt, TMG, Matterport-Dienstleister Saarland',
    },
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://immowarto.de/impressum',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Impressum – Immowarto",
        "url": "https://Immowarto.de/impressum",
        "inLanguage": "de",
        "publisher": {
          "@type": "Organization",
          "name": "Immowarto",
          "url": "https://Immowarto.de",
          "email": "info@immowarto.de",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Malstatter Markt 7",
            "addressLocality": "Saarbrücken",
            "postalCode": "66115",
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
