<template lang="">
    <div>
      <NavbarComponent />
      <Tarievencomponent/>
      <ContactComponent />
      <FooterComponent />
    </div>
  </template>
  <script>

  import Tarievencomponent from '@/components/Tarievencomponent.vue';
  import ContactComponent from "@/components/ContactComponent.vue";
  import NavbarComponent from "@/components/Navbarcomponent.vue";
  import FooterComponent from "@/components/Footercomponent.vue";


  export default {
    components: {
      FooterComponent,
      NavbarComponent,
      Tarievencomponent,
      ContactComponent,
    }
  }
  </script>
  <style lang="">
  
  </style>