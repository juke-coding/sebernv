<template>
  <div class="test" style="height: 500px; background: red; color: white;">
    <h1>TEST CONTACT FORM</h1>
    <button @click="test">Test Method</button>
  </div>
</template>

<script>
export default {
  methods: {
    test() {
      alert('Component werkt!');
      console.log('Environment vars:', {
        service: process.env.VUE_APP_EMAILJS_SERVICE_ID,
        template: process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
        key: process.env.VUE_APP_EMAILJS_PUBLIC_KEY
      });
    }
  }
}
</script>