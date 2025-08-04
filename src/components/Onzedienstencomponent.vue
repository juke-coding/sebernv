<template>
  <div class="services-container">
    <h2 class="services-title">{{ $t('services.title') }}</h2>
    <p class="services-description">{{ $t('services.description') }}</p>
    
    <div class="services-grid">
      <div class="service-item" v-for="(service, index) in services" :key="index">
        <div class="image-container">
          <img :src="service.image" :alt="$t(service.altKey)" class="service-image">
          <div class="caption-overlay">{{ $t(service.titleKey) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OurServices',
  data() {
    return {
      services: [
        {
          image: 'src/assets/hand-holding-key-outdoors.jpg',
          titleKey: 'services.items.rental.title',
          altKey: 'services.items.rental.alt'
        },
        {
          image: 'src/assets/elegant-building-supervisor-talking-builders-outside.jpg',
          titleKey: 'services.items.construction.title',
          altKey: 'services.items.construction.alt'
        },
        {
          image: 'src/assets/table-with-blueprints-hands-holding-pencils.jpg',
          titleKey: 'services.items.marketing.title',
          altKey: 'services.items.marketing.alt'
        }
      ]
    }
  }
}
</script>

<style scoped>
.services-container {
  text-align: center;
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.services-title {
  font-size: clamp(2rem, 2.4vw, 5rem); /* Groter gemaakt */
  margin-bottom: 1rem;
  color: #687BE4;
  font-weight: 700; /* Dikker */
}

.services-description {
  font-size: clamp(1.1rem, 1.5vw, 2rem); /* Groter gemaakt */
  color: #555;
  margin-bottom: 3rem;
  line-height: 1.6;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.services-grid {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
}

.service-item {
  flex: 1;
  position: relative;
  min-width: 0; 
}

.image-container {
  position: relative;
  height: 100%;
  aspect-ratio: 2.6/4;
  overflow: hidden; /* Zorgt dat ingezoomde afbeelding niet uit container steekt */
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease; /* Zachte overgang bij hover */
}

.image-container:hover .service-image {
  transform: scale(1.05); /* Inzoomen bij hover */
}


.caption-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgb(104, 123, 228, 75%);
  color: white;
  padding: clamp(8px, 2vw, 12px);
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  font-weight: 500;
}

@media (max-width: 1024px) {
  .services-grid {
    gap: 1rem;
  }
  
  .caption-overlay {
    font-size: 0.95rem;
  }
}

@media (max-width: 768px) {
  .services-grid {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .service-item {
    margin-bottom: 0;
  }
  
  .image-container {
    aspect-ratio: 16/9; /* Landscape verhouding op mobiel */
  }
}

@media (max-width: 480px) {
  .services-container {
    padding: 1.5rem 0.5rem;
  }
  
  .services-description {
    padding: 0 0.5rem;
  }
  
  .caption-overlay {
    font-size: 0.85rem;
    padding: 8px;
  }
}
</style>