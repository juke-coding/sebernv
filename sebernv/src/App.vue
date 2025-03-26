<template lang="">
  <div>
    <Navbarcomponent/>
    <Headercomponent/>
    <Introtekstcomponent/>
    <Footercomponent/>
  </div>
</template>
<script>

import Navbarcomponent from './components/navbarcomponent.vue';
import Headercomponent from './components/Headercomponent.vue';
import Footercomponent from './components/Footercomponent.vue';
import Introtekstcomponent from "@/components/Introtekstcomponent.vue";

export default {
  components: {
    Navbarcomponent,
    Headercomponent,
    Footercomponent,
    Introtekstcomponent
  }
}
</script>
<style lang="">

</style>