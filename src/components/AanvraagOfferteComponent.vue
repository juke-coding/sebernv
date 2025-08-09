<template>
  <div>
    <transition name="fade-modal">
      <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <h2>{{ $t('offerRequest.title') }}</h2>

          <form v-if="!confirmation" @submit.prevent="submitForm" class="form-grid">
            <div class="form-group">
              <label>{{ $t('offerRequest.labels.name') }}</label>
              <input type="text" v-model="form.name" required />
            </div>

            <div class="form-group">
              <label>{{ $t('offerRequest.labels.email') }}</label>
              <input type="email" v-model="form.email" required />
            </div>

            <div class="form-group">
              <label>{{ $t('offerRequest.labels.phone') }}</label>
              <input type="tel" v-model="form.phone" required />
            </div>

            <div class="form-group">
              <label>{{ $t('offerRequest.labels.propertyType') }}</label>
              <select v-model="form.propertyType" required>
                <option disabled value="">{{ $t('offerRequest.propertyOptions.select') }}</option>
                <option value="apartment">{{ $t('offerRequest.propertyOptions.apartment') }}</option>
                <option value="house">{{ $t('offerRequest.propertyOptions.house') }}</option>
                <option value="commercial">{{ $t('offerRequest.propertyOptions.commercial') }}</option>
              </select>
            </div>

            <div class="form-group">
              <label>{{ $t('offerRequest.labels.location') }}</label>
              <input type="text" v-model="form.location" required />
            </div>

            <div class="form-group">
              <label>{{ $t('offerRequest.labels.surface') }}</label>
              <input type="text" v-model="form.surface" />
            </div>

            <div class="form-group full">
              <label>{{ $t('offerRequest.labels.date') }}</label>
              <input type="date" v-model="form.date" required />
            </div>

            <div class="form-group full">
              <label>{{ $t('offerRequest.labels.notes') }}</label>
              <textarea v-model="form.notes"></textarea>
            </div>

            <p class="disclaimer full">{{ $t('offerRequest.disclaimer') }}</p>

            <div class="form-actions full">
              <button type="submit" :disabled="submitting">
                {{ submitting ? $t('offerRequest.buttons.submitting') : $t('offerRequest.buttons.submit') }}
              </button>
              <button type="button" class="close-btn" @click="closeModal">
                {{ $t('offerRequest.buttons.cancel') }}
              </button>
            </div>
          </form>

          <!-- Nieuwe bevestigingsweergave -->
          <div v-else class="confirmation-message">
            <div class="confirmation-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#2a7f2a" stroke-width="2" fill="#e9fbe9" />
                <path d="M7 12.5l3 3 7-7" stroke="#2a7f2a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <h3>{{ $t('offerRequest.confirmationTitle') }}</h3>
            <p class="confirmation-text">{{ $t('offerRequest.confirmationMessage') }}</p>
            <button class="confirmation-close-btn" @click="closeModal">
              {{ $t('offerRequest.buttons.close') }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import emailjs from 'emailjs-com';

export default {
  name: "AanvraagOfferteComponent",
  props: {
    showModal: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      submitting: false,
      confirmation: false,
      form: {
        name: "",
        email: "",
        phone: "",
        propertyType: "",
        location: "",
        surface: "",
        date: "",
        notes: "",
      },
    };
  },
  watch: {
    showModal(newVal) {
      if (newVal) {
        this.resetForm();
        this.confirmation = false;
        this.submitting = false;
      }
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
    resetForm() {
      this.form = {
        name: "",
        email: "",
        phone: "",
        propertyType: "",
        location: "",
        surface: "",
        date: "",
        notes: "",
      };
    },
    submitForm() {
      this.submitting = true;

      const templateParams = {
        name: this.form.name,
        email: this.form.email,
        phone: this.form.phone,
        property_type: this.form.propertyType,
        location: this.form.location,
        surface: this.form.surface,
        date: this.form.date,
        notes: this.form.notes,
      };

      emailjs
          .send('service_l2ljj4f', 'template_k3x1jao', templateParams, 'RHYx2vJiXKjoxS_81')
          .then(() => {
            this.submitting = false;
            this.confirmation = true;
          })
          .catch((error) => {
            this.submitting = false;
            alert("Er is iets misgelopen bij het verzenden van de aanvraag.");
            console.error("EmailJS Error:", error);
          });
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 1rem;
  box-sizing: border-box;
}

.modal-content {
  background: white;
  padding: 28px 24px;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  box-sizing: border-box;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  text-align: left;
  max-height: 90vh;
  overflow-y: auto;
}

h2 {
  margin-bottom: 20px;
  font-weight: 700;
  font-size: 1.5rem;
  text-align: center;
  color: #333;
  line-height: 1.3;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full {
  grid-column: span 2;
}

label {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 5px;
  color: #444;
}

input,
select,
textarea {
  padding: 9px 11px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 0.95rem;
  box-sizing: border-box;
  background: #fff;
  color: #333;
  transition: 0.2s border, 0.2s box-shadow;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #687be4;
  outline: none;
  box-shadow: 0 0 0 3px rgba(104, 123, 228, 0.15);
}

textarea {
  resize: vertical;
  min-height: 75px;
}

.disclaimer {
  font-size: 0.8rem;
  font-style: italic;
  color: #777;
  margin-top: -4px;
  text-align: center;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  align-items: center;
  margin-top: 6px;
}

button[type="submit"] {
  background-color: #687be4;
  color: white;
  border: none;
  padding: 11px 18px;
  font-size: 0.95rem;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s background-color;
}

button[type="submit"]:hover {
  background-color: #5469d4;
}

button[type="submit"]:disabled {
  background-color: #a3a9f8;
  cursor: not-allowed;
}

.close-btn {
  background: none;
  border: 1px solid #687be4;
  color: #687be4;
  font-weight: 600;
  padding: 11px 18px;
  border-radius: 6px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.2s all;
}

.close-btn:hover {
  background: #eff0fe;
}

/* Confirmation styling */
.confirmation-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 12px;
  text-align: center;
  color: #2a7f2a;
  animation: fadeIn 0.4s ease-out;
}

.confirmation-icon {
  margin-bottom: 14px;
  animation: popIn 0.4s ease-out;
}

.confirmation-icon svg {
  width: 56px;
  height: 56px;
}

.confirmation-message h3 {
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: #2a7f2a;
}

.confirmation-text {
  font-size: 0.95rem;
  color: #333;
  margin-bottom: 18px;
  max-width: 380px;
}

.confirmation-close-btn {
  background-color: #2a7f2a;
  color: white;
  padding: 11px 18px;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.confirmation-close-btn:hover {
  background-color: #226b22;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes popIn {
  0% {
    transform: scale(0.7);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Responsiviteit voor grote schermen */
@media (min-width: 1200px) {
  .modal-content {
    max-width: 650px;
    padding: 32px 28px;
  }

  h2 {
    font-size: 1.6rem;
    margin-bottom: 22px;
  }

  .form-grid {
    gap: 18px;
  }

  label {
    font-size: 0.95rem;
    margin-bottom: 6px;
  }

  input,
  select,
  textarea {
    padding: 10px 12px;
    font-size: 1rem;
  }

  textarea {
    min-height: 80px;
  }

  .disclaimer {
    font-size: 0.85rem;
  }

  button[type="submit"],
  .close-btn {
    padding: 12px 20px;
    font-size: 1rem;
  }

  .confirmation-message {
    padding: 24px 16px;
  }

  .confirmation-icon svg {
    width: 60px;
    height: 60px;
  }

  .confirmation-message h3 {
    font-size: 1.5rem;
    margin-bottom: 12px;
  }

  .confirmation-text {
    font-size: 1rem;
    margin-bottom: 20px;
    max-width: 420px;
  }

  .confirmation-close-btn {
    padding: 12px 20px;
    font-size: 1rem;
  }
}

@media (min-width: 1400px) {
  .modal-content {
    max-width: 700px;
    padding: 36px 32px;
  }

  h2 {
    font-size: 1.7rem;
    margin-bottom: 24px;
  }

  .form-grid {
    gap: 20px;
  }

  label {
    font-size: 1rem;
  }

  input,
  select,
  textarea {
    padding: 11px 13px;
    font-size: 1.05rem;
  }

  textarea {
    min-height: 85px;
  }

  .disclaimer {
    font-size: 0.88rem;
  }

  button[type="submit"],
  .close-btn {
    padding: 13px 22px;
    font-size: 1.05rem;
  }

  .confirmation-message {
    padding: 26px 18px;
  }

  .confirmation-icon svg {
    width: 64px;
    height: 64px;
  }

  .confirmation-message h3 {
    font-size: 1.6rem;
  }

  .confirmation-text {
    font-size: 1.05rem;
    max-width: 450px;
  }

  .confirmation-close-btn {
    padding: 13px 22px;
    font-size: 1.05rem;
  }
}

@media (min-width: 1600px) {
  .modal-content {
    max-width: 750px;
    padding: 40px 36px;
  }

  h2 {
    font-size: 1.75rem;
    margin-bottom: 26px;
  }

  .form-grid {
    gap: 22px;
  }

  input,
  select,
  textarea {
    padding: 12px 14px;
    font-size: 1.08rem;
  }

  textarea {
    min-height: 90px;
  }

  .disclaimer {
    font-size: 0.9rem;
  }

  button[type="submit"],
  .close-btn {
    padding: 14px 24px;
    font-size: 1.08rem;
  }

  .confirmation-message {
    padding: 28px 20px;
  }

  .confirmation-icon svg {
    width: 68px;
    height: 68px;
  }

  .confirmation-message h3 {
    font-size: 1.65rem;
  }

  .confirmation-text {
    font-size: 1.08rem;
    max-width: 480px;
  }

  .confirmation-close-btn {
    padding: 14px 24px;
    font-size: 1.08rem;
  }
}

@media (min-width: 1800px) {
  .modal-content {
    max-width: 800px;
    padding: 44px 40px;
  }

  h2 {
    font-size: 1.8rem;
    margin-bottom: 28px;
  }

  .form-grid {
    gap: 24px;
  }

  input,
  select,
  textarea {
    padding: 13px 15px;
    font-size: 1.1rem;
  }

  textarea {
    min-height: 95px;
  }

  .disclaimer {
    font-size: 0.92rem;
  }

  button[type="submit"],
  .close-btn {
    padding: 15px 26px;
    font-size: 1.1rem;
  }

  .confirmation-message {
    padding: 30px 22px;
  }

  .confirmation-icon svg {
    width: 70px;
    height: 70px;
  }

  .confirmation-message h3 {
    font-size: 1.7rem;
  }

  .confirmation-text {
    font-size: 1.1rem;
    max-width: 500px;
  }

  .confirmation-close-btn {
    padding: 15px 26px;
    font-size: 1.1rem;
  }
}

/* Mobile responsiviteit (verbeterd) */
@media (max-width: 640px) {
  .modal-overlay {
    padding: 0.5rem;
  }

  .modal-content {
    padding: 20px 16px;
    border-radius: 8px;
  }

  h2 {
    font-size: 1.3rem;
    margin-bottom: 16px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .form-group.full {
    grid-column: span 1;
  }

  label {
    font-size: 0.85rem;
    margin-bottom: 4px;
  }

  input,
  select,
  textarea {
    padding: 8px 10px;
    font-size: 0.9rem;
  }

  textarea {
    min-height: 65px;
  }

  .disclaimer {
    font-size: 0.75rem;
  }

  .form-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  button[type="submit"],
  .close-btn {
    padding: 10px 16px;
    font-size: 0.9rem;
  }

  .confirmation-message {
    padding: 16px 8px;
  }

  .confirmation-icon svg {
    width: 48px;
    height: 48px;
  }

  .confirmation-message h3 {
    font-size: 1.25rem;
    margin-bottom: 8px;
  }

  .confirmation-text {
    font-size: 0.9rem;
    margin-bottom: 14px;
  }

  .confirmation-close-btn {
    padding: 10px 16px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .modal-overlay {
    padding: 0.25rem;
  }

  .modal-content {
    padding: 16px 12px;
  }

  h2 {
    font-size: 1.2rem;
    margin-bottom: 14px;
  }

  .form-grid {
    gap: 10px;
  }

  label {
    font-size: 0.8rem;
  }

  input,
  select,
  textarea {
    padding: 7px 9px;
    font-size: 0.85rem;
  }

  textarea {
    min-height: 60px;
  }

  .disclaimer {
    font-size: 0.7rem;
  }

  button[type="submit"],
  .close-btn {
    padding: 9px 14px;
    font-size: 0.85rem;
  }

  .confirmation-icon svg {
    width: 44px;
    height: 44px;
  }

  .confirmation-message h3 {
    font-size: 1.15rem;
  }

  .confirmation-text {
    font-size: 0.85rem;
  }

  .confirmation-close-btn {
    padding: 9px 14px;
    font-size: 0.85rem;
  }
}
</style>

<style>
.fade-modal-enter-active,
.fade-modal-leave-active {
  transition: opacity 0.3s ease;
}

.fade-modal-enter-from,
.fade-modal-leave-to {
  opacity: 0;
}

.fade-modal-enter-active .modal-content,
.fade-modal-leave-active .modal-content {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.fade-modal-enter-from .modal-content,
.fade-modal-leave-to .modal-content {
  transform: scale(0.95);
  opacity: 0;
}
</style>