<template>
  <div class="card" @click="$emit('toggle')">
    <div class="card-header">
      <h3 class="title">{{ title }}</h3>
      <span class="arrow" :class="{ open: isOpen }">▼</span>
    </div>
    <p class="subtitle" :style="subtitleStyle"><em>{{ subtitle }}</em></p>
    <transition name="expand" @enter="enter" @after-enter="afterEnter" @leave="leave">
      <div v-if="isOpen" class="card-body"><slot /></div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "ButtonCard",
  props: {
    title: String,
    subtitle: String,
    subtitleStyle: { type: Object, default: () => ({}) },
    isOpen: Boolean,
  },
  methods: {
    enter(el) {
      el.style.position = 'absolute';
      el.style.visibility = 'hidden';
      el.style.height = 'auto';
      const height = getComputedStyle(el).height;
      el.style.position = el.style.visibility = null;
      el.style.height = 0;
      getComputedStyle(el).height;
      requestAnimationFrame(() => el.style.height = height);
    },
    afterEnter(el) { el.style.height = 'auto' },
    leave(el) {
      el.style.height = getComputedStyle(el).height;
      getComputedStyle(el).height;
      requestAnimationFrame(() => el.style.height = 0);
    },
  },
};
</script>

<style scoped>
.card {
  width: 100%;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 6px;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.title {
  font-size: 1.1rem;
  font-weight: 500;
  color: #5269ea;
  margin: 0;
  width: 85%;
  line-height: 1.4;
}

.subtitle {
  margin-top: 10px;
  font-size: 0.95rem;
  color: #444;
  line-height: 1.5;
}

.arrow {
  font-size: 1.2em;
  color: #5269ea;
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  transform-origin: center;
}

.arrow.open {
  transform: rotate(180deg);
}

.card-body {
  font-size: 0.95rem;
  color: #333;
  line-height: 1.6;
  padding-top: 8px;
}

::v-deep(.expand-enter-active),
::v-deep(.expand-leave-active) {
  transition: height 0.4s ease-in-out;
  overflow: hidden;
}

::v-deep(.expand-enter),
::v-deep(.expand-leave-to) {
  height: 0 !important;
}

@media (min-width: 1200px) {
  .title {  /* Gebruik de class selector ipv h3 tag selector */
    font-size: 1.2rem; /* Iets subtieler dan 40px voor betere verhoudingen */
  }
  .subtitle{
    font-size: 1rem;
  }
}


@media (min-width: 1800px) {
  .title {
    font-size: 1.4rem;
  }

  .subtitle {
    font-size: 1.1em;
    white-space: normal; /* Sta normale line-breaks toe */
    overflow: visible; /* Zorg dat alle tekst zichtbaar is */
    min-width: 400px; /* Laat de card uitrekken voor de inhoud */
  }
}


@media (min-width: 2000px) {
  .title {
    font-size: 1.6rem;
  }

  .subtitle {
    font-size: 1.3em;
    white-space: normal; /* Sta normale line-breaks toe */
    overflow: visible; /* Zorg dat alle tekst zichtbaar is */
    min-width: 450px; /* Laat de card uitrekken voor de inhoud */
  }
}


</style>