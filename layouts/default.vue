<template>
  <div>
    <Header />

    <main id="main-content" role="main">
      <NuxtPage />
    </main>

    <Footer></Footer>
  </div>
</template>


<script setup lang="ts">
</script>

<style>
#main-content{
  min-height: 70vh;
}
</style>