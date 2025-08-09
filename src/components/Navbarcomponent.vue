<template>
  <nav class="navbar">
    <!-- Logo aan de linkerkant -->
    <div class="navbar-logo">
      <a @click.prevent="scrollToSection('top')">
        <img src="../assets/logo.png" :alt="$t('navbar.logoAlt')" />
      </a>
    </div>

    <!-- Hamburger menu voor mobiel -->
    <button class="hamburger" @click="toggleMenu">
      <span :class="{ open: menuActive }" class="hamburger-icon"></span>
    </button>

    <!-- Links en taalwisselaar -->
    <div class="navbar-links" :class="{ 'active': menuActive }">
      <a @click.prevent="scrollToSection('diensten')">{{ $t('navbar.services') }}</a>
      <router-link to="/tarieven">{{ $t('navbar.pricing') }}</router-link>
      <a @click.prevent="scrollToSection('contact')">{{ $t('navbar.contact') }}</a>

      <!-- Aangepaste taalwisselaar -->
      <div class="custom-language-switcher">
        <button class="selected-language" @click="toggleLanguageDropdown">
          <img :src="`/flags/${currentFlag}`" :alt="currentLabel" class="flag-icon" />
          {{ currentLabel }}
          <span class="dropdown-arrow">▼</span>
        </button>
        <div v-if="showLanguageDropdown" class="language-dropdown">
          <div
              v-for="locale in availableLocales"
              :key="locale.code"
              @click="selectLanguage(locale)"
              class="language-option"
          >
            <img :src="`/flags/${locale.flag}`" :alt="locale.label" class="flag-icon" />
            {{ locale.label }}
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  data() {
    return {
      menuActive: false,
      showLanguageDropdown: false,
      currentLocale: this.$i18n.locale,
      currentFlag: "netherlands.png",
      currentLabel: "NL",
      availableLocales: [
        { code: "nl", label: "NL", flag: "netherlands.png" },
        { code: "en", label: "EN", flag: "united-kingdom.png" },
        { code: "fr", label: "FR", flag: "france.png" },
      ],
    };
  },
  methods: {
    toggleMenu() {
      this.menuActive = !this.menuActive;
    },
    toggleLanguageDropdown() {
      this.showLanguageDropdown = !this.showLanguageDropdown;
      if (this.showLanguageDropdown) {
        document.addEventListener('click', this.handleClickOutside);
      } else {
        document.removeEventListener('click', this.handleClickOutside);
      }
    },
    handleClickOutside(event) {
      const switcher = this.$el.querySelector('.custom-language-switcher');
      if (switcher && !switcher.contains(event.target)) {
        this.showLanguageDropdown = false;
        document.removeEventListener('click', this.handleClickOutside);
      }
    },
    selectLanguage(locale) {
      this.changeLanguage(locale.code);
      this.currentFlag = locale.flag;
      this.currentLabel = locale.label;
      this.showLanguageDropdown = false;
      document.removeEventListener('click', this.handleClickOutside);
    },
    changeLanguage(localeCode) {
      this.$i18n.locale = localeCode;
      this.currentLocale = localeCode;
      localStorage.setItem("userLocale", localeCode);
    },
    updateCurrentLanguage() {
      const currentLocaleObj = this.availableLocales.find(
          (loc) => loc.code === this.currentLocale
      );
      if (currentLocaleObj) {
        this.currentFlag = currentLocaleObj.flag;
        this.currentLabel = currentLocaleObj.label;
      }
    },
    scrollToSection(sectionId) {
      this.menuActive = false;
      if (this.$route.path !== "/") {
        this.$router.push("/").then(() => {
          setTimeout(() => {
            this.smoothScroll(sectionId);
          }, 300);
        });
      } else {
        this.smoothScroll(sectionId);
      }
    },
    smoothScroll(sectionId) {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    },
  },
  mounted() {
    const savedLocale = localStorage.getItem("userLocale");
    if (savedLocale) {
      this.$i18n.locale = savedLocale;
      this.currentLocale = savedLocale;
    }
    this.updateCurrentLanguage();
  },
};
</script>

<style scoped>
/* Aangepaste taalwisselaar */
.custom-language-switcher {
  position: relative;
  margin-left: 15px;
}
.selected-language {
  font-size: 14px;           /* Iets kleiner */
  padding: 6px 10px;         /* Compactere padding */
  min-width: 90px;           /* Voorkomt te kleine knop */
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 6px;                  /* Spacing tussen vlag + tekst + pijl */
  background: none;
  border: 1px solid #ddd;
  cursor: pointer;
  transition: background-color 0.3s ease, padding 0.3s ease;
}
.selected-language:hover,
.selected-language:focus {
  background-color: #f5f5f5;
  outline: none;
}
.dropdown-arrow {
  margin-left: 8px;
  font-size: 10px;
}
.language-dropdown {
  position: absolute;
  top: 100%;
  left: 0; /* links uitlijnen */
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 6px 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  font-size: 13px;
  white-space: nowrap; /* voorkom breken van labels */
  min-width: 100%; /* zelfde breedte als knop */
  width: auto;
}

