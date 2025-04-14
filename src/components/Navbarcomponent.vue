<template>
  <nav class="navbar" :class="{ 'hidden': !showNavbar, 'scrolled': isScrolled }">
    <!-- Logo aan de linkerkant -->
    <div class="navbar-logo">
      <img src="../assets/logo.png" :alt="$t('navbar.logoAlt')" /> 
    </div>

    <!-- Hamburger menu voor mobiel -->
    <button class="hamburger" @click="toggleMenu">
      ☰
    </button>

    <!-- Links en button aan de rechterkant -->
    <div class="navbar-links" :class="{ 'active': menuActive }">
      <a href="/">{{ $t('navbar.services') }}</a>
      <router-link to="/tarieven">{{ $t('navbar.pricing') }}</router-link>
      <a href="#">{{ $t('navbar.contact') }}</a>
      
      <!-- Taalwisselknop -->
      <button class="language-switcher" @click="switchLanguage" :title="$t('navbar.changeLanguage')">
        <span class="language-icon">{{ $i18n.locale === 'nl' ? 'NL' : 'EN' }}</span>
      </button>
      
      <button class="navbar-button" @click="handleKeuringAanvraag">
        {{ $t('navbar.inspectionRequest') }}
      </button>
    </div>
  </nav>
  <div class="navbar-placeholder"></div>
</template>

<script>
export default {
  name: "Navbar",
  data() {
    return {
      menuActive: false,
      showNavbar: true,
      lastScrollPosition: 0,
      isScrolled: false
    };
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll);
    const savedLocale = localStorage.getItem('userLocale');
    if (savedLocale) {
      this.$i18n.locale = savedLocale;
    }
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll);
  },
  methods: {
    handleKeuringAanvraag() {
      alert(this.$t('navbar.inspectionRequestAlert')); 
    },
    toggleMenu() {
      this.menuActive = !this.menuActive;
    },
    switchLanguage() {
      const newLocale = this.$i18n.locale === 'nl' ? 'en' : 'nl';
      this.$i18n.locale = newLocale;
      localStorage.setItem('userLocale', newLocale);
    },
    onScroll() {
      const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
      
      // Bepaal of we naar beneden of boven scrollen
      if (currentScrollPosition < 0) {
        return;
      }
      
      // Voeg een schaduw toe als we gescrolled hebben
      this.isScrolled = currentScrollPosition > 10;
      
      // Verberg of toon navbar gebaseerd op scroll richting
      if (Math.abs(currentScrollPosition - this.lastScrollPosition) < 60) {
        return;
      }
      
      this.showNavbar = currentScrollPosition < this.lastScrollPosition;
      this.lastScrollPosition = currentScrollPosition;
    }
  }
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 10px 5%;
  font-weight: bold;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  flex-wrap: wrap;
  height: 80px;
  box-sizing: border-box;
}

.navbar.scrolled {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.navbar.hidden {
  transform: translateY(-100%);
}

.navbar-placeholder {
  height: 80px;
  display: none;
}

.navbar-logo img {
  height: 60px;
  width: auto;
  max-width: 100%;
  transition: height 0.3s ease;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 15px;
}

.navbar-links a {
  text-decoration: none;
  color: rgb(79, 79, 79);
  font-size: 18px;
  transition: color 0.3s ease;
}

.navbar-links a:hover {
  color: #000;
}

.language-switcher {
  color: black;
  padding: 8px 16px;
  border: solid black 1px;
  cursor: pointer;
  font-size: 16px;
  background-color: white;
  transition: all 0.3s ease;
  border-radius: 4px;
  min-width: 50px;
  text-align: center;
  margin-right: 10px;
}

.language-switcher:hover {
  background-color: #f0f0f0;
}

.navbar-button {
  color: white;
  padding: 8px 20px;
  border: solid black 1px;
  cursor: pointer;
  font-size: 16px;
  background-color: black;
  transition: all 0.3s ease;
  border-radius: 4px;
}

.navbar-button:hover {
  background-color: #333;
}

.hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 10px;
  z-index: 1001;
}

/* Responsieve aanpassingen */
@media (max-width: 992px) {
  .navbar {
    padding: 10px 3%;
    height: 70px;
  }
  
  .navbar-placeholder {
    height: 70px;
  }
  
  .navbar-logo img {
    height: 50px;
  }
  
  .navbar-links {
    gap: 10px;
  }
  
  .navbar-links a {
    font-size: 16px;
  }
  
  .language-switcher,
  .navbar-button {
    font-size: 15px;
    padding: 6px 12px;
  }
}

@media (max-width: 768px) {
  .hamburger {
    display: block;
  }
  
  .navbar-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 300px;
    height: 100vh;
    background-color: white;
    flex-direction: column;
    align-items: flex-start;
    padding: 80px 30px 30px;
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
    transition: right 0.3s ease;
    z-index: 1000;
    justify-content: flex-start;
    gap: 15px;
  }
  
  .navbar-links.active {
    right: 0;
  }
  
  .navbar-links a {
    margin: 0;
    font-size: 18px;
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .language-switcher {
    order: 1;
    margin: 15px 0 0 0;
    width: 100%;
    text-align: center;
  }
  
  .navbar-button {
    order: 2;
    margin: 10px 0 0 0;
    width: 100%;
  }

  .navbar {
    height: 60px;
  }

  .navbar-placeholder {
    height: 60px;
  }

  .navbar-logo img {
    height: 45px;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 10px 15px;
    height: 50px;
  }

  .navbar-placeholder {
    height: 50px;
  }

  .navbar-logo img {
    height: 40px;
  }

  .navbar-links {
    width: 85%;
  }
}

.navbar-links a:focus,
.navbar-button:focus,
.hamburger:focus,
.language-switcher:focus {
  outline: 2px solid #0056b3;
  outline-offset: 2px;
}

@media (min-width: 769px) {
  .navbar-placeholder {
    display: block;
  }
}
</style>