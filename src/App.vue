<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" tabindex="-1"><RouterView /></main>
</template>
