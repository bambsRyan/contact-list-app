<template>
  <PrimeDialog
    :visible="localVisible"
    :closable="true"
    modal
    :dismissable-mask="true"
    @update:visible="onDialogVisibleUpdate"
  >
    <form @submit.prevent="submitForm">
      <h1>Create Contact</h1>
      <div class="p-field">
        <label for="name">Name</label>
        <InputText id="name" v-model="form.name" />
        <small v-if="errors.name" class="p-error">{{ errors.name }}</small>
      </div>

      <div class="p-field">
        <label for="email">Email</label>
        <InputText id="email" v-model="form.email" />
        <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
      </div>

      <div class="p-field">
        <label for="phone">Phone</label>
        <InputText id="phone" v-model="form.phone" />
        <small v-if="errors.phone" class="p-error">{{ errors.phone }}</small>
      </div>

      <div class="p-field">
        <label for="address">Address</label>
        <InputText id="address" v-model="form.address" />
      </div>

      <div class="p-field">
        <label for="birthday">Birthday</label>
        <InputText
          id="birthday"
          v-model="form.birthday"
          placeholder="YYYY-MM-DD"
        />
      </div>
      <div class="row">
        <div class="p-field">
          <label for="age">Age</label>
          <InputNumber id="age" v-model="form.age" disabled />
        </div>

        <div class="p-field">
          <label for="gender">Gender</label>
          <PrimeSelect
            id="gender"
            v-model="form.gender"
            :options="genderOptions"
            placeholder="Select Gender"
          />
        </div>
      </div>
      <PrimeButton
        type="submit"
        :label="form.id ? 'Update' : 'Create'"
        :class="form.id ? 'p-button-update' : 'p-button-success'"
      />
    </form>
  </PrimeDialog>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { ContactSchema, type Contact } from "../../../schemas/contactSchema";
import PrimeDialog from "primevue/dialog";
import PrimeButton from "primevue/button";
import InputText from "primevue/inputtext";
import InputNumber from "primevue/inputnumber";
import PrimeSelect from "primevue/select";

export default defineComponent({
  name: "CreateContactModal",
  components: {
    PrimeDialog,
    PrimeButton,
    InputText,
    InputNumber,
    PrimeSelect,
  },
  props: {
    visible: { type: Boolean, required: true },
    contact: { type: Object, default: null },
  },
  emits: ["update:visible", "contact-created", "contact-updated"],
  data() {
    return {
      localVisible: this.visible,
      form: {
        id: undefined,
        name: "",
        email: "",
        phone: "",
        address: "",
        birthday: "",
        age: null,
        gender: null,
      } as Partial<Contact>,
      errors: {} as Record<string, string>,
      genderOptions: ["Male", "Female"],
    };
  },
  watch: {
    visible(newVal) {
      this.localVisible = newVal;
    },
    localVisible(newVal) {
      if (newVal !== this.visible) {
        this.$emit("update:visible", newVal);
      }
    },
    contact: {
      handler(newVal) {
        if (newVal) {
          let birthday = newVal.birthday || newVal.birthDate || "";
          // Remove time if present (e.g., 'YYYY-MM-DDTHH:mm:ss.sssZ')
          if (typeof birthday === "string" && birthday.includes("T")) {
            birthday = birthday.split("T")[0];
          }
          this.form = { ...newVal, birthday };
        } else {
          this.form = {
            id: undefined,
            name: "",
            email: "",
            phone: "",
            address: "",
            birthday: "",
            age: null,
            gender: null,
          };
        }
      },
      immediate: true,
    },
    "form.birthday"(newVal) {
      if (newVal) {
        const birthDate = new Date(newVal);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const dayDiff = today.getDate() - birthDate.getDate();
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
          age--;
        }
        this.form.age = age;
      } else {
        this.form.age = null;
      }
    },
  },
  methods: {
    onDialogVisibleUpdate(val: boolean) {
      this.localVisible = val;
    },
    submitForm() {
      const result = ContactSchema.safeParse(this.form);

      if (!result.success) {
        console.log("Validation errors:", result.error.errors);
        this.errors = {};
        result.error.errors.forEach((err) => {
          if (err.path.length > 0) this.errors[err.path[0]] = err.message;
        });
      } else {
        this.errors = {};
        if (this.form.id) {
          console.log("Updating contact:", result.data);
          this.$emit("contact-updated", result.data);
        } else {
          this.$emit("contact-created", result.data);
        }
        this.$emit("update:visible", false);
        this.form = {
          name: "",
          email: "",
          phone: "",
          address: "",
          birthday: "",
          age: null,
          gender: null,
        };
      }
    },
  },
});
</script>

<style>
.p-field {
  margin-bottom: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

label {
  font-weight: 600;
  margin-bottom: 0.18rem;
  color: #1e293b;
  letter-spacing: 0.01em;
}

input,
.p-inputtext,
.p-inputnumber-input,
.p-dropdown,
select {
  margin-bottom: 0.18rem;
  padding: 0.55rem 0.7rem;
  border-radius: 6px !important;
  font-size: 1.04rem;
  background: #f9fafb;
  height: 2.8rem !important;
  padding: 0.55rem 0.7rem !important;
  border: 1.5px solid black !important;
  transition:
    border 0.18s,
    box-shadow 0.18s;
}

.p-error {
  color: #e53935;
  font-size: 0.92rem;
  margin-top: 0.1rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  width: 32rem !important;
  max-width: 98vw !important;
  background-color: #fff !important;
  padding: 2.2rem 2rem 1.5rem 2rem !important;
  border-radius: 1.1rem;
  box-shadow: 0 4px 32px rgba(60, 60, 120, 0.13);
  border: 1.5px solid #e5e7eb;
  height: auto !important;
}

.row {
  display: flex;
  gap: 1.2rem;
}

.p-button-success,
.p-button-update {
  padding: 0.9rem 2.2rem;
  align-self: flex-end;
  border: none;
  color: #fff;
  font-weight: 600;
  font-size: 1.08rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(60, 60, 120, 0.08);
  transition:
    background 0.18s,
    box-shadow 0.18s;
  margin-top: 0.7rem;
}
.p-button-success {
  background-color: #22c55e !important;
}
.p-button-success:hover {
  background-color: #16a34a !important;
  box-shadow: 0 4px 16px rgba(34, 197, 94, 0.13);
}
.p-button-update {
  background-color: #f59e42 !important;
}
.p-button-update:hover {
  background-color: #ea580c !important;
  box-shadow: 0 4px 16px rgba(234, 88, 12, 0.13);
}

.dialog-bg .p-dialog-content {
  padding: 2rem !important;
  border-radius: 1.1rem;
}

h1 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.2rem;
  letter-spacing: 0.01em;
  text-align: center;
}
</style>
