<template>
  <div class="contact-container">
    <div class="contact-info">
      <h1>{{ $t('contact.title') }}</h1>
      <p>{{ $t('contact.subtitle') }}</p>
      
      <div class="contact-details">
        <p>{{ $t('contact.addressLabel') }}</p>
        <p>{{ $t('contact.street') }}</p>
        <p>{{ $t('contact.city') }}</p>
        <p>{{ $t('contact.country') }}</p>
      </div>
        <div class="contact-details1">
        <p>{{ $t('contact.email') }}</p>
        <p>{{ $t('contact.phone') }}</p>
      </div>
    </div>

    <div class="contact-form">
      <form @submit.prevent="sendEmail">
        <div class="form-row">
          <div class="form-group">
            <label for="name">{{ $t('contactForm.firstName') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="text" id="name" v-model="formData.name" required>
              <div class="input-line"></div>
            </div>
          </div>
          <div class="form-group">
            <label for="lastname">{{ $t('contactForm.lastName') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="text" id="lastname" v-model="formData.lastname" required>
              <div class="input-line"></div>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="email">{{ $t('contactForm.email') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="email" id="email" v-model="formData.email" required>
              <div class="input-line"></div>
            </div>
          </div>
          <div class="form-group">
            <label for="phone">{{ $t('contactForm.phone') }} <span class="required">*</span></label>
            <div class="input-wrapper">
              <input type="tel" id="phone" v-model="formData.phone" required>
              <div class="input-line"></div>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="address">{{ $t('contactForm.address') }}</label>
          <div class="input-wrapper">
            <input type="text" id="address" v-model="formData.address">
            <div class="input-line"></div>
          </div>
        </div>

        <div class="form-group">
          <label for="subject">{{ $t('contactForm.subject') }}</label>
          <div class="input-wrapper">
            <input type="text" id="subject" v-model="formData.subject">
            <div class="input-line"></div>
          </div>
        </div>

        <div class="form-group">
          <label for="message">{{ $t('contactForm.message') }}</label>
          <div class="input-wrapper">
            <textarea id="message" v-model="formData.message" class="fixed-textarea"></textarea>
            <div class="input-line"></div>
          </div>
        </div>

        <button type="submit" class="submit-btn">{{ $t('contactForm.submitButton') }}</button>
      </form>
    </div>
  </div>
</template>

<script>
import emailjs from 'emailjs-com';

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
      }
    };
  },
  methods: {
    sendEmail() {
      const templateParams = {
        name: this.formData.name,
        lastname: this.formData.lastname,
        email: this.formData.email,
        phone: this.formData.phone,
        address: this.formData.address,
        subject: this.formData.subject,
        message: this.formData.message
      };

      // Gebruik environment variabelen met fallback voor lokale ontwikkeling
      emailjs.send(
          process.env.VUE_APP_EMAILJS_SERVICE_ID || 'service_l2ljj4f',
          process.env.VUE_APP_EMAILJS_TEMPLATE_ID || 'template_v6k6vx4',
          templateParams,
          process.env.VUE_APP_EMAILJS_PUBLIC_KEY || 'RHYx2vJiXKjoxS_81'
      )
          .then((response) => {
            alert(this.$t('contactForm.successMessage'));
            this.resetForm();
          }, (error) => {
            alert(this.$t('contactForm.errorMessage'));
            console.error('EmailJS error:', error);
          });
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
    console.log('Environment variables:', {
      serviceId: process.env.VUE_APP_EMAILJS_SERVICE_ID,
      templateId: process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
      publicKey: process.env.VUE_APP_EMAILJS_PUBLIC_KEY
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