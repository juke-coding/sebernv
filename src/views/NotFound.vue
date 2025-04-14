<template>
    <div class="not-found">
      <div class="container">
        <h1>404</h1>
        <h2>Pagina niet gevonden</h2>
        <p>De pagina die je zoekt bestaat niet of is verplaatst. Controleer de URL of ga terug naar de homepage.</p>
        <router-link to="/" class="home-link">Naar de homepage</router-link>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'NotFoundView',
    // Optioneel: voeg meta tags toe voor SEO
    metaInfo() {
      return {
        title: 'Pagina niet gevonden - 404',
        meta: [
          { name: 'description', content: 'De pagina die je zoekt is niet gevonden' }
        ]
      }
    }
  }
  </script>
  
  <style scoped>
  .not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 70vh;
    text-align: center;
    padding: 40px 20px;
    background-color: #fff;
    color: #333;
  }
  
  .container {
    max-width: 600px;
    margin: 0 auto;
  }
  
  h1 {
    font-size: 6rem;
    margin: 0;
    color: #000;
    line-height: 1;
    font-weight: 700;
  }
  
  h2 {
    font-size: 2rem;
    margin: 20px 0;
    color: #333;
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 30px;
    color: #555;
  }
  
  .home-link {
    display: inline-block;
    padding: 12px 30px;
    background-color: #000;
    color: #fff;
    text-decoration: none;
    border: 2px solid #000;
    border-radius: 4px;
    font-weight: bold;
    transition: all 0.3s ease;
  }
  
  .home-link:hover {
    background-color: transparent;
    color: #000;
  }
  
  /* Dark mode variant (optioneel) */
  .dark-mode .not-found {
    background-color: #121212;
  }
  
  .dark-mode h1,
  .dark-mode h2 {
    color: #fff;
  }
  
  .dark-mode p {
    color: #ccc;
  }
  
  .dark-mode .home-link {
    background-color: #fff;
    color: #000;
    border-color: #fff;
  }
  
  .dark-mode .home-link:hover {
    background-color: transparent;
    color: #fff;
  }
  </style>