.language-option {
  display: flex;
  align-items: center;
  padding: 6px 12px;         /* Compactere opties */
  cursor: pointer;
  gap: 8px;
  transition: background-color 0.2s;
}
.language-option:hover {
  background-color: #f5f5f5;
}
.flag-icon {
  width: 18px;               /* Consistent kleine vlaggetjes */
  height: auto;
}

/* Navbar algemene styling */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 10px 5%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
  position: relative;
  flex-wrap: wrap;
}
.navbar-logo a {
  display: flex;
  align-items: center;
}
.navbar-logo img {
  height: 80px;
  width: auto;
  max-width: 100%;
  transition: height 0.3s ease;
}
.navbar-links {
  display: flex;
  align-items: center;
  gap: 30px;
}
.navbar-links a,
.navbar-links router-link {
  text-decoration: none;
  color: rgb(79, 79, 79);
  font-size: 22px;
  transition: color 0.3s ease;
}
.navbar-links a:hover,
.navbar-links router-link:hover {
  color: #687be4;
}

/* Hamburger knop */
.hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1001;
}

/* Hamburger icoon */
.hamburger-icon {
  position: relative;
  width: 24px;
  height: 2px;
  background-color: #333;
  display: inline-block;
  transition: all 0.3s ease;
}
.hamburger-icon::before,
.hamburger-icon::after {
  content: "";
  position: absolute;
  width: 24px;
  height: 2px;
  background-color: #333;
  transition: all 0.3s ease;
}
.hamburger-icon::before {
  top: -8px;
}
.hamburger-icon::after {
  top: 8px;
}
.hamburger-icon.open {
  background-color: transparent;
}
.hamburger-icon.open::before {
  transform: rotate(45deg);
  top: 0;
}
.hamburger-icon.open::after {
  transform: rotate(-45deg);
  top: 0;
}

/* Responsief gedrag */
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
    gap: 20px;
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
  .custom-language-switcher {
    margin-top: 10px;
    width: 100%;
  }
  .language-dropdown {
    right: auto;
    left: 0;
  }
}

/* Kleine schermen (iPhone SE en lager) */
@media (max-width: 375px) {
  .navbar {
    padding: 8px 10px;
  }
  .navbar-logo img {
    height: 45px;
  }
  .navbar-links {
    width: 100%;
    padding: 70px 20px 20px;
    gap: 16px;
  }
  .navbar-links a {
    font-size: 16px;
  }
  .selected-language {
    font-size: 12px;
    padding: 4px 8px;
    min-width: 75px;
  }
  .flag-icon {
    width: 16px;
  }
  .dropdown-arrow {
    font-size: 8px;
  }
  .language-dropdown {
    min-width: 90px;
    font-size: 12px;
  }
  .language-option {
    padding: 5px 10px;
  }
}

/* Extra breakpoints voor grotere schermen */
/* 1200px en groter */
@media (min-width: 1200px) {
  .navbar {
    padding: 10px 3.5%;
  }
  .navbar-logo img {
    height: 70px;
  }
  .navbar-links {
    gap: 20px;
  }
  .navbar-links a,
  .navbar-links router-link {
    font-size: 15px;
  }
  .selected-language {
    font-size: 12px;
    padding: 8px 14px;
    min-width: auto;
  }
  .flag-icon {
    width: 19px;
    height: 18px;
  }
  .hamburger {
    padding: 14px;
  }
  .hamburger-icon,
  .hamburger-icon::before,
  .hamburger-icon::after {
    width: 28px;
    height: 3px;
  }
  .hamburger-icon::before {
    top: -9px;
  }
  .hamburger-icon::after {
    top: 9px;
  }
}

/* 1400px en groter */
@media (min-width: 1400px) {
  .navbar {
    padding: 12px 7%;
  }
  .navbar-logo img {
    height: 80px;
  }
  .navbar-links {
    gap: 30px;
  }
  .navbar-links a,
  .navbar-links router-link {
    font-size: 18px;
  }
  .selected-language {
    font-size: 15px;
    padding: 10px 16px;
  }
  .flag-icon {
    width: 19px;
    height: 20px;
  }
  .hamburger {
    padding: 16px;
  }
  .hamburger-icon,
  .hamburger-icon::before,
  .hamburger-icon::after {
    width: 32px;
    height: 3px;
  }
  .hamburger-icon::before {
    top: -10px;
  }
  .hamburger-icon::after {
    top: 10px;
  }
}

/* 1600px en groter */
@media (min-width: 1600px) {
  .navbar {
    padding: 16px 9%;
  }
  .navbar-logo img {
    height: 100px;
  }
  .navbar-links {
    gap: 40px;
  }
  .navbar-links a,
  .navbar-links router-link {
    font-size: 21px;
  }
  .selected-language {
    font-size: 18px;
    padding: 12px 18px;
  }
  .flag-icon {
    width: 22px;
    height: 22px;
  }
  .hamburger {
    padding: 20px;
  }
  .hamburger-icon,
  .hamburger-icon::before,
  .hamburger-icon::after {
    width: 38px;
    height: 3px;
  }
  .hamburger-icon::before {
    top: -11px;
  }
  .hamburger-icon::after {
    top: 11px;
  }
}
</style>
