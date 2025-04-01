<template>
  <div class="text-container">
    <p>Bent u van plan te huren of te verhuren? Dan is een plaatsbeschrijving vereist: een nauwkeurige schriftelijke weergave van de staat van de woning of het appartement. Dit is verplicht voor huurwoningen, terwijl het bij bouwwerken of de verkoop van een woning optioneel is.</p>
  </div>
</template>

<style scoped>
.text-container {
  display: flex;
  justify-content: center;
  width: 100%;
  font-weight: lighter;
}

p {
  color: #444;
  width: 1100px;
  max-width: 90%;
  font-size: 20px;
  margin: 0 auto;
  padding-top: 45px;
  line-height: 1.6;
}

@media (max-width: 1200px) {
  p {
    width: 90%;
    max-width: 900px;
  }
}

@media (max-width: 992px) {
  p {
    font-size: 18px;
    padding-top: 40px;
  }
}

@media (max-width: 768px) {
  p {
    font-size: 17px;
    padding-top: 35px;
    width: 95%;
  }
}

@media (max-width: 576px) {
  p {
    font-size: 16px;
    padding-top: 30px;
    line-height: 1.7;
  }
}
</style>