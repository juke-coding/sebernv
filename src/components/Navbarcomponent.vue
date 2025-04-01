<template>
  <nav class="navbar">
    <!-- Logo aan de linkerkant -->
    <div class="navbar-logo">
      <img src="../assets/logo.png" alt="Logo" /> 
    </div>

    <!-- Hamburger menu voor mobiel -->
    <button class="hamburger" @click="toggleMenu" aria-label="Menu">
      <span class="hamburger-icon">☰</span>
    </button>

    <!-- Links en button aan de rechterkant -->
    <div class="navbar-links" :class="{ 'active': menuActive }">
      <a href="/" @click="closeMenu">Diensten</a>
      <router-link to="/tarieven" @click="closeMenu">Tarieven</router-link>
      <a href="#" @click="closeMenu">Contact</a>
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
      this.closeMenu();
      alert("Keuring aangevraagd!"); 
    },
    toggleMenu() {
      this.menuActive = !this.menuActive;
    },
    closeMenu() {
      this.menuActive = false;
    }
  },
};
</script>

<style scoped>
/* Basisstijlen */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 10px 5%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
  position: relative;
  flex-wrap: wrap;
}

.navbar-logo img {
  height: 70px;
  width: auto;
  max-width: 100%;
  transition: height 0.3s ease;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 15px;
}

.navbar-links a {
  text-decoration: none;
  color: rgb(79, 79, 79);
  font-size: 18px;
  transition: color 0.3s ease;
}

.navbar-links a:hover {
  color: #000;
}

.navbar-button {
  color: black;
  padding: 8px 20px;
  border: solid black 1px;
  cursor: pointer;
  font-size: 16px;
  background-color: white;
  transition: all 0.3s ease;
  border-radius: 4px;
}

.navbar-button:hover {
  background-color: #f0f0f0;
}

/* Hamburger menu */
.hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 10px;
  z-index: 1001;
}

.hamburger-icon {
  display: block;
}

/* Responsieve aanpassingen */
@media (max-width: 992px) {
  .navbar {
    padding: 10px 3%;
  }
  
  .navbar-logo img {
    height: 60px;
  }
  
  .navbar-links {
    gap: 10px;
  }
  
  .navbar-links a {
    font-size: 16px;
  }
  
  .navbar-button {
    padding: 6px 15px;
  }
}

@media (max-width: 768px) {
  .hamburger {
    display: block;
  }
  
  .navbar-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 300px;
    height: 100vh;
    background-color: white;
    flex-direction: column;
    align-items: flex-start;
    padding: 80px 30px 30px;
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
    transition: right 0.3s ease;
    z-index: 1000;
    justify-content: flex-start;
    gap: 20px;
  }
  
  .navbar-links.active {
    right: 0;
  }
  
  .navbar-links a {
    margin: 0;
    font-size: 18px;
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .navbar-button {
    margin: 20px 0 0 0;
    width: 90%;
    text-align: center;
    padding: 12px;
  }

  .navbar-logo img {
    height: 55px;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 10px 15px;
  }

  .navbar-logo img {
    height: 50px;
  }

  .navbar-links {
    width: 85%;
  }
}

/* Animaties en toegankelijkheid */
.navbar-links a:focus,
.navbar-button:focus,
.hamburger:focus {
  outline: 2px solid #0056b3;
  outline-offset: 2px;
}

/* Donkere overlay wanneer menu open is */
.navbar-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.navbar-overlay.active {
  display: block;
}
</style>