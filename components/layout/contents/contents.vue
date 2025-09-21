<template>
  <div class="contact-list">
    <div v-if="!contacts.length">
      <p>No contacts available.</p>
    </div>

    <div
      v-for="(group, initial) in groupedContacts"
      v-else
      :key="initial"
      class="group"
    >
      <h2>{{ initial }}</h2>
      <ContactCard
        v-for="contact in group"
        :key="contact.id"
        :contact="contact"
        @contact-updated="onContactUpdated"
      />
    </div>
  </div>
</template>

<script>
import { groupContactsByInitial } from "../utils/helper";
import ContactCard from "../components/sections/contactCard/contactCard";
export default {
  name: "ContentsLayout",
  components: {
    ContactCard,
  },
  props: {
    contacts: {
      type: Array,
      default: () => [],
    },
  },
  emits: ["contact-updated"],
  computed: {
    groupedContacts() {
      return groupContactsByInitial(this.contacts || []);
    },
  },
  methods: {
    onContactUpdated(updatedContact) {
      console.log("Contact updated:", updatedContact);
      this.$emit("contact-updated", updatedContact);
    },
  },
};
</script>
