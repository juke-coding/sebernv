<template>
  <div class="services-container">
    <h2 class="services-title">Onze diensten</h2>
    <p class="services-description">Plaatsbeschrijvingen en online vastgoed marketing voor projectontwikkelaars</p>
    
    <div class="services-grid">
      <div class="service-item" v-for="(service, index) in services" :key="index">
        <div class="image-container">
          <img :src="service.image" :alt="service.title" class="service-image">
          <div class="caption-overlay">{{ service.title }}</div>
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
          title: 'Plaatsbeschrijving huur'
        },
        {
          image: 'src/assets/elegant-building-supervisor-talking-builders-outside.jpg', 
          title: 'Plaatsbeschrijving werken'
        },
        {
          image: 'src/assets/table-with-blueprints-hands-holding-pencils.jpg', 
          title: 'Online vastgoed marketing'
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
  font-size: clamp(1.5rem, 4vw, 2rem);
  margin-bottom: 1rem;
  color: #333;
}

.services-description {
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.5;
}

.services-grid {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
}

.service-item {
  flex: 1;
  position: relative;
  min-width: 0; /* Voorkomt overflow problemen */
}

.image-container {
  position: relative;
  height: 100%;
  aspect-ratio: 3/4; /* Behoudt verhouding van staande afbeeldingen */
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;

  display: block;
}

.caption-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: clamp(8px, 2vw, 12px);
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  font-weight: 500;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
}

/* Responsive aanpassingen */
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