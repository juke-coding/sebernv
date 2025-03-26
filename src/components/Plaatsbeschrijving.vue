<template>
    <div class="plaatsbeschrijving">
      <div class="header" @click="toggleContent">
        <h2>
          Het belang van een plaatsbeschrijving bij
          <a href="#">huur en werken</a>
        </h2>
        <span :class="{ open: isOpen }">&#9662;</span>
      </div>
      <div v-if="isOpen" class="content">
        <p>
          Een plaatsbeschrijving is verplicht voor alle huurcontracten die sinds 18 mei 2007
          worden opgemaakt, behalve voor pachtovereenkomsten voor boerderijen en landbouwgronden.
        </p>
        <p>
          Een gedetailleerde beschrijving van de huurwoning geeft aan - zowel aan het begin als op
          het einde van het huurcontract - wie verantwoordelijk is voor eventuele schade wie zal
          moeten vergoeden.
        </p>
        <p>
          De tegenstelbare plaatsbeschrijving geeft je als eigenaar; maar ook als huurder bescherming
          over de staat van de woning. De eventuele gebreken kunnen aan het licht komen voor of in
          de loop van de duur van het huurcontract.
        </p>
        <p>
          Bij het opmaken van een plaatsbeschrijf moeten eigenaar en huurder of een vertegenwoordiger
          aanwezig zijn. Ze moeten ook door beiden ondertekend worden. De kosten hiervan kunnen
          tussen eigenaar en huurder afgesproken worden.
        </p>
        <p>
          Bij de registratie van het huurcontract moet de plaatsbeschrijving aan het huurcontract
          worden toegevoegd.
        </p>
        <p>
          Alle wijzigingen die er aan de woning worden aangebracht, kunnen vastgelegd worden in een
          “aanhangsel”; deze wordt dan aan de plaatsbeschrijving toegevoegd.
        </p>
        <p>
          Bij einde van het huurcontract moet je woning in zijn toestand waarin het zich bevond bij
          begin van het huurcontract.
        </p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        isOpen: false,
      };
    },
    methods: {
      toggleContent() {
        this.isOpen = !this.isOpen;
      },
    },
  };
  </script>
  
  <style lang="scss" scoped>
  
  .plaatsbeschrijving {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center; // Centreert de child items (header, content)
    background-color: #F2F2F2;
    padding: 20px 0; // Voeg wat padding toe voor ruimte
    margin-top: 50px;
  
    .header {
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap; // Voor responsiveness
  
      h2 {
        font-size: 24px;
        font-weight: normal;
        color: #444444;
        text-align: center; // Zorg dat de titel gecentreerd is
        margin: 0 10px; // Voeg wat marge toe rond de tekst
      }
  
      a {
        color: #67adf1;
        text-decoration: none;
        font-weight: bold;
      }
    }
  
    .content {
      width: 100%;
      max-width: 1250px; // Zelfde max-width als de parent
      padding: 0 20px; // Voeg padding toe voor betere leesbaarheid
      font-size: 18px;
      line-height: 1.6;
  
      p {
        text-align: left; // Of 'justify' als je uitvulling wilt
        font-size: 22px;
        color: #444444;
        margin: 15px 0; // Voeg wat ruimte tussen paragrafen toe
      }
    }
  
    span {
      transition: transform 0.3s ease;
      margin-left: 10px; // Voeg wat ruimte toe tussen tekst en pijl
    }
  }
  
  </style>