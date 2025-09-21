<template>
  <div class="contact-card">
    <header class="contact-header">
      <div class="avatar-section">
        <div class="header-info">
          <button
            class="favorite-btn"
            :aria-pressed="!!contact.favorite"
            @click="toggleFavorite"
          >
            <span class="favorite" :class="{ active: !!contact.favorite }"
              >★</span
            >
          </button>
          <h3>{{ contact.name }}</h3>
        </div>
      </div>
      <div class="ellipsis-menu">
        <button class="ellipsis-btn" @click="showMenu = !showMenu">
          &#x22ee;
        </button>
        <div v-if="showMenu" class="menu-dropdown">
          <button @click="openEditModal">Update</button>
        </div>
      </div>
    </header>

    <div class="contact-info">
      <p><strong>Email:</strong> {{ contact.email }}</p>
      <p v-if="contact.phone"><strong>Phone:</strong> {{ contact.phone }}</p>
      <p v-if="contact.address">
        <strong>Address:</strong> {{ contact.address }}
      </p>
      <p v-if="contact.birthDate">
        <strong>Birthday:</strong>
        {{ formatDate(contact.birthDate) }}
      </p>
      <p v-if="contact.age"><strong>Age:</strong> {{ contact.age }}</p>
      <p v-if="contact.gender"><strong>Gender:</strong> {{ contact.gender }}</p>
    </div>
    <CreateContactModal
      v-if="editModalVisible"
      :visible="editModalVisible"
      :contact="contact"
      @update:visible="editModalVisible = $event"
      @contact-updated="onContactUpdated"
    />
  </div>
</template>

<script>
import CreateContactModal from "../components/modals/createContactModal/createModal";
export default {
  name: "ContactCard",
  components: { CreateContactModal },
  props: {
    contact: {
      type: Object,
      required: true,
    },
  },
  emits: ["contact-updated"],
  data() {
    return {
      showMenu: false,
      editModalVisible: false,
    };
  },
  methods: {
    formatDate(date) {
      if (!date) return "";
      const d = new Date(date);
      if (isNaN(d.getTime())) return date;
      return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    openEditModal() {
      this.editModalVisible = true;
      this.showMenu = false;
    },
    onContactUpdated(updatedContact) {
      this.$emit("contact-updated", updatedContact);
      this.editModalVisible = false;
    },
    toggleFavorite() {
      const updatedContact = {
        ...this.contact,
        favorite: !this.contact.favorite,
      };
      this.$emit("contact-updated", updatedContact);
    },
  },
};
</script>
