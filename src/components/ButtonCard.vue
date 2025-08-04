<template>
  <div class="card" @click="$emit('toggle')">
    <div class="card-header">
      <h3 class="title">{{ title }}</h3>
      <span class="arrow" :class="{ open: isOpen }">▼</span>
    </div>
    <p class="subtitle" :style="subtitleStyle"><em>{{ subtitle }}</em></p>

    <transition
        name="expand"
        @enter="enter"
        @after-enter="afterEnter"
        @leave="leave"
    >
      <div v-if="isOpen" class="card-body">
        <slot />
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "ButtonCard",
  props: {
    title: String,
    subtitle: String,
    subtitleStyle: {
      type: Object,
      default: () => ({}),
    },
    isOpen: Boolean,
  },
  methods: {
    enter(element) {
      element.style.position = 'absolute';
      element.style.visibility = 'hidden';
      element.style.height = 'auto';

      const computedHeight = getComputedStyle(element).height;

      element.style.position = null;
      element.style.visibility = null;
      element.style.height = 0;

      // Trigger reflow
      getComputedStyle(element).height;

      requestAnimationFrame(() => {
        element.style.height = computedHeight;
      });
    },
    afterEnter(element) {
      element.style.height = 'auto';
    },
    leave(element) {
      element.style.height = getComputedStyle(element).height;

      // Trigger reflow
      getComputedStyle(element).height;

      requestAnimationFrame(() => {
        element.style.height = 0;
      });
    },
  },
};
</script>


<style scoped>
.card {
  width: 490px;
  background: white;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  padding: 25px 25px 8px;
  cursor: pointer;
  transition: box-shadow 0.2s ease;
  border-radius: 7px;
  align-self: flex-start;
  position: relative;
  overflow: hidden;
}

.card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.title {
  font-size: 1.18rem;
  font-weight: 500;
  color: #5269ea;
  margin: 0;
  width: 85%;
  line-height: 1.4;
}

.subtitle {
  margin-top: 15px;
  font-size: 1.05rem;
  color: #444;
  line-height: 1.6;
  transition: margin-bottom 0.3s ease;
}

.arrow {
  font-size: 1.2rem;
  color: #5269ea;
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  display: inline-block;
  transform-origin: center;
}

.arrow.open {
  transform: rotate(180deg);
}

.card-body {
  font-size: 1rem;
  color: #333;
  line-height: 1.7;
  padding-top: 1px;
  will-change: height;
}

/* Diep genestelde transition classes voor Vue's transition naam "expand" */
::v-deep(.expand-enter-active),
::v-deep(.expand-leave-active) {
  transition: height 0.4s ease-in-out;
  overflow: hidden;
}

::v-deep(.expand-enter),
::v-deep(.expand-leave-to) {
  height: 0 !important;
}
</style>
