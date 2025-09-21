<template>
  <div class="search-container">
    <InputText
      id="searchText"
      v-model="searchText"
      placeholder="Search..."
      @input="emitSearch"
    />
  </div>
</template>

<script>
import InputText from "primevue/inputtext";

function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

export default {
  name: "SearchInput",
  components: {
    InputText,
  },
  emits: ["search-changed"],
  data() {
    return {
      searchText: "",
    };
  },
  created() {
    this.debouncedEmitSearch = debounce(this.emitSearch, 400);
  },
  methods: {
    emitSearch() {
      this.$emit("search-changed", this.searchText);
    },
  },
};
</script>

<style>
.search-container {
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

input,
.p-inputtext {
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
  font-size: 1rem;
  max-width: 200px;
}
</style>
