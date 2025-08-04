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

          <div v-else class="confirmation-message">
            {{ $t('offerRequest.confirmationMessage') }}
            <button @click="closeModal">{{ $t('offerRequest.buttons.close') }}</button>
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
          .send(
              'service_l2ljj4f',
              'template_k3x1jao',
              templateParams,
              'RHYx2vJiXKjoxS_81'
          )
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
}

.modal-content {
  background: white;
  padding: 32px 28px;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  box-sizing: border-box;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  text-align: left;
}

h2 {
  margin-bottom: 24px;
  font-weight: 700;
  font-size: 1.6rem;
  text-align: center;
  color: #333;
  line-height: 1.3;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full {
  grid-column: span 2;
}

label {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: #444;
}

input,
select,
textarea {
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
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
  min-height: 80px;
}

.disclaimer {
  font-size: 0.85rem;
  font-style: italic;
  color: #777;
  margin-top: -6px;
  text-align: center;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  align-items: center;
  margin-top: 8px;
}

button[type="submit"] {
  background-color: #687be4;
  color: white;
  border: none;
  padding: 12px 20px;
  font-size: 1rem;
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
  padding: 12px 20px;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s all;
}

.close-btn:hover {
  background: #eff0fe;
}

.confirmation-message {
  text-align: center;
  font-weight: 600;
  font-size: 1.2rem;
  color: #2a7f2a;
  margin-top: 20px;
  line-height: 1.4;
}

@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-group.full {
    grid-column: span 1;
  }

  .form-actions {
    flex-direction: column;
    align-items: stretch;
  }

  h2 {
    font-size: 1.4rem;
  }
}
</style>

<style>
/* Transition styles - must not be scoped */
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