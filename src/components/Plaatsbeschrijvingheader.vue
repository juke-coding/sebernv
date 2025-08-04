<template>
  <div class="offerte-aanvraag">
    <div class="offerte-content">
      <h2>{{ $t('quote.customTitle') }}</h2>
      <p>{{ $t('quote.subtitle') }}</p>

      <button class="offerte-button" @click="showOfferteForm = true">
        <span id="kleuroffertetekst">{{ $t('quote.buttonText') }}</span>
      </button>

      <AanvraagOfferteComponent
          :showModal="showOfferteForm"
          @close="showOfferteForm = false"
      />
    </div>
  </div>
</template>

<script>
import AanvraagOfferteComponent from "@/components/AanvraagOfferteComponent.vue";

export default {
  name: 'OfferteAanvraag',
  components: {
    AanvraagOfferteComponent
  },
  data() {
    return {
      showOfferteForm: false
    };
  }
};
</script>

<style lang="scss" scoped>
.offerte-aanvraag {
  background-color: #687BE4;
  padding: 0 20px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 280px;
  margin-top: 50px;
  margin-bottom: 50px;


  .offerte-content {
    max-width: 900px;
    margin: 0 auto;

    h2 {
      font-size: 2.1rem;
      color: #ffffff;
      margin-bottom: 20px;
      margin-top: 0;
      font-weight: 900;
      line-height: 1.3;
    }

    p {
      font-size: 1.5rem;
      color: #ffffff;
      margin-bottom: 30px;
      line-height: 1.5;
    }

    .offerte-button {
      background-color: #ffffff;
      color: #808eda;
      border: none;
      padding: 15px 10px;
      font-size: 15px;
      cursor: pointer;
      transition: background-color 0.3s ease;
      font-weight: 600;
      letter-spacing: 1px;
      margin-top: 10px;
      border-radius: 4px;
      font-family: inherit;

      &:hover {
        background-color: #808eda;
        color: white;
      }
    }
  }
}

/* Responsive aanpassingen */
@media (max-width: 768px) {
  .offerte-aanvraag {
    padding: 40px 15px;
    min-height: auto;

    .offerte-content {
      h2 {
        font-size: 26px;
      }

      p {
        font-size: 18px;
      }

      .offerte-button {
        padding: 12px 25px;
        font-size: 16px;
      }
    }
  }
}
</style>
