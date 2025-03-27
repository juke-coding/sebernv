<template>
  <nav class="navbar">
    <!-- Logo aan de linkerkant -->
    <div class="navbar-logo">
      <img src="../assets/logo.png" alt="Logo" /> 
    </div>

    <!-- Hamburger menu voor mobiel -->
    <button class="hamburger" @click="toggleMenu">
      ☰
    </button>

    <!-- Links en button aan de rechterkant -->
    <div class="navbar-links" :class="{ 'active': menuActive }">
      <a href="/">Diensten</a>
      <router-link to="/tarieven">Tarieven</router-link>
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
  data() {
    return {
      menuActive: false
    };
  },
  methods: {
    handleKeuringAanvraag() {
      alert("Keuring aangevraagd!"); 
    },
    toggleMenu() {
      this.menuActive = !this.menuActive;
    }
  },
};
</script>

<style scoped>
body {
  margin: 0;
  font-family: "Public Sans Round"  , sans-serif;
}

/* Navbar stijlen */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 10px 5%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
  position: relative;
}

.navbar-logo img {
  height: 70px; /* Kleinere hoogte voor mobiel */
  max-width: 100%;
}

.navbar-links {
  display: flex;
  align-items: center;
}

.navbar-links a {
  text-decoration: none;
  color: rgb(79, 79, 79);
  margin: 0 15px;
  font-size: 18px;
}

.navbar-button {
  color: black;
  padding: 8px 20px;
  border: solid black 1px;
  cursor: pointer;
  font-size: 16px;
  background-color: white;
  margin-left: 15px;
  white-space: nowrap;
}

/* Hamburger menu (verborgen op desktop) */
.hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 10px;
}

/* Responsieve aanpassingen */
@media (max-width: 992px) {
  .navbar {
    padding: 10px 20px;
  }
  
  .navbar-logo img {
    height: 60px;
  }
  
  .navbar-links a {
    margin: 0 10px;
    font-size: 16px;
  }
  
  .navbar-button {
    padding: 6px 15px;
    margin-left: 10px;
  }
}

@media (max-width: 768px) {
  .hamburger {
    display: block;
  }
  
  .navbar-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: white;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    display: none;
  }
  
  .navbar-links.active {
    display: flex;
  }
  
  .navbar-links a {
    margin: 10px 0;
    font-size: 18px;
  }
  
  .navbar-button {
    margin: 10px 0 0 0;
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .navbar-logo img {
    height: 50px;
  }
}
</style> 