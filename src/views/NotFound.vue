<template>
  <NavbarComponent />
  <div class="not-found">
    <div class="container">
      <h1>404</h1>
      <h2>{{ $t('notFound.title') }}</h2>
      <p>{{ $t('notFound.description') }}</p>
      <router-link to="/" class="home-link">Home</router-link>
    </div>
  </div>
  <FooterComponent />
</template>

<script>
import NavbarComponent from "@/components/Navbarcomponent.vue";
import FooterComponent from "@/components/Footercomponent.vue";

export default {
  name: 'NotFoundView',
  components: {FooterComponent, NavbarComponent},
  metaInfo() {
    return {
      title: this.$t('notFound.pageTitle'),
      meta: [
        {
          name: 'description',
          content: this.$t('notFound.metaDescription')
        }
      ]
    }
  }
}
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  text-align: center;
  padding: 40px 20px;
  background-color: #fff;
  color: #333;
}

.container {
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  font-size: 6rem;
  margin: 0;
  color: #687BE4;
  line-height: 1;
  font-weight: 700;
}

h2 {
  font-size: 2rem;
  margin: 20px 0;
  color: #333;
}

p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  color: #555;
}

.home-link {
  display: inline-block;
  padding: 12px 30px;
  background-color: #687BE4;
  color: #fff;
  text-decoration: none;
  border: 2px solid #000;
  border-radius: 4px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.home-link:hover {
  background-color: transparent;
  color: #000;
}

</style>
