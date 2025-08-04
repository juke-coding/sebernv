<template>
    <div v-if="!consentGiven" class="cookie-banner">
      <div class="cookie-content">
        <p>{{ $t('cookieBanner.message') }} 
          <router-link to="/cookiesbeleid" class="policy-link">{{ $t('cookieBanner.policyLink') }}</router-link>
        </p>
        <div class="cookie-buttons">
          <button @click="acceptCookies" class="accept-btn">{{ $t('cookieBanner.accept') }}</button>
          <button @click="declineCookies" class="decline-btn">{{ $t('cookieBanner.decline') }}</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'CookieBanner',
    data() {
      return {
        consentGiven: localStorage.getItem('cookieConsent') !== null
      }
    },
    methods: {
  acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    this.consentGiven = true;
    this.$emit('cookies-accepted', true);
  },
  declineCookies() {
    localStorage.setItem('cookieConsent', 'declined');
    this.consentGiven = true;
    this.$emit('cookies-accepted', false);
  }
}
  }
  </script>
  
  <style scoped>
  .cookie-banner {
    position: fixed;
    bottom: 20px;
    right: 20px;
    max-width: 400px;
    background-color: #fff;
    color: #333;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    padding: 20px;
    border: 1px solid #eee;
  }
  
  .cookie-content {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .cookie-content p {
    margin: 0;
    line-height: 1.5;
  }
  
  .policy-link {
    color: #333;
    text-decoration: underline;
    font-weight: 500;
  }
  
  .policy-link:hover {
    color: #000;
  }
  
  .cookie-buttons {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }
  
  .accept-btn, .decline-btn {
    padding: 8px 16px;
    border-radius: 4px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .accept-btn {
    background-color: #687BE4;
    color: white;
    border: 1px solid #333;
  }
  
  .accept-btn:hover {
    background-color: #000;
  }
  
  .decline-btn {
    background-color: transparent;
    color: #333;
    border: 1px solid #ccc;
  }
  
  .decline-btn:hover {
    background-color: #f5f5f5;
  }
  
  /* Dark mode */
  .dark-mode .cookie-banner {
    background-color: #333;
    color: #fff;
    border-color: #444;
  }
  
  .dark-mode .policy-link {
    color: #fff;
  }
  
  .dark-mode .policy-link:hover {
    color: #eee;
  }
  
  .dark-mode .decline-btn {
    color: #fff;
    border-color: #666;
  }
  
  .dark-mode .decline-btn:hover {
    background-color: #444;
  }
  
  @media (max-width: 480px) {
    .cookie-banner {
      left: 20px;
      right: 20px;
      max-width: none;
      bottom: 10px;
    }
    
    .cookie-buttons {
      justify-content: center;
    }
  }
  </style>