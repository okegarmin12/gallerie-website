<template>
  <header class="site-header" role="banner">
    <v-row class="ma-0">
      <!-- Logo -->
      <v-col class="d-flex align-center" lg="3"  cols="6" sm="3">
        <NuxtLink to="/" title="Zur Startseite">
          <NuxtImg
              src="/img/Logo.png"
              alt="Immowarto Logo"
              class="ml-5 mt-3"
              width="200"
              height="90"
              title="Immowarto Logo"
          />
        </NuxtLink>
      </v-col>
      <v-col cols="6" lg="6"  sm="6" class="d-none d-sm-flex align-center justify-center">
        <nav aria-label="Hauptnavigation"  role="navigation">
          <ul class="nav-list">
            <li class="nav-item">
              <NuxtLink to="/" title="Leistungen: Matterport 3D scan" class="headerLink">Startseite</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/leistungen" title="Leistungen: Matterport 3D scan" class="headerLink">Leistungen</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/ueber-uns" title="Immowarto kennenlernen" class="headerLink">Über uns</NuxtLink>
            </li>

          </ul>
        </nav>
      </v-col>

      <v-col cols="6" lg="3" sm="3" class="d-flex align-center justify-end pr-5">
        <NuxtLink class="btn  headerLink d-none d-sm-inline-block" to="/kontakt" title="Kontakt aufnehmen">
          Kontakt
        </NuxtLink>
        <button class="burger d-sm-none" @click="toggleMobileNav">☰</button>
      </v-col>
    </v-row>

    <!-- Mobile Menü -->
    <nav aria-label="Mobile Navigation" role="navigation" class="mobile-nav d-sm-none" v-if="showMobileNav">
      <ul class="mobile-nav-list">
        <li><NuxtLink title="Leistungen: 3D Scann ihrer Immobilie" to="/leistungen" @click="closeMobileNav">Leistungen</NuxtLink></li>
        <li><NuxtLink  title="Immowarto kennenlernen" to="/ueber-uns" @click="closeMobileNav">Über uns</NuxtLink></li>
        <li><NuxtLink title="Kontaktiere uns direkt" to="/kontakt" @click="closeMobileNav">Kontakt</NuxtLink></li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const showMobileNav = ref(false)

function kontakt() {
  console.log('Kontakt button clicked')
}
function toggleMobileNav() {
  showMobileNav.value = !showMobileNav.value
}
function closeMobileNav() {
  showMobileNav.value = false
}
</script>

<style scoped>
.site-header {
  background-color: rgb(0, 0, 0);
  box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.82);
  position: sticky;
}

.nav-list {
  list-style: none;
  display: flex;
  gap: 3rem;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
}
.nav-item {
  display: flex;
  align-items: center;
}
.headerLink {
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
}
.headerLink:hover {
  text-decoration: underline;
}
.btn {
  display: flex; /* wichtig! */
  align-items: center; /* vertikale Zentrierung */
  justify-content: center; /* horizontale Zentrierung */
  border: #969262 solid 2px;
  border-radius: 12px;
  font-size: 18px;
  cursor: pointer;
  height: 50px;
  line-height: 50px;
  color: white;
  background: transparent;
  padding: 0 24px;
  text-decoration: none;
}
.btn:hover {
  display: flex; /* wichtig! */
  align-items: center; /* vertikale Zentrierung */
  justify-content: center; /* horizontale Zentrierung */
  border: #969262 solid 2px;
  border-radius: 12px;
  font-size: 18px;
  cursor: pointer;
  height: 50px;
  line-height: 50px;
  color: #000000;
  background: white;
  padding: 0 24px;
  text-decoration: none;
}
.burger {
  background: none;
  border: none;
  font-size: 2rem;
  color: white;
  cursor: pointer;
}
.mobile-nav {
  background-color: #111;
  padding: 1rem;
}
.mobile-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0;
  margin: 0;
}
.mobile-nav-list a {
  color: white;
  font-size: 1.25rem;
  text-decoration: none;
}
.mobile-nav-list a:hover {
  text-decoration: underline;
}

/* Utility Klassen */
.d-none {
  display: none !important;
}
.d-sm-inline-block {
  display: none;
}
.d-sm-flex {
  display: none;
}
@media (min-width: 640px) {
  .d-sm-flex {
    display: flex !important;
  }
  .d-sm-inline-block {
    display: inline-block !important;
  }
  .d-sm-none {
    display: none !important;
  }
}
</style>
