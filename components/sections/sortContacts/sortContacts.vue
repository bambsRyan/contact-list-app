<template>
  <div class="sort-radio">
    <div class="options">
      <div
        v-for="option in options"
        :key="option.value"
        class="option"
        :class="{ active: currentSortKey === option.value }"
        @click="toggleSort(option.value)"
      >
        <Icon :name="getIcon(option.value)" class="icon" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SortContacts",
  emits: ["sort-changed"],
  data() {
    return {
      options: [{ value: "name" }, { value: "age" }],
      currentSortKey: "name",
      sortOrders: {
        name: "asc",
        age: "asc",
      },
    };
  },
  methods: {
    toggleSort(key) {
      if (this.currentSortKey === key) {
        this.sortOrders[key] = this.sortOrders[key] === "asc" ? "desc" : "asc";
      } else {
        this.currentSortKey = key;
        this.sortOrders[key] = this.sortOrders[key] === "asc" ? "desc" : "asc";
      }
      this.$emit("sort-changed", {
        key: this.currentSortKey,
        order: this.sortOrders[this.currentSortKey],
      });
    },
    getIcon(key) {
      const order = this.sortOrders[key];
      if (key === "name") {
        return order === "asc"
          ? "mdi:sort-alphabetical-ascending"
          : "mdi:sort-alphabetical-descending";
      } else if (key === "age") {
        return order === "asc"
          ? "mdi:sort-numeric-ascending"
          : "mdi:sort-numeric-descending";
      }
      return "";
    },
  },
};
</script>
