<template>
  <section class="button-card-section">
    <div class="card-grid">
      <ButtonCard
          v-for="(item, index) in detailedItems"
          :key="index"
          :title="item.title"
          :subtitle="item.subtitle"
          :subtitleStyle="item.subtitleStyle"
          :isOpen="openIndex === index"
          @toggle="handleToggle(index)"
      >
        <p>{{ item.content }}</p>
      </ButtonCard>
    </div>
  </section>
</template>

<script>
import ButtonCard from "@/components/ButtonCard.vue";

export default {
  name: "ButtonCardGroup",
  components: {
    ButtonCard,
  },
  data() {
    return {
      openIndex: null,
    };
  },
  computed: {
    detailedItems() {
      return this.$tm("detailedServices.items") || [];
    },
  },
  methods: {
    handleToggle(index) {
      this.openIndex = this.openIndex === index ? null : index;
    },
  },
};
</script>

<style scoped>
.button-card-section {
  padding: 4vw;
  max-width: 800px;
  margin: 0 auto;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  /* FIX: Voorkom grid items van repositioneren */
  grid-auto-rows: min-content;
  align-items: start;
}

@media (max-width: 768px) {
  .button-card-section {
    padding: 30px 40px;
  }
}

@media (min-width: 1024px) {
  .button-card-section {
    max-width: 910px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }
}

@media (min-width: 1200px) {
  .button-card-section {
    max-width: 910px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }
}

@media (min-width: 1280px) {
  .button-card-section {
    max-width: 1100px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }
}

@media (min-width: 1400px) {
  .button-card-section {
    max-width: 1130px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(550px, 1fr));
  }
}

@media (min-width: 1600px) {
  .button-card-section {
    max-width: 1300px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
  }
}

@media (min-width: 1800px) {
  .button-card-section {
    max-width: 1450px;
  }
  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(650px, 1fr));
  }
}
</style>