<template>
  <div class="services-container">
    <h2 class="services-title">{{ $t('services.title') }}</h2>
    <p class="services-description">{{ $t('services.description') }}</p>

    <div class="services-grid">
      <div class="service-item" v-for="(service, index) in services" :key="index">
        <div class="image-container">
          <img :src="service.image" :alt="$t(service.altKey)" class="service-image" />
          <div class="caption-overlay">{{ $t(service.titleKey) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'

// SEO meta tags
useHead({
  title: 'Onze Diensten | Immo Seber nv',
  meta: [
    {
      name: 'description',
      content: 'Ontdek de professionele diensten van Immo Seber nv: vastgoedverhuur, bouwprojecten en marketingoplossingen. Persoonlijke begeleiding en kwaliteit verzekerd.'
    },
    {
      name: 'keywords',
      content: 'diensten, vastgoedverhuur, bouwprojecten, marketing, Immo Seber, Diest, plaatsbeschrijving'
    },
    { property: 'og:title', content: 'Onze Diensten | Immo Seber nv' },
    { property: 'og:description', content: 'Bekijk de uitgebreide diensten van Immo Seber nv: verhuur, bouwprojecten en marketing met persoonlijke begeleiding.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: '/social-preview-services.jpg' },
    { property: 'og:url', content: 'https://www.immoseber.be/diensten' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.immoseber.be/diensten' }
  ]
})

// Services data
const services = [
  {
    image: new URL('@/assets/hand-holding-key-outdoors.jpg', import.meta.url).href,
    titleKey: 'services.items.rental.title',
    alt: 'Vastgoedverhuur diensten Immo Seber - Professionele verhuur van appartementen en panden in Diest'
  },
  {
    image: new URL('@/assets/FotoIsabelleDeur.jpg', import.meta.url).href,
    titleKey: 'services.items.construction.title',
    alt: 'Bouwprojecten en plaatsbeschrijvingen Diest - Professionele opmetingen en expertise door Immo Seber'
  },
  {
    image: new URL('@/assets/table-with-blueprints-hands-holding-pencils.jpg', import.meta.url).href,
    titleKey: 'services.items.marketing.title',
    alt: 'Marketing en vastgoedadvies - Strategische begeleiding voor vastgoed in Diest en omgeving'
  }
]
</script>

<style scoped>
.services-container {
  text-align: center;
  padding: 3rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.services-title {
  font-size: 2.2rem;
  margin-bottom: 1.2rem;
  color: #687be4;
  font-weight: 700;
}

.services-description {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 3rem;
  line-height: 1.6;
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}

.services-grid {
  display: flex;
  justify-content: center;
  gap: 1.8rem;
}

.service-item {
  flex: 1;
  max-width: 350px;
  position: relative;
  min-width: 0;
}

.image-container {
  position: relative;
  height: 100%;
  aspect-ratio: 2.6/4;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.image-container:hover .service-image {
  transform: scale(1.05);
}

.caption-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(104, 123, 228, 0.85);
  color: white;
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Responsieve aanpassingen */

@media (min-width: 1200px) {
  .services-container {
    max-width: 1080px;
    padding: 3.5rem 2rem;
  }

  .services-title {
    font-size: 2.2rem;
  }

  .services-description {
    font-size: 1.3rem;
    max-width: 1100px;
  }

  .services-grid {
    gap: 2.2rem;
  }

  .service-item {
    max-width: 380px;
  }

  .caption-overlay {
    font-size: 1.2rem;
  }
}

@media (min-width: 1400px) {
  .services-container {
    max-width: 1100px;
    padding: 3.5rem 2rem;
  }

  .services-title {
    font-size: 2.5rem;
  }

  .services-description {
    font-size: 1.3rem;
    max-width: 1100px;
  }

  .services-grid {
    gap: 2.2rem;
  }

  .service-item {
    max-width: 380px;
  }

  .caption-overlay {
    font-size: 1.2rem;
  }
}

@media (min-width: 1600px) {
  .services-container {
    max-width: 1400px;
    padding: 4rem 2rem;
  }

  .services-title {
    font-size: 2.8rem;
  }

  .services-description {
    font-size: 1.4rem;
    max-width: 1200px;
  }

  .service-item {
    max-width: 400px;
  }

  .caption-overlay {
    font-size: 1.3rem;
    padding: 1.2rem;
  }
}

@media (min-width: 1800px) {
  .services-container {
    max-width: 1450px;
    padding: 5rem 3rem;
  }

  .services-title {
    font-size: 3.2rem;
    margin-bottom: 2.2rem;
  }

  .services-description {
    font-size: 1.6rem;
    max-width: 1400px;
    margin-bottom: 5.5rem;
    line-height: 1.7;
  }

  .services-grid {
    gap: 3.5rem;
  }

  .service-item {
    max-width: 480px;
  }


  .caption-overlay {
    font-size: 1.5rem;
    padding: 1.5rem;
  }
}

@media (max-width: 1024px) {
  .services-grid {
    gap: 1.5rem;
  }

  .caption-overlay {
    font-size: 1rem;
    padding: 0.9rem;
  }
}

@media (max-width: 768px) {
  .services-container {
    padding: 2rem 1rem;
    max-width: 100%;
  }

  .services-title {
    font-size: 2rem;
  }

  .services-description {
    font-size: 1.1rem;
    margin-bottom: 2.5rem;
  }

  .services-grid {
    flex-direction: column;
    align-items: center;
    gap: 1.8rem;
  }

  .service-item {
    max-width: 450px;
    width: 100%;
  }

  .image-container {
    aspect-ratio: 16/9;
  }
}

@media (max-width: 480px) {
  .services-container {
    padding: 1.5rem 0.8rem;
  }

  .services-title {
    font-size: 1.8rem;
  }

  .services-description {
    font-size: 1rem;
    padding: 0 0.5rem;
  }

  .caption-overlay {
    font-size: 0.9rem;
    padding: 0.8rem;
  }
}
</style>