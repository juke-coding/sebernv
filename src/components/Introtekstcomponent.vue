<template>
  <div class="text-container">
    <p>{{ $t('introText.content') }}</p>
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
  color: #525252;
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

@media (min-width: 1400px) {
  p {
    font-size: 20px;
    width: 1100px;
  }
}

@media (min-width: 1600px) {
  p {
    font-size: 24px;
    width: 1300px;
  }
}

@media (min-width: 1800px) {
  p {
    font-size: 27px;
    width: 1500px;
    padding-left: 50px;
  }
}

</style>