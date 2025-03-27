<template>
    <header class="header">
      <div class="header-content">
        <h1>Laat een deskundige jouw plaatsbeschrijving opstellen</h1>
        <p>ISnv is uw expert voor plaatsbeschrijvingen van huurovereenkomsten & werken</p>
        <button class="header-button" @click="handlePlaatsbeschrijvingAanvragen">
          PLAATSBESCHRIJVING AANGEVRAAGD ⭢
        </button>
      </div>
    </header>
  </template>
  
  <script>
  export default {
    name: "Header",
    methods: {
      handlePlaatsbeschrijvingAanvragen() {
        alert("Plaatsbeschrijving aangevraagd!"); 
      },
    },
  };
  </script>
  
  <style scoped>
  /* Header stijlen */
  .header {
    background-image: url("../assets/header-foto-1.png"); 
    background-size: cover;
    background-position: center;
    color: white;
    text-align: center;
    padding: 170px 20px; 
  }
  
  .header-content {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 40px;
    font-weight: bold;
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 30px;
  }
  
  .header-button {
    border: solid white 1px;
    padding: 15px 40px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    color: white;
    background-color: transparent;
    margin-top: 15px;
  }

  .header-button:hover {
    backdrop-filter: blur(10px); 
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }

  </style>