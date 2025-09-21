<template>
  <div class="filters">
    <div class="center gap">
      <label>Gender:</label>
      <select v-model="filterGender">
        <option value="All">All</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    </div>
    <label>
      <input v-model="filterFavorites" type="checkbox" />
      Favorites
    </label>
  </div>
</template>

<script>
export default {
  name: "FilterContacts",
  props: {},
  emits: ["filters-changed"],
  data() {
    return {
      filterGender: "All",
      filterFavorites: false,
    };
  },
  watch: {
    filterGender() {
      this.emitFilters();
    },
    filterFavorites() {
      this.emitFilters();
    },
  },
  methods: {
    emitFilters() {
      this.$emit("filters-changed", {
        gender: this.filterGender === "All" ? null : this.filterGender,
        favorites: this.filterFavorites,
      });
    },
  },
};
</script>
