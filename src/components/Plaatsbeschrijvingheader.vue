<template>
    <div class="offerte-aanvraag">
      <div class="offerte-content">
        <h2>Plaatsbeschrijving op maat – snel en nauwkeurig.</h2>
        <p>Benieuwd naar de kosten? Vraag nu een vrijblijvende offerte aan!</p>
        <button class="offerte-button"><span id="kleuroffertetekst">Gratis offerte aanvragen</span></button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'OfferteAanvraag'
  }
  </script>
  
  <style lang="scss" scoped>
  
  .offerte-aanvraag {
    background-color: #a8a7a7;
    padding: 0 20px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 280px;
  
    .offerte-content {
      max-width: 900px;
      margin: 0 auto;
  
      h2 {
        font-size: 28px;
        color: #ffffff;
        margin-bottom: 20px;
        font-weight: 600;
        line-height: 1.3;
      }
  
      p {
        font-size: 25px;
        color: #ffffff;
        margin-bottom: 30px;
        line-height: 1.5;
      }
  
      .offerte-button {
        background-color: #ffffff;
        color: white;
        border: none;
        padding: 15px 15px;
        font-size: 15px;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s ease;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 10px;
  
        &:hover {
          background-color: #4d9be8;
        }
      }
    }
  }
  
  #kleuroffertetekst{
    color: #444444;
    font-weight: lighter;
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