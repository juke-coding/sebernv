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
  title: 'Plaatsbeschrijving & Opmetingen Diest | Vastgoedexpert',
  meta: [
    {
      name: 'description',
      content: 'Professionele plaatsbeschrijvingen en nauwkeurige opmetingen in Diest. Snel, betrouwbaar en ideaal voor verhuur, verkoop en vastgoedadvies.'
    },
    {
      name: 'keywords',
      content: 'plaatsbeschrijving Diest, opmetingen Diest, immo Diest, vastgoedexpert Diest, woning opmeten'
    },
    // Open Graph
    {
      property: 'og:title',
      content: 'Plaatsbeschrijving & Opmetingen in Diest'
    },
    {
      property: 'og:description',
      content: 'Professioneel verslag, opmetingen en plaatsbeschrijvingen voor verhuur, verkoop en vastgoedbeheer in Diest.'
    },
    {
      property: 'og:image',
      content: 'https://immosads.com/assets/hand-holding-key-outdoors.jpg'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:url',
      content: 'https://immosads.com/'
    }
  ]
})

</script>
