<template lang="">
  <div>
    <Navbarcomponent/>
    <Headercomponent/>
    <Introtekstcomponent/>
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

export default {
  components: {
    Navbarcomponent,
    Headercomponent,
    Footercomponent,
    Introtekstcomponent,
    Contactcomponent
  }
}
</script>
<style lang="">

</style>