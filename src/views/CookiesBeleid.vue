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
            <li><strong>{{ $t('cookiePolicy.contact.email') }}:</strong> immoseber@yahoo.com</li>
            <li><strong>{{ $t('cookiePolicy.contact.phone') }}:</strong> +32 (0)470 08 60 73</li>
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
    padding: 60px 20px;
    color: #333;
    line-height: 1.8;
  }

  .container {
    max-width: 850px;
    margin: 0 auto;
  }

  h1 {
    font-size: 2.8rem;
    color: #111;
    margin-bottom: 10px;
    font-weight: 700;
    text-align: center;
  }

  .last-updated {
    color: #888;
    font-size: 0.95rem;
    margin-bottom: 50px;
    text-align: center;
  }

  .policy-section {
    margin-bottom: 50px;
    padding-bottom: 30px;
    border-bottom: 1px solid #eee;
  }

  h2 {
    font-size: 1.8rem;
    color: #222;
    margin-bottom: 20px;
    font-weight: 600;
  }

  p {
    font-size: 1.05rem;
    margin-bottom: 15px;
  }

  ul {
    margin: 15px 0 0 0;
    padding-left: 25px;
  }

  li {
    margin-bottom: 10px;
    font-size: 1rem;
    line-height: 1.6;
    position: relative;
  }

  li::marker {
    color: #666;
  }

  .contact-section {
    background-color: #f5f5f5;
    padding: 35px;
    border-radius: 10px;
    border: 1px solid #e2e2e2;
  }

  .contact-details {
    list-style: none;
    padding-left: 0;
    margin-top: 10px;
  }

  .contact-details li {
    margin-bottom: 10px;
    font-size: 1rem;
  }

  .contact-details strong {
    display: inline-block;
    width: 90px;
    color: #000;
  }

  /* Hover effect voor lijstitems met sterke titels */
  .contact-details li:hover {
    color: #000;
    background-color: #ececec;
    padding: 5px 10px;
    border-radius: 5px;
    transition: all 0.3s ease;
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
    border-color: #333;
  }

  .dark-mode .contact-details li:hover {
    background-color: #2a2a2a;
  }

  /* Responsive */
  @media (max-width: 768px) {
    h1 {
      font-size: 2.2rem;
    }

    h2 {
      font-size: 1.5rem;
    }

    .cookie-policy {
      padding: 30px 15px;
    }

    .contact-section {
      padding: 25px;
    }

    .contact-details strong {
      width: auto;
      display: block;
      margin-bottom: 5px;
    }
  }

  </style>