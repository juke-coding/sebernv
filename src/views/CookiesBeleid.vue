<template>
    <div class="cookie-policy">
      <div class="container">
        <h1>{{ $t('cookiePolicy.title') }}</h1>
        <p class="last-updated">{{ $t('cookiePolicy.lastUpdated') }}: {{ currentDate }}</p>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.introduction.title') }}</h2>
          <p>{{ $t('cookiePolicy.introduction.content') }}</p>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.dataCollection.title') }}</h2>
          <p>{{ $t('cookiePolicy.dataCollection.content') }}</p>
          <ul>
            <li>{{ $t('cookiePolicy.dataCollection.items.name') }}</li>
            <li>{{ $t('cookiePolicy.dataCollection.items.email') }}</li>
            <li>{{ $t('cookiePolicy.dataCollection.items.message') }}</li>
          </ul>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.dataUsage.title') }}</h2>
          <p>{{ $t('cookiePolicy.dataUsage.content') }}</p>
          <ul>
            <li>{{ $t('cookiePolicy.dataUsage.items.contact') }}</li>
            <li>{{ $t('cookiePolicy.dataUsage.items.analysis') }}</li>
          </ul>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.cookies.title') }}</h2>
          <p>{{ $t('cookiePolicy.cookies.content') }}</p>
          <ul>
            <li><strong>{{ $t('cookiePolicy.cookies.items.functional') }}</strong>: {{ $t('cookiePolicy.cookies.items.functionalDesc') }}</li>
            <li><strong>{{ $t('cookiePolicy.cookies.items.analytical') }}</strong>: {{ $t('cookiePolicy.cookies.items.analyticalDesc') }}</li>
          </ul>
          <p>{{ $t('cookiePolicy.cookies.browserSettings') }}</p>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.rights.title') }}</h2>
          <ul>
            <li>{{ $t('cookiePolicy.rights.items.access') }}</li>
            <li>{{ $t('cookiePolicy.rights.items.correction') }}</li>
            <li>{{ $t('cookiePolicy.rights.items.deletion') }}</li>
            <li>{{ $t('cookiePolicy.rights.items.objection') }}</li>
          </ul>
          <p>{{ $t('cookiePolicy.rights.contact') }}</p>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.dataSharing.title') }}</h2>
          <p>{{ $t('cookiePolicy.dataSharing.content') }}</p>
        </section>
        
        <section class="policy-section">
          <h2>{{ $t('cookiePolicy.retention.title') }}</h2>
          <p>{{ $t('cookiePolicy.retention.content') }}</p>
        </section>
        
        <section class="policy-section contact-section">
          <h2>{{ $t('cookiePolicy.contact.title') }}</h2>
          <p>{{ $t('cookiePolicy.contact.content') }}</p>
          <ul class="contact-details">
            <li><strong>{{ $t('cookiePolicy.contact.email') }}:</strong> info@fripole.com</li>
            <li><strong>{{ $t('cookiePolicy.contact.phone') }}:</strong> +31 123 456 789</li>
          </ul>
        </section>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'CookiePolicy',
    computed: {
      currentDate() {
        return new Date().toLocaleDateString('nl-NL', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }
  };
  </script>
  
  <style scoped>
  .cookie-policy {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
    color: #333;
    line-height: 1.6;
  }
  
  .container {
    max-width: 800px;
    margin: 0 auto;
  }
  
  h1 {
    font-size: 2.5rem;
    color: #000;
    margin-bottom: 10px;
  }
  
  .last-updated {
    color: #666;
    font-size: 0.9rem;
    margin-bottom: 40px;
  }
  
  .policy-section {
    margin-bottom: 40px;
  }
  
  h2 {
    font-size: 1.8rem;
    color: #000;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
  }
  
  p {
    margin-bottom: 15px;
  }
  
  ul {
    margin: 20px 0;
    padding-left: 20px;
  }
  
  li {
    margin-bottom: 10px;
  }
  
  .contact-section {
    background-color: #f9f9f9;
    padding: 30px;
    border-radius: 8px;
  }
  
  .contact-details {
    list-style: none;
    padding-left: 0;
  }
  
  .contact-details li {
    margin-bottom: 8px;
  }
  
  /* Dark mode */
  .dark-mode .cookie-policy {
    background-color: #121212;
    color: #e0e0e0;
  }
  
  .dark-mode h1,
  .dark-mode h2 {
    color: #fff;
  }
  
  .dark-mode .policy-section {
    border-color: #333;
  }
  
  .dark-mode .contact-section {
    background-color: #1e1e1e;
  }
  
  @media (max-width: 768px) {
    h1 {
      font-size: 2rem;
    }
    
    h2 {
      font-size: 1.5rem;
    }
    
    .cookie-policy {
      padding: 20px 15px;
    }
    
    .contact-section {
      padding: 20px;
    }
  }
  </style>