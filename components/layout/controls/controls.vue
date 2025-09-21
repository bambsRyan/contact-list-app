<template>
  <div className="controls-container">
    <div><CreateContactButton @contact-created="onContactCreated" /></div>
    <div class="center wrap">
      <SearchInput @search-changed="onSearchChanged" />
      <FilterContacts @filters-changed="onFiltersChanged" />
      <SortRadio @sort-changed="onSortChanged" />
    </div>
  </div>
</template>

<script>
import SortRadio from "../components/sections/sortContacts/sortContacts";
import FilterContacts from "../components/sections/filterContacts/filterContacts";
import CreateContactButton from "../components/ui/createButton/createButton.vue";
import SearchInput from "../components/sections/searchTab/searchTab.vue";
export default {
  name: "ControlsArea",
  components: {
    SortRadio,
    FilterContacts,
    SearchInput,
    CreateContactButton,
  },
  props: {},
  emits: [
    "sort-changed",
    "filters-changed",
    "contact-created",
    "search-changed",
  ],
  data() {
    return {};
  },
  methods: {
    onSortChanged(sort) {
      this.$emit("sort-changed", sort);
    },
    onFiltersChanged(filters) {
      this.$emit("filters-changed", filters);
    },
    onContactCreated(contact) {
      this.$emit("contact-created", contact);
    },
    onSearchChanged(value) {
      this.$emit("search-changed", value);
    },
  },
};
</script>

<style></style>
