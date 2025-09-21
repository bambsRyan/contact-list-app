<template>
  <div class="create-contact-btn-wrapper">
    <PrimeButton
      label="Create Contact"
      icon="pi pi-plus"
      class="p-button-success custom-create-btn"
      @click="openCreateDialog"
    />

    <CreateContactModal
      :visible="showDialog"
      @update:visible="showDialog = $event"
      @contact-created="onContactCreated"
    />
  </div>
</template>

<script>
import PrimeButton from "primevue/button";
import CreateContactModal from "../components/modals/createContactModal/createModal.vue";

export default {
  name: "CreateContactButton",
  components: {
    PrimeButton,
    CreateContactModal,
  },
  emits: ["contact-created"],
  data() {
    return {
      showDialog: false,
    };
  },
  methods: {
    openCreateDialog() {
      this.showDialog = true;
    },
    onContactCreated(contact) {
      this.$emit("contact-created", contact);
    },
  },
};
</script>

<style>
.create-contact-btn-wrapper {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.custom-create-btn {
  background: linear-gradient(90deg, #22c55e 0%, #16a34a 100%) !important;
  color: #fff !important;
  font-weight: 700;
  height: 2rem;
  font-size: 2.1rem;
  padding: 1rem 1rem !important;
  border-radius: 1rem;
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.13);
  transition:
    background 0.18s,
    box-shadow 0.18s;
}
.custom-create-btn:hover {
  background: linear-gradient(90deg, #16a34a 0%, #22c55e 100%) !important;
  box-shadow: 0 6px 24px rgba(34, 197, 94, 0.18);
}
</style>
