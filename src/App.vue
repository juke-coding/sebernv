<template>
  <div id="app">
    <NavbarComponent />
    <main class="main-content">
      <router-view />
    </main>
    <FooterComponent />
    <CookieBanner @cookies-accepted="handleCookiesAccepted" />
  </div>
</template>

<script>
import NavbarComponent from './components/NavbarComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
import CookieBanner from './components/CookieBanner.vue';

export default {
  name: 'App',
  components: {
    NavbarComponent,
    FooterComponent,
    CookieBanner
  },
  methods: {
    handleCookiesAccepted(accepted) {
      if (accepted) {
        this.enableAnalytics();
        this.trackPageView();
      } else {
        this.disableAnalytics();
      }
    },
    enableAnalytics() {
      if (typeof window.gtag !== 'undefined') {
        gtag('consent', 'update', {
          'analytics_storage': 'granted',
          'ad_storage': 'granted'
        });
      }
    },
    disableAnalytics() {
      if (typeof window.gtag !== 'undefined') {
        gtag('consent', 'update', {
          'analytics_storage': 'denied',
          'ad_storage': 'denied'
        });
      }
    },
    trackPageView() {
      if (typeof window.gtag !== 'undefined') {
        gtag('event', 'page_view', {
          page_title: document.title,
          page_path: this.$route.path,
          page_location: window.location.href
        });
      }
    },
    initAnalytics() {
      if (process.env.NODE_ENV === 'production') {
        this.enableAnalytics();
        this.trackPageView();
      }
    }
  },
  created() {
    if (localStorage.getItem('cookieConsent') === 'accepted') {
      this.initAnalytics();
    }
  },
  watch: {
    $route() {
      if (localStorage.getItem('cookieConsent') === 'accepted') {
        this.trackPageView();
      }
    }
  }
}
</script>

<style>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 20px 0;
}


</style>