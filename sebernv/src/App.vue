<template lang="">
  <div>
    <Navbarcomponent/>
    <Headercomponent/>
    <Introtekstcomponent/>
    <belangplaatsbeschrijvingComponent/>
    <offerteAanvraagComponent/>
    <Footercomponent/>
  </div>
</template>
<script>

import Navbarcomponent from './components/navbarcomponent.vue';
import Headercomponent from './components/Headercomponent.vue';
import Footercomponent from './components/Footercomponent.vue';
import Introtekstcomponent from "@/components/Introtekstcomponent.vue";
import belangplaatsbeschrijvingComponent from "@/components/belangplaatsbeschrijvingComponent.vue"
import offerteAanvraagComponent from "@/components/offerteAanvraagComponent.vue"

export default {
  components: {
    Navbarcomponent,
    Headercomponent,
    Footercomponent,
    Introtekstcomponent,
    belangplaatsbeschrijvingComponent,
    offerteAanvraagComponent,
  }
}
</script>
<style lang="">

</style>