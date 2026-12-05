<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import QuickLinks from './components/QuickLinks.vue'
import AboutSection from './components/AboutSection.vue'
import NewsSection from './components/NewsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div id="top" class="flex min-h-screen flex-col bg-white">
    <Navbar />

    <main class="flex-1">
      <HeroSection />
      <QuickLinks />
      <AboutSection />
      <NewsSection />
    </main>

    <SiteFooter />
  </div>
</template>
