<template>
  <div>
    <NavbarComponent />
    <HeaderComponent />
    <IntroTekstComponent />
    <ButtonCardGroup />
    <Plaatsbeschrijving />
    <div id="diensten">
      <OnzeDienstenComponent />
    </div>

    <PlaatsbeschrijvingHeader />
    <div id="contact">
      <ContactComponent />
    </div>

    <FooterComponent />
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'

import HeaderComponent from "@/components/Headercomponent.vue";
import IntroTekstComponent from "@/components/Introtekstcomponent.vue";
import ContactComponent from "@/components/ContactComponent.vue";
import OnzeDienstenComponent from "@/components/Onzedienstencomponent.vue";
import Plaatsbeschrijving from "@/components/Plaatsbeschrijving.vue";
import PlaatsbeschrijvingHeader from "@/components/Plaatsbeschrijvingheader.vue";
import NavbarComponent from "@/components/Navbarcomponent.vue";
import FooterComponent from "@/components/Footercomponent.vue";
import ButtonCardGroup from "@/components/ButtonCardGroup.vue";

// ✅ SEO Meta Tags
useHead({
  title: 'Plaatsbeschrijving & Opmetingen in Diest | Professioneel Vastgoedadvies',
  meta: [
    {
      name: 'description',
      content: 'Professionele plaatsbeschrijvingen en opmetingen in Diest (3293). Betrouwbaar, snel en nauwkeurig voor verhuur, verkoop en vastgoedmarketing.'
    },
    {
      name: 'keywords',
      content: 'plaatsbeschrijving, opmetingen, immo Diest, vastgoed, verhuur, verkoop, woning opmeten, vastgoedmarketing'
    },
    // Open Graph
    {
      property: 'og:title',
      content: 'Plaatsbeschrijving & Opmetingen in Diest'
    },
    {
      property: 'og:description',
      content: 'Vastgoedexpert in Diest voor professionele plaatsbeschrijvingen en nauwkeurige opmetingen.'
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
      content: '/'
    }
  ]
})
</script>
