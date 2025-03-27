<template>
  <div id="app">
    <Navbarcomponent/>
    <router-view />
    <Footercomponent/>
  </div>
</template>

<script>
import Navbarcomponent from './components/Navbarcomponent.vue';
import Footercomponent from './components/Footercomponent.vue';

export default {
  components: {
    Navbarcomponent,
    Footercomponent,
  },
};
</script>

<style>
body {

  margin: 0;
  padding: 0;
}
</style>