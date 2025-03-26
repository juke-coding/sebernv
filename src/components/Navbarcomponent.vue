<template>
    <nav class="navbar">
      <!-- Logo aan de linkerkant -->
      <div class="navbar-logo">
        <img src="../assets/logo.png" alt="Logo" /> 
      </div>
  
      <!-- Links en button aan de rechterkant -->
      <div class="navbar-links">
        <a href="#">Diensten</a>
        <a href="#">Tarieven</a>
        <a href="#">Contact</a>
        <button class="navbar-button" @click="handleKeuringAanvraag">
          Keuring <br>
          Aanvraag
        </button>
      </div>
    </nav>
  </template>
  
  <script>
  export default {
    name: "Navbar",
    methods: {
      handleKeuringAanvraag() {
        alert("Keuring aangevraagd!"); 
      },
    },
  };
  </script>
  
  <style scoped>

  body {
    margin: 0;
    font-family: Arial, sans-serif;
  }
  
  /* Navbar stijlen */
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;
    padding: 10px 100px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    font-weight: bold;
  }
  
  .navbar-logo img {
    height: 90px; /* Pas de hoogte van het logo aan */
  }
  
  .navbar-links {
    display: flex;
    align-items: center;
  }
  
  .navbar-links a {
    text-decoration: none;
    color: rgb(79, 79, 79);
    margin: 0 25px;
    font-size: 20px;
  }
  
  .navbar-button {
    color: black;
    padding: 10px 40px;
    border: solid black 1px;
    cursor: pointer;
    font-size: 16px;
    background-color: white;
    margin-left: 25px;
  }
  
 
  </style>