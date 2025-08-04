<!-- src/components/ButtonCardGroup.vue -->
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
      openIndex: null, // 👈 Nieuw: houdt bij welke kaart open is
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
  padding: 60px;
  max-width: 1200px;
  margin: 0 auto;
}


.card-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
}

@media (max-width: 768px) {
  .card-grid {
    flex-direction: column;
    align-items: center;
  }
}

</style>
