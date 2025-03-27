<template lang="">
    <div>
      <Headercomponent/>
      <Introtekstcomponent/>
      <Plaatsbeschrijving/>
      <Plaatsbeschrijvingheader/>
      <Onzedienstencomponent/>
      <Contactcomponent/>
    </div>
  </template>
  <script>

  import Headercomponent from '@/components/Headercomponent.vue';
  import Introtekstcomponent from "@/components/Introtekstcomponent.vue";
  import Contactcomponent from "@/components/ContactComponent.vue";
  import Onzedienstencomponent from "@/components/Onzedienstencomponent.vue";
  import Plaatsbeschrijving from "@/components/Plaatsbeschrijving.vue";
  import Plaatsbeschrijvingheader from "@/components/Plaatsbeschrijvingheader.vue";
  
  export default {
    components: {
      Headercomponent,
      Introtekstcomponent,
      Contactcomponent,
      Onzedienstencomponent,
      Plaatsbeschrijving,
      Plaatsbeschrijvingheader,
    }
  }
  </script>
  <style lang="">
  
  </style>