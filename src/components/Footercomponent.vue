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
        <a href="#" class="social-icon" :aria-label="$t('footer.social.facebook')">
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
      <p class="built-by">{{ $t('footer.builtBy', { company: 'Juke' }) }}
        <font-awesome-icon :icon="['fas', 'heart']" class="heart" />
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

/* Responsieve aanpassingen */
@media (max-width: 992px) {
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
  }

  .footer-social {
    order: 3;
  }
}

@media (max-width: 576px) {
  .footer {
    padding: 30px 15px;
  }

  .footer-nav {
    flex-direction: column;
    gap: 10px;
  }

  .footer-nav a {
    font-size: 14px;
  }

  .footer-logo img {
    height: 50px;
  }

  .social-icon {
    font-size: 20px;
  }

  .second-row p,
  .third-row p {
    font-size: 12px;
  }
}
</style>
