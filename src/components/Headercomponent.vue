<template>
  <header class="header">
    <div class="header-content">
      <h1>{{ $t('header.title') }}</h1>
      <p>{{ $t('header.subtitle') }}</p>

      <button class="header-button1" @click.prevent="scrollToSection('diensten')">
        {{ $t('header.buttonText1') }}
      </button>

      <button class="header-button" @click="showOfferteForm = true">
        {{ $t('header.buttonText') }} &gt;
      </button>

      <AanvraagOfferteComponent
          :showModal="showOfferteForm"
          @close="showOfferteForm = false"
      />
    </div>
  </header>
</template>

<script>
import AanvraagOfferteComponent from "@/components/AanvraagOfferteComponent.vue";

export default {
  name: "Header",
  components: {
    AanvraagOfferteComponent,
  },
  data() {
    return {
      showOfferteForm: false,
    };
  },
  methods: {
    scrollToSection(sectionId) {
      if (this.$route.path !== "/") {
        this.$router.push("/").then(() => {
          setTimeout(() => {
            this.smoothScroll(sectionId);
          }, 300);
        });
      } else {
        this.smoothScroll(sectionId);
      }
    },
    smoothScroll(sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    },
  },
};
</script>

<style scoped>
/* Algemene header styling */
.header {
  background-image: url("../assets/header-foto-1.png");
  background-size: cover;
  background-position: center;
  color: white;
  text-align: center;
  padding: 180px 20px;
  position: relative;
}

/* Inhoud van de header */
.header-content {
  max-width: 2000px;
  margin: 0 auto;
}

/* Titel */
h1 {
  font-size: 2.4rem;
  font-weight: 700;
  margin-bottom: 25px;
  line-height: 1.2;
}

/* Ondertitel */
p {
  font-size: 1.6rem;
  font-weight: 400;
  margin-bottom: 40px;
  color: #f0f0f0;
}

/* Knop gemeenschappelijk */
.header-button,
.header-button1 {
  font-family: inherit;
  border-radius: 5px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 10px;
  border: none;
  min-width: 160px;
}

/* Linkerknop (donkerblauw) */
.header-button1 {
  background-color: #687BE4;
  color: white;
  padding: 14px 20px;
}

/* Rechterknop (lichtblauw met rand) */
.header-button {
  background-color: white;
  color: #687BE4;
  padding: 14px 20px;
}

/* Hover-effecten */
.header-button1:hover {
  background-color: #3f51b5;
}

.header-button:hover {
  background-color: rgba(255, 255, 255, 0.9);
  color: #3f51b5;
}

/* Responsief voor mobiel */
@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }

  p {
    font-size: 1rem;
  }

  .header-button,
  .header-button1 {
    width: 100%;
    margin-top: 10px;
    font-size: 1rem;
    padding: 12px 15px;
    min-width: unset;
  }
}

/* Responsieve aanpassingen voor grotere schermen */
@media (min-width: 1200px) {
  .header {
    padding: 150px 20px;
  }

  h1 {
    font-size: 2.1rem;
  }

  p {
    font-size: 1.3rem;
  }

  .header-button,
  .header-button1 {
    font-size: 1.1rem;
    padding: 12px 18px;
    min-width: 130px;
  }
}

@media (min-width: 1400px) {
  .header {
    padding: 180px 20px;
  }

  h1 {
    font-size: 2.3rem;
  }

  p {
    font-size: 1.5rem;
  }

  .header-button,
  .header-button1 {
    font-size: 1.15rem;
    padding: 13px 20px;
    min-width: 140px;
  }
}

@media (min-width: 1600px) {
  .header {
    padding: 210px 20px;
  }

  h1 {
    font-size: 2.5rem;
  }

  p {
    font-size: 1.7rem;
  }

  .header-button,
  .header-button1 {
    font-size: 1.2rem;
    padding: 14px 22px;
    min-width: 150px;
    margin: 10px;
  }
}

@media (min-width: 1800px) {
  .header {
    padding: 250px 20px;
  }

  h1 {
    font-size: 2.8rem;
  }

  p {
    font-size: 1.9rem;
  }

  .header-button,
  .header-button1 {
    font-size: 1.25rem;
    padding: 15px 24px;
    min-width: 160px;
    margin: 10px;
  }
}

@media (min-width: 2000px) {
  .header {
    padding: 280px 20px;
  }

  h1 {
    font-size: 3.2rem;
  }

  p {
    font-size: 2.1rem;
  }

  .header-button,
  .header-button1 {
    font-size: 1.3rem;
    padding: 16px 26px;
    min-width: 170px;
    margin: 12px;
  }
}
</style>