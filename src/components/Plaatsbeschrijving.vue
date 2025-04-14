<template>
  <div class="plaatsbeschrijving">
    <div class="header" @click="toggleContent">
      <h2>
        {{ $t('placeDescription.titleBeforeLink') }}
        <a href="#">{{ $t('placeDescription.linkText') }}</a>
      </h2>
      <span :class="{ open: isOpen }">&#9662;</span>
    </div>
    <div v-if="isOpen" class="content">
      <p>{{ $t('placeDescription.paragraph1') }}</p>
      <p>{{ $t('placeDescription.paragraph2') }}</p>
      <p>{{ $t('placeDescription.paragraph3') }}</p>
      <p>{{ $t('placeDescription.paragraph4') }}</p>
      <p>{{ $t('placeDescription.paragraph5') }}</p>
      <p>{{ $t('placeDescription.paragraph6') }}</p>
      <p>{{ $t('placeDescription.paragraph7') }}</p>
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
  align-items: center;
  background-color: #F2F2F2;
  padding: 20px 0;
  margin-top: 50px;

  .header {
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    cursor: pointer;
    width: 100%;
    max-width: 1250px;

    h2 {
      font-size: 24px;
      font-weight: normal;
      color: #444444;
      text-align: center;
      margin: 0 10px;
    }

    a {
      color: #363636;
      text-decoration: none;
      font-weight: bold;
    }

    span {
      transition: transform 0.3s ease;
      margin-left: 10px;
      font-size: 24px;
      display: inline-block;

      &.open {
        transform: rotate(180deg);
      }
    }
  }

  .content {
    width: 100%;
    max-width: 1250px;
    padding: 0 20px;
    font-size: 18px;
    line-height: 1.6;

    p {
      text-align: left;
      font-size: 22px;
      color: #444444;
      margin: 15px 0;
    }
  }
}

/* Responsieve aanpassingen */
@media (max-width: 1200px) {
  .plaatsbeschrijving {
    .header h2 {
      font-size: 22px;
    }
    
    .content p {
      font-size: 20px;
    }
  }
}

@media (max-width: 992px) {
  .plaatsbeschrijving {
    margin-top: 40px;
    
    .header h2 {
      font-size: 20px;
    }
    
    .content {
      padding: 0 30px;
      
      p {
        font-size: 18px;
      }
    }
  }
}

@media (max-width: 768px) {
  .plaatsbeschrijving {
    margin-top: 30px;
    padding: 15px 0;
    
    .header {
      padding: 15px;
      
      h2 {
        font-size: 18px;
        margin: 0 8px;
      }
      
      span {
        font-size: 20px;
        margin-left: 8px;
      }
    }
    
    .content {
      padding: 0 20px;
      
      p {
        font-size: 16px;
        line-height: 1.7;
        margin: 12px 0;
      }
    }
  }
}

@media (max-width: 576px) {
  .plaatsbeschrijving {
    margin-top: 25px;
    padding: 10px 0;
    
    .header {
      flex-direction: column;
      padding: 15px 10px;
      
      h2 {
        font-size: 16px;
        margin-bottom: 8px;
      }
      
      span {
        font-size: 18px;
        margin-left: 0;
      }
    }
    
    .content {
      padding: 0 15px;
      
      p {
        font-size: 15px;
        line-height: 1.8;
      }
    }
  }
}
</style>