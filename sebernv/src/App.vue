<template lang="">
  <div>
    <Navbarcomponent/>
    <Headercomponent/>
    <Footercomponent/>
  </div>
</template>
<script>

import Navbarcomponent from './components/navbarcomponent.vue';
import Headercomponent from './components/Headercomponent.vue';
import Footercomponent from './components/Footercomponent.vue';

export default {
  components: {
    Navbarcomponent,
    Headercomponent,
    Footercomponent,
  }
}
</script>
<style lang="">

</style>