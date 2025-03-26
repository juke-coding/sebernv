<template>
    <div class="contact-container">
      <div class="contact-info">
        <h1>Je volgende project bespreken?</h1>
        <p>Vul het formulier in of bel ons voor een gratis adviesgesprek.</p>
        
        <div class="contact-details">
          <p><strong>Adres:</strong></p>
          <p>België</p>
          <p>Galgeveldstraat 88</p>
          <p>B-3293 Diest</p>
          <p>immoseber@yahoo.com</p>
          <p>(+32)0493/376437</p>
        </div>
      </div>
  
      <div class="contact-form">
        <form @submit.prevent="sendEmail">
          <div class="form-row">
            <div class="form-group">
              <label for="name">Naam <span class="required">*</span></label>
              <div class="input-wrapper">
                <input type="text" id="name" v-model="formData.name" required>
                <div class="input-line"></div>
              </div>
            </div>
            <div class="form-group">
              <label for="lastname">Achternaam <span class="required">*</span></label>
              <div class="input-wrapper">
                <input type="text" id="lastname" v-model="formData.lastname" required>
                <div class="input-line"></div>
              </div>
            </div>
          </div>
  
          <div class="form-row">
            <div class="form-group">
              <label for="email">Email <span class="required">*</span></label>
              <div class="input-wrapper">
                <input type="email" id="email" v-model="formData.email" required>
                <div class="input-line"></div>
              </div>
            </div>
            <div class="form-group">
              <label for="phone">Telefoon <span class="required">*</span></label>
              <div class="input-wrapper">
                <input type="tel" id="phone" v-model="formData.phone" required>
                <div class="input-line"></div>
              </div>
            </div>
          </div>
  
          <div class="form-group">
            <label for="address">Adres</label>
            <div class="input-wrapper">
              <input type="text" id="address" v-model="formData.address">
              <div class="input-line"></div>
            </div>
          </div>
  
          <div class="form-group">
            <label for="subject">Onderwerp</label>
            <div class="input-wrapper">
              <input type="text" id="subject" v-model="formData.subject">
              <div class="input-line"></div>
            </div>
          </div>
  
          <div class="form-group">
            <label for="message">Bericht</label>
            <div class="input-wrapper">
              <textarea id="message" v-model="formData.message" class="fixed-textarea"></textarea>
              <div class="input-line"></div>
            </div>
          </div>
  
          <div class="form-separator"></div>
  
          <button type="submit" class="submit-btn">Bericht verzenden</button>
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
        emailjs.send(
          'YOUR_SERVICE_ID',
          'YOUR_TEMPLATE_ID',
          this.formData,
          'YOUR_USER_ID'
        )
        .then((response) => {
          alert('Bericht succesvol verzonden!');
          this.resetForm();
        }, (error) => {
          alert('Er is een fout opgetreden bij het verzenden: ', error);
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
  }
  
  .contact-form {
    flex: 1;
    min-width: 300px;
  }
  
  h1 {
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    margin-bottom: 1rem;
  }
  
  .contact-details {
    margin-top: 2rem;
    line-height: 1.6;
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
    font-weight: 500;
  }
  
  .required {
    color: #4d4d4d;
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
    height: 150px;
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
  
  .form-separator {
    width: 100%;
    height: 1px;
    background-color: #4d4d4d;
    margin: 2rem 0 1.5rem;
  }
  
  .submit-btn {
    background-color: #4d4d4d;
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
    background-color: #6a6a6a;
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