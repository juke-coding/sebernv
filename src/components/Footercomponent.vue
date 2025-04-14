<template>
  <footer class="footer">
    <!-- Eerste rij: Logo, Navigatie, Social Media Icons -->
    <div class="footer-row first-row">
      <div class="footer-logo">
        <img src="../assets/logo.png" :alt="$t('footer.logoAlt')" class="logo-img" />
      </div>
      <nav class="footer-nav">
        <a href="#" class="nav-link">{{ $t('footer.services') }}</a>
        <a href="#" class="nav-link">{{ $t('footer.pricing') }}</a>
        <a href="#" class="nav-link">{{ $t('footer.contact') }}</a>
        <router-link to="/coockiesbeleid" class="nav-link">{{ $t('footer.cookiePolicy') }}</router-link>
      </nav>
      <div class="footer-social">
        <a href="#" class="social-icon" :aria-label="$t('footer.social.facebook')">
          <font-awesome-icon :icon="['fab', 'facebook']" />
        </a>
        <a href="#" class="social-icon" :aria-label="$t('footer.social.instagram')">
          <font-awesome-icon :icon="['fab', 'instagram']" />
        </a>
        <a href="#" class="social-icon" :aria-label="$t('footer.social.twitter')">
          <font-awesome-icon :icon="['fab', 'twitter']" />
        </a>
        <a href="#" class="social-icon" :aria-label="$t('footer.social.linkedin')">
          <font-awesome-icon :icon="['fab', 'linkedin']" />
        </a>
      </div>
    </div>

    <!-- Tweede rij: Copyright -->
    <div class="footer-row second-row">
      <p class="copyright">&copy; {{ currentYear }} {{ $t('footer.rightsReserved') }}</p>
    </div>

    <!-- Derde rij: Built by Juke met een hartje -->
    <div class="footer-row third-row">
      <p class="built-by">{{ $t('footer.builtBy', { company: 'Juke' }) }} <font-awesome-icon :icon="['fas', 'heart']" class="heart" /></p>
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

.footer-nav a {
  text-decoration: none;
  color: #333;
  font-size: 16px;
  white-space: nowrap;
}

.footer-nav a:hover {
  text-decoration: underline;
}

.footer-social {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.social-icon {
  color: #333;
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
  color: #4d4d4d; 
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
    padding-right: 0;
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