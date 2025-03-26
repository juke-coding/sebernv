<template>
    <footer class="footer">
      <!-- Eerste rij: Logo, Navigatie, Social Media Icons -->
      <div class="footer-row first-row">
        <div class="footer-logo">
          <img src="../assets/logo.png" alt="Logo" /> <!-- Pas het pad aan naar jouw logo -->
        </div>
        <nav class="footer-nav">
          <a href="#">Diensten</a>
          <a href="#">Tarieven</a>
          <a href="#">Contact</a>
        </nav>
        <div class="footer-social">
          <a href="#" class="social-icon">
            <font-awesome-icon :icon="['fab', 'facebook']" />
          </a>
          <a href="#" class="social-icon">
            <font-awesome-icon :icon="['fab', 'instagram']" />
          </a>
          <a href="#" class="social-icon">
            <font-awesome-icon :icon="['fab', 'twitter']" />
          </a>
          <a href="#" class="social-icon">
            <font-awesome-icon :icon="['fab', 'linkedin']" />
          </a>
        </div>
      </div>
  
      <!-- Tweede rij: Copyright -->
      <div class="footer-row second-row">
        <p>&copy; {{ currentYear }} . All Rights Reserved.

</p>
      </div>
  
      <!-- Derde rij: Built by Juke met een hartje -->
      <div class="footer-row third-row">
        <p>Built by Juke with <font-awesome-icon :icon="['fas', 'heart']" class="heart" /></p>
      </div>
    </footer>
  </template>
  
  <script>
  import { library } from '@fortawesome/fontawesome-svg-core';
  import { faFacebook, faInstagram, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
  import { faHeart } from '@fortawesome/free-solid-svg-icons'; // Importeer het hartje
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  
  library.add(faFacebook, faInstagram, faTwitter, faLinkedin, faHeart);
  
  export default {
    name: "Footer",
    components: {
      FontAwesomeIcon,
    },
    data() {
      return {
        currentYear: new Date().getFullYear(), // Huidige jaar dynamisch ophalen
      };
    },
  };
  </script>
  
  <style scoped>
  /* Footer stijlen */
  .footer {
    background-color: #ffffff; /* Witte achtergrond */
    padding: 40px 20px;
    text-align: center;
  }
  
  .footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 10px 0;
  }
  
  .first-row {
    border-bottom: 1px solid #ddd; /* Lijn onder de eerste rij */
    padding-bottom: 20px;
    margin-bottom: 20px;
  }
  
  .footer-logo img {
    height: 70px; /* Pas de grootte van het logo aan */
  }
  
  .footer-nav {
    display: flex;
    gap: 20px; /* Ruimte tussen de navigatielinks */
    flex-grow: 1; /* Zorgt ervoor dat de navigatie de beschikbare ruimte inneemt */
    justify-content: center; /* Centreer de navigatielinks */
  }
  
  .footer-nav a {
    text-decoration: none;
    color: #333;
    font-size: 16px;
  }
  
  .footer-social {
    display: flex;
    gap: 15px; /* Ruimte tussen de social media icons */
  }
  
  .social-icon {
    color: #333; /* Kleur van de icons */
    font-size: 24px; /* Grootte van de icons */
  }
  
  .second-row,
  .third-row {
    justify-content: center; /* Centreer de onderste rijen */
    text-align: center;
  }
  
  .second-row p,
  .third-row p {
    margin: 0;
    font-size: 14px;
    color: #666;
  }
  
  .third-row .heart {
    color: #666; /* Rood hartje (pas de kleur aan naar wens) */
  }
  </style>