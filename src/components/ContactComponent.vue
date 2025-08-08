<template>
  <div class="contact-container" :class="{ 'loading': isLoading }">
    <!-- Loading overlay -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="loader"></div>
    </div>

    <div class="contact-info">
      <h1>{{ safeTranslate('contact.title') }}</h1>
      <p>{{ safeTranslate('contact.subtitle') }}</p>

      <div class="contact-details">
        <p>{{ safeTranslate('contact.addressLabel') }}</p>
        <p>{{ safeTranslate('contact.street') }}</p>
        <p>{{ safeTranslate('contact.city') }}</p>
        <p>{{ safeTranslate('contact.country') }}</p>
      </div>
      <div class="contact-details1">
        <p>{{ safeTranslate('contact.email') }}</p>
        <p>{{ safeTranslate('contact.phone') }}</p>
      </div>
    </div>

    <div class="contact-form">
      <form @submit.prevent="sendEmail">
        <div class="form-row">
          <div class="form-group">
            <label for="name">{{ safeTranslate('contactForm.firstName') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="text" id="name" v-model="formData.name" required>
              <div class="input-line"></div>
            </div>
          </div>
          <div class="form-group">
            <label for="lastname">{{ safeTranslate('contactForm.lastName') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="text" id="lastname" v-model="formData.lastname" required>
              <div class="input-line"></div>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="email">{{ safeTranslate('contactForm.email') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="email" id="email" v-model="formData.email" required>
              <div class="input-line"></div>
            </div>
          </div>
          <div class="form-group">
            <label for="phone">{{ safeTranslate('contactForm.phone') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="tel" id="phone" v-model="formData.phone" required>
              <div class="input-line"></div>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="address">{{ safeTranslate('contactForm.address') }}</label>
          <div class="input-wrapper">
            <input type="text" id="address" v-model="formData.address">
            <div class="input-line"></div>
          </div>
        </div>

        <div class="form-group">
          <label for="subject">{{ safeTranslate('contactForm.subject') }}</label>
          <div class="input-wrapper">
            <input type="text" id="subject" v-model="formData.subject">
            <div class="input-line"></div>
          </div>
        </div>

        <div class="form-group">
          <label for="message">{{ safeTranslate('contactForm.message') }}</label>
          <div class="input-wrapper">
            <textarea id="message" v-model="formData.message" class="fixed-textarea"></textarea>
            <div class="input-line"></div>
          </div>
        </div>

        <button type="submit" class="submit-btn" :disabled="isLoading">
          {{ isLoading ? safeTranslate('contactForm.sending') : safeTranslate('contactForm.submitButton') }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import emailjs from '@emailjs/browser';

export default {
  name: 'ContactComponent',
  data() {
    return {
      formData: {
        name: '',
        lastname: '',
        email: '',
        phone: '',
        address: '',
        subject: '',
        message: ''
      },
      isLoading: false,
      hasError: false
    };
  },
  methods: {
    safeTranslate(key) {
      try {
        return this.$t(key) || key;
      } catch {
        return key;
      }
    },

    async sendEmail() {
      this.isLoading = true;
      this.hasError = false;

      try {
        const templateParams = {
          name: this.formData.name,
          lastname: this.formData.lastname,
          email: this.formData.email,
          phone: this.formData.phone,
          address: this.formData.address,
          subject: this.formData.subject,
          message: this.formData.message
        };

        if (!this.validateForm()) {
          return;
        }

        const response = await emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_l2ljj4f',
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_v6k6vx4',
            templateParams,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'RHYx2vJiXKjoxS_81'
        );

        if (response.status === 200) {
          this.showSuccess();
          this.resetForm();
        }
      } catch (error) {
        console.error('EmailJS error:', error);
        this.showError();
        this.hasError = true;
      } finally {
        this.isLoading = false;
      }
    },

    validateForm() {
      if (!this.formData.email || !this.formData.name) {
        alert(this.safeTranslate('contactForm.validationError'));
        return false;
      }
      return true;
    },

    showSuccess() {
      alert(this.safeTranslate('contactForm.successMessage'));
    },

    showError() {
      alert(this.safeTranslate('contactForm.errorMessage'));
    },

    resetForm() {
      this.formData = {
        name: '',
        lastname: '',
        email: '',
        phone: '',
        address: '',
        subject: '',
        message: ''
      };
    }
  },
  mounted() {
    console.log('ContactComponent mounted');
    console.log('EmailJS available:', typeof emailjs !== 'undefined');
    console.log('Environment:', {
      service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    });
  }
};
</script>

<style scoped>
.contact-container {
  display: flex;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  gap: 3rem;
  position: relative;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
}

.loader {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #687BE4;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.contact-info {
  flex: 1;
  min-width: 300px;
  font-size: 1.15rem;
}

.contact-form {
  flex: 1;
  min-width: 300px;
  padding-top: 40px;
}

h1 {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  margin-bottom: 1rem;
}

.contact-details {
  margin-top: 3rem;
  line-height: 1;
  font-size: 1.1rem;
}

.contact-details1 {
  margin-top: 2rem;
  line-height: 2.5;
  font-size: 1.1rem;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  flex: 1;
  min-width: 200px;
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.required {
  color: #687BE4;
  font-size: 0.9em;
}

.input-wrapper {
  position: relative;
  padding-bottom: 3px;
}

input, textarea {
  width: 100%;
  padding: 0.5rem 0;
  border: none;
  font-size: 1rem;
  background: transparent;
  outline: none;
}

.fixed-textarea {
  height: 100px;
  resize: none;
}

.input-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: #4d4d4d;
}

.submit-btn {
  background-color: #687BE4;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  width: 100%;
}

.submit-btn:hover {
  background-color: #3f51b5;
}

.submit-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

@media (min-width: 1200px) {
  .contact-container {
    max-width: 1000px;
    padding: 3rem;
  }

  h1 {
    font-size: 1.8rem;
  }


  .contact-info,
  .contact-details,
  .contact-details1 {
    font-size: 1.3rem;
  }

  .contact-form {
    padding-top: 50px;
  }

  input, textarea {
    font-size: 1.2rem;
  }

  .submit-btn {
    padding: 1rem 1.5rem;
    font-size: 1.2rem;
  }
}

@media (min-width: 1400px) {
  .contact-container {
    max-width: 1100px;
    padding: 3.5rem;
    gap: 4rem;
  }

  h1 {
    font-size: 2.1rem;
    margin-bottom: 1.5rem;
  }

  .contact-info {
    font-size: 1.25rem;
  }

  .contact-details {
    margin-top: 3.5rem;
    line-height: 1.2;
  }

  .contact-details1 {
    margin-top: 2.5rem;
  }

  .form-row {
    gap: 1.5rem;
  }

  .form-group {
    margin-bottom: 2rem;
  }

  .fixed-textarea {
    height: 120px;
  }
}

@media (min-width: 1600px) {
  .contact-container {
    max-width: 1250px;
    padding: 4rem;
  }

  h1 {
    font-size: 2.4rem;
  }

  .contact-info {
    font-size: 1.3rem;
  }

  .contact-details,
  .contact-details1 {
    font-size: 1.15rem;
  }

  .form-group {
    min-width: 220px;
  }

  input, textarea {
    font-size: 1.15rem;
    padding: 0.6rem 0;
  }

  .submit-btn {
    padding: 1.1rem 1.5rem;
    font-size: 1.15rem;
  }
}

@media (min-width: 1800px) {
  .contact-container {
    max-width: 1350px;
    padding: 5rem;
    gap: 5rem;
  }

  h1 {
    font-size: 2.6rem;
    margin-bottom: 2rem;
  }

  .contact-info {
    font-size: 1.4rem;
  }

  .contact-details {
    margin-top: 4rem;
  }

  .contact-details1 {
    margin-top: 3rem;
  }

  .form-row {
    gap: 2rem;
  }

  .form-group {
    margin-bottom: 2.5rem;
  }

  .fixed-textarea {
    height: 150px;
  }

  .submit-btn {
    padding: 1.2rem 1.5rem;
    font-size: 1.2rem;
  }

  .input-line {
    height: 2px;
  }
}


/* Bestaande media query voor kleinere schermen blijft hetzelfde */
@media (max-width: 768px) {
  .contact-container {
    flex-direction: column;
    padding: 1rem;
    gap: 2rem;
  }

  .form-row {
    flex-direction: column;
    gap: 0;
  }

  .form-group {
    min-width: 100%;
  }
}
</style>