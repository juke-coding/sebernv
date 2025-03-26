<template lang="">
  <div>
    <Navbarcomponent/>
    <Headercomponent/>
    <Introtekstcomponent/>
    <Plaatsbeschrijving/>
    <Plaatsbeschrijvingheader/>
    <Onzedienstencomponent/>
    <Contactcomponent/>
    <Footercomponent/>

  </div>
</template>
<script>

import Navbarcomponent from './components/Navbarcomponent.vue';
import Headercomponent from './components/Headercomponent.vue';
import Footercomponent from './components/Footercomponent.vue';
import Introtekstcomponent from "@/components/Introtekstcomponent.vue";
import Contactcomponent from "@/components/Contactcomponent.vue";
import Onzedienstencomponent from "@/components/Onzedienstencomponent.vue";
import Plaatsbeschrijving from "@/components/Plaatsbeschrijving.vue";
import Plaatsbeschrijvingheader from "@/components/Plaatsbeschrijvingheader.vue";

export default {
  components: {
    Navbarcomponent,
    Headercomponent,
    Footercomponent,
    Introtekstcomponent,
    Contactcomponent,
    Onzedienstencomponent,
    Plaatsbeschrijving,
    Plaatsbeschrijvingheader
  }
}
</script>
<style lang="">

</style>