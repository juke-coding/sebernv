<template>
  <footer class="footer">
    <!-- Eerste rij: Logo, Navigatie, Social Media Icons -->
    <div class="footer-row first-row">
      <div class="footer-logo">
        <img src="../assets/logo.png" :alt="$t('footer.logoAlt')" class="logo-img" />
      </div>
      <nav class="footer-nav">
        <a @click.prevent="scrollToSection('diensten')" class="nav-link">{{ $t('footer.services') }}</a>
        <router-link to="/tarieven" class="nav-link">{{ $t('footer.pricing') }}</router-link>
        <a @click.prevent="scrollToSection('contact')" class="nav-link">{{ $t('footer.contact') }}</a>
      </nav>
      <div class="footer-social">
        <a href="#" class="social-icon" :aria-label="$t('footer.social.linkedin')">
          <font-awesome-icon :icon="['fab', 'linkedin']" />
        </a>
        <a href="https://www.facebook.com/people/IMMO-SEBER-NV/61579155524890/" class="social-icon" :aria-label="$t('footer.social.facebook')" target="_blank" rel="noopener noreferrer">
          <font-awesome-icon :icon="['fab', 'facebook']" />
        </a>
      </div>
    </div>

    <!-- Tweede rij: Copyright -->
    <div class="footer-row second-row">
      <p class="copyright">&copy; {{ currentYear }} {{ $t('footer.rightsReserved') }}</p>
    </div>

    <!-- Derde rij: Built by Juke met een hartje -->
    <div class="footer-row third-row">
      <p class="built-by">
        {{ $t('footer.builtBy') }}
        <a
            href="https://jukecoding.be"
            target="_blank"
            rel="noopener noreferrer"
        >
          JukeCoding
          <font-awesome-icon :icon="['fas', 'heart']" class="heart" />
        </a>
      </p>
    </div>

  </footer>
</template>

<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faFacebook, faInstagram, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

library.add(faFacebook, faInstagram, faTwitter, faLinkedin, faHeart);

export default {
  name: "Footer",
  components: {
    FontAwesomeIcon,
  },
  data() {
    return {
      currentYear: new Date().getFullYear(),
    };
  },
  methods: {
    scrollToSection(sectionId) {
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
};
</script>

<style scoped>
.footer {
  background-color: #ffffff;
  padding: 40px 20px;
  text-align: center;
}

.footer-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 0;
}

.first-row {
  border-bottom: 1px solid #ddd;
  padding-bottom: 20px;
  margin-bottom: 20px;
}

.footer-logo img {
  height: 70px;
  width: auto;
  margin-bottom: 15px;
}

.footer-nav {
  display: flex;
  gap: 20px;
  flex-grow: 1;
  justify-content: center;
  flex-wrap: wrap;
  margin: 15px 0;
  padding-right: 45px;
}

.footer-nav a,
.footer-nav router-link {
  text-decoration: none;
  color: #333;
  font-size: 1.2rem;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.3s ease;
}

.footer-nav a:hover,
.footer-nav router-link:hover {
  color: #687BE4;
}

.footer-social {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.social-icon {
  color: #687BE4;
  font-size: 24px;
  transition: transform 0.3s ease, color 0.3s ease;
}

.social-icon:hover {
  transform: scale(1.1);
  color: #5269ea;
}

.second-row,
.third-row {
  justify-content: center;
  text-align: center;
  width: 100%;
}

.second-row p,
.third-row p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.third-row .heart {
  color: #687BE4;
}

/* Mobiele apparaten - Extra kleine schermen (portrait phones) */
@media (max-width: 576px) {
  .footer {
    padding: 25px 15px;
  }

  .footer-row {
    max-width: 100%;
    padding: 8px 0;
  }

  .first-row {
    flex-direction: column;
    gap: 20px;
    padding-bottom: 20px;
    margin-bottom: 15px;
  }

  .footer-logo,
  .footer-nav,
  .footer-social {
    width: 100%;
    justify-content: center;
    margin: 0;
  }

  .footer-logo img {
    height: 50px;
    margin-bottom: 15px;
  }

  .footer-nav {
    flex-direction: column;
    gap: 15px;
    padding-right: 0;
    order: 2;
  }

  .footer-nav a {
    font-size: 1rem;
    padding: 8px 0;
    display: block;
  }

  .footer-social {
    gap: 20px;
    order: 3;
    margin-top: 10px;
  }

  .social-icon {
    font-size: 22px;
    padding: 8px;
  }

  .second-row,
  .third-row {
    padding: 8px 0;
  }

  .second-row p,
  .third-row p {
    font-size: 13px;
    line-height: 1.4;
  }
}

/* Kleine tablets en grote telefoons (landscape phones) */
@media (min-width: 577px) and (max-width: 768px) {
  .footer {
    padding: 30px 18px;
  }

  .first-row {
    flex-direction: column;
    gap: 25px;
  }

  .footer-logo,
  .footer-nav,
  .footer-social {
    width: 100%;
    justify-content: center;
  }

  .footer-logo img {
    height: 60px;
    margin-bottom: 10px;
  }

  .footer-nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 25px;
    padding-right: 0;
    justify-content: center;
  }

  .footer-nav a {
    font-size: 1.1rem;
    padding: 5px 10px;
  }

  .footer-social {
    gap: 18px;
    margin-top: 5px;
  }

  .social-icon {
    font-size: 23px;
  }

  .second-row p,
  .third-row p {
    font-size: 14px;
  }
}

/* Tablets */
@media (min-width: 769px) and (max-width: 992px) {
  .footer {
    padding: 35px 20px;
  }

  .first-row {
    flex-direction: column;
    gap: 20px;
  }

  .footer-logo,
  .footer-nav,
  .footer-social {
    width: 100%;
    justify-content: center;
  }

  .footer-nav {
    order: 2;
    padding-right: 0;
  }

  .footer-social {
    order: 3;
  }
}

/* Responsieve aanpassingen voor grote schermen */
@media (min-width: 1200px) {
  .footer {
    padding: 42px 30px;
  }

  .footer-row {
    max-width: 1150px;
    padding: 10px 0;
  }

  .footer-logo img {
    height: 72px;
  }

  .footer-nav {
    gap: 22px;
    padding-right: 45px;
  }

  .footer-nav a {
    font-size: 1.2rem;
  }

  .footer-social {
    gap: 16px;
  }

  .social-icon {
    font-size: 25px;
  }

  .second-row p,
  .third-row p {
    font-size: 14px;
  }
}

@media (min-width: 1400px) {
  .footer {
    padding: 45px 35px;
  }

  .footer-row {
    max-width: 1350px;
    padding: 12px 0;
  }

  .footer-logo img {
    height: 75px;
  }

  .footer-nav {
    gap: 25px;
    padding-right: 50px;
  }

  .footer-nav a {
    font-size: 1.25rem;
  }

  .footer-social {
    gap: 18px;
  }

  .social-icon {
    font-size: 26px;
  }

  .first-row {
    padding-bottom: 20px;
    margin-bottom: 20px;
  }

  .second-row p,
  .third-row p {
    font-size: 15px;
  }
}

@media (min-width: 1600px) {
  .footer {
    padding: 48px 40px;
  }

  .footer-row {
    max-width: 1500px;
    padding: 15px 0;
  }

  .footer-logo img {
    height: 78px;
  }

  .footer-nav {
    gap: 28px;
    padding-right: 55px;
  }

  .footer-nav a {
    font-size: 1.28rem;
  }

  .footer-social {
    gap: 20px;
  }

  .social-icon {
    font-size: 27px;
  }

  .first-row {
    padding-bottom: 22px;
    margin-bottom: 22px;
  }

  .second-row p,
  .third-row p {
    font-size: 15px;
  }
}

@media (min-width: 1800px) {
  .footer {
    padding: 50px 45px;
  }

  .footer-row {
    max-width: 1700px;
    padding: 18px 0;
  }

  .footer-logo img {
    height: 80px;
  }

  .footer-nav {
    gap: 30px;
    padding-right: 60px;
  }

  .footer-nav a {
    font-size: 1.3rem;
  }

  .footer-social {
    gap: 22px;
  }

  .social-icon {
    font-size: 28px;
  }

  .first-row {
    padding-bottom: 25px;
    margin-bottom: 25px;
  }

  .second-row p,
  .third-row p {
    font-size: 16px;
  }
}
</style>