<template>
  <div>
    <NavbarComponent />
    <Tarievencomponent/>
    <ContactComponent />
    <FooterComponent />
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'

import Tarievencomponent from '@/components/Tarievencomponent.vue'
import ContactComponent from "@/components/ContactComponent.vue"
import NavbarComponent from "@/components/Navbarcomponent.vue"
import FooterComponent from "@/components/Footercomponent.vue"

// ✅ SEO Meta Tags
useHead({
  title: 'Tarieven Plaatsbeschrijving & Opmetingen | Diest 3293',
  meta: [
    {
      name: 'description',
      content:
          'Bekijk onze tarieven voor plaatsbeschrijvingen en opmetingen in regio Diest (3293). Transparante prijzen, snelle service en professionele rapporten.'
    },
    {
      name: 'keywords',
      content:
          'tarieven plaatsbeschrijving, prijs opmeting woning, immo Diest, plaatsbeschrijving kost, vastgoed opmetingen, immo tarieven'
    },
    // Open Graph tags
    {
      property: 'og:title',
      content: 'Tarieven Plaatsbeschrijving & Opmetingen'
    },
    {
      property: 'og:description',
      content:
          'Ontdek onze transparante tarieven voor professionele plaatsbeschrijvingen en opmetingen in Diest.'
    },
    {
      property: 'og:image',
      content: 'src/assets/logo.png'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:url',
      content: '/tarieven'
    }
  ]
})
</script>
  <style lang="">
  
  </style>