<template>
  <main class="container">
    <button @click="toggleTheme">
      Switch to {{ theme?.dark ? "Light" : "Dark" }} Mode
    </button>
    <AppNavbar />
    <ControlsArea
      @sort-changed="onSortChanged"
      @filters-changed="onFiltersChanged"
      @contact-created="onContactCreated"
      @search-changed="onSearchChanged"
    />
    <div v-if="data.length > 0" class="pagination">
      <button :disabled="page === 1" @click="changePage(page - 1)">Prev</button>
      <span>Page {{ page }}</span>
      <button
        :disabled="page >= Math.ceil(numOfContacts / 10)"
        @click="changePage(page + 1)"
      >
        Next
      </button>
    </div>

    <ContentsLayout :contacts="data" @contact-updated="onContactUpdated" />
  </main>
</template>

<script>
import { useThemeStore } from "../store/theme";
import AppNavbar from "../components/layout/navbar/navbar";
import ControlsArea from "../components/layout/controls/controls";
import ContentsLayout from "../components/layout/contents/contents";
import {
  getNumberOfContacts,
  getContacts,
  createContact,
  updateContact,
} from "../api/index";
export default {
  name: "App",
  components: {
    AppNavbar,
    ControlsArea,
    ContentsLayout,
  },
  data() {
    return {
      numOfContacts: 0,
      data: [],
      page: 1,
      sort: { key: "name", order: "asc" },
      filters: { gender: null, favorites: false },
      theme: null,
    };
  },
  mounted() {
    this.theme = useThemeStore();

    this.applyTheme(this.theme.dark);

    this.$watch(
      () => this.theme.dark,
      (isDark) => {
        this.applyTheme(isDark);
      },
      { immediate: true }
    );
    this.numberOfContacts();
    this.getContactList(this.page);
  },
  methods: {
    async onContactCreated(contact) {
      await createContact(contact);
      this.getContactList();
    },
    changePage(newPage) {
      if (newPage < 1) return;
      this.page = newPage;
      this.getContactList();
    },
    async onContactUpdated(updatedContactObj) {
      await updateContact(updatedContactObj);
      this.getContactList();
    },
    applyTheme(isDark) {
      document.body.classList.toggle("dark-theme", isDark);
      document.body.classList.toggle("light-theme", !isDark);
    },
    toggleTheme() {
      this.theme.toggleTheme();
    },
    async numberOfContacts() {
      this.numOfContacts = await getNumberOfContacts();
    },
    async getContactList() {
      this.data = await getContacts({
        start: 10 * (this.page - 1),
        end: 10 * this.page,
        sortBy: this.sort.key,
        order: this.sort.order,
        gender: this.filters.gender,
        favorite: this.filters.favorites,
        name: this.filters.name,
      });
    },
    onFiltersChanged(filters) {
      this.filters = filters;
      this.page = 1;
      this.getContactList();
    },
    onSortChanged(sort) {
      this.sort = sort;
      this.page = 1;
      this.getContactList();
    },
    onSearchChanged(value) {
      this.filters = { ...this.filters, name: value };
      this.page = 1;
      this.getContactList();
    },
  },
};
</script>
<style scoped>
.pagination {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0 1rem 0;
  justify-content: center;
}
.pagination button {
  padding: 0.5rem 1.2rem;
  border-radius: 0.4rem;
  border: 1px solid #cbd5e1;
  background: #f3f6fa;
  color: #1e293b;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.18s;
}
.pagination button:disabled {
  background: #e5e7eb;
  color: #a1a1aa;
  cursor: not-allowed;
}
</style>
