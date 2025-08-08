<template>
  <!-- Template blijft exact hetzelfde -->
  <section class="plaatsbeschrijving-detail">
    <h2>{{ $t("detailedPlaceDescription.title") }}</h2>
    <p class="intro">{{ $t("detailedPlaceDescription.intro") }}</p>

    <div class="paragraphs-container">
      <p v-for="(paragraph, index) in $tm('detailedPlaceDescription.paragraphs')"
         :key="index"
         class="description-paragraph">
        {{ paragraph }}
      </p>
    </div>

    <p class="bold">
      {{ $t("detailedPlaceDescription.stepsIntro") }}
      <span class="link">{{ $t("detailedPlaceDescription.linkText") }}</span>
      {{ $t("detailedPlaceDescription.stepsOutro") }}
    </p>

    <ul class="steps">
      <li>{{ $t("detailedPlaceDescription.step1") }}</li>
      <li>{{ $t("detailedPlaceDescription.step2") }}</li>
    </ul>

    <p class="bold">
      {{ $t("detailedPlaceDescription.fastIntro") }}
      <span class="link">{{ $t("detailedPlaceDescription.fastLink") }}</span>
      {{ $t("detailedPlaceDescription.fastOutro") }}
    </p>

    <ul class="checklist">
      <li>{{ $t("detailedPlaceDescription.bullet1") }}</li>
      <li>{{ $t("detailedPlaceDescription.bullet2") }}</li>
      <li>{{ $t("detailedPlaceDescription.bullet3") }}</li>
    </ul>
  </section>
</template>

<script>
export default {
  name: "PlaatsbeschrijvingDetail",
};
</script>

<style scoped>
.plaatsbeschrijving-detail {
  max-width: 1100px;
  margin: auto;
  padding: 0 20px;
  color: #333;
}

h2 {
  font-size: 1.8rem;
  color: #687BE4;
  margin-bottom: 1rem;
}

.intro {
  font-size: 1.3rem;
  margin-bottom: 2rem;
  font-weight: 600;
}

.bold {
  font-weight: 600;
  margin-top: 3rem;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.link {
  color: #687BE4;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.steps,
.checklist {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-bottom: 2rem;
  font-size: 1.15rem;
}

.steps li,
.checklist li {
  margin-bottom: 0.6rem;
  font-weight: 500;
}

.paragraphs-container {
  margin: 30px 0;
  font-size: 1.25rem;
}

.description-paragraph {
  margin-bottom: 15px;
  line-height: 1.6;
}

.plaatsbeschrijving-detail > :first-child {
  margin-top: 5px;
}

.plaatsbeschrijving-detail > :last-child {
  margin-bottom: 5px;
}


@media (min-width: 1024px) {
  .plaatsbeschrijving-detail {
    max-width: 900px;
    padding: 0 40px;
  }

  h2 {
    font-size: 1.5rem;
  }

  .intro {
    font-size: 1.4rem;
  }

  .bold {
    font-size: 1.35rem;
  }

  .steps,
  .checklist {
    font-size: 1.2rem;
  }

  .paragraphs-container {
    font-size: 1.3rem;
  }
}

/* Responsieve aanpassingen voor grote schermen */
@media (min-width: 1200px) {
  .plaatsbeschrijving-detail {
    max-width: 910px;
    padding: 0 40px;
  }

  h2 {
    font-size: 1.7rem;
  }

  .intro {
    font-size: 1.3rem;
  }

  .bold {
    font-size: 1.35rem;
  }

  .steps,
  .checklist {
    font-size: 1.2rem;
  }

  .paragraphs-container {
    font-size: 1.3rem;
  }
}

@media (min-width: 1280px) {
  .plaatsbeschrijving-detail {
    max-width: 1100px;
    padding: 0 40px;
  }

  h2 {
    font-size: 1.85rem;
  }

  .intro {
    font-size: 1.4rem;
  }

  .bold {
    font-size: 1.35rem;
  }

  .steps,
  .checklist {
    font-size: 1.2rem;
  }

  .paragraphs-container {
    font-size: 1.3rem;
  }
}

@media (min-width: 1400px) {
  .plaatsbeschrijving-detail {
    max-width: 1100px;
  }

  h2 {
    font-size: 1.95rem;
  }

  .intro {
    font-size: 1.45rem;
  }

  .paragraphs-container {
    font-size: 1.35rem;
  }
}

@media (min-width: 1600px) {
  .plaatsbeschrijving-detail {
    max-width: 1300px;
    padding: 0 60px;
  }

  h2 {
    font-size: 2.2rem;
  }

  .intro {
    font-size: 1.5rem;
  }

  .bold {
    font-size: 1.4rem;
  }

  .steps,
  .checklist {
    font-size: 1.25rem;
  }

  .paragraphs-container {
    font-size: 1.4rem;
    margin: 40px 0;
  }

  .description-paragraph {
    margin-bottom: 20px;
  }
}

@media (min-width: 1800px) {
  .plaatsbeschrijving-detail {
    max-width: 1450px;
  }

  h2 {
    font-size: 2.3rem;
  }

  .intro {
    font-size: 1.6rem;
  }

  .paragraphs-container {
    font-size: 1.45rem;
  }
}
</style>