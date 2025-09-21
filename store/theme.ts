import { defineStore } from "pinia";
import { usePreferredDark } from "@vueuse/core";

// Theme store to manage dark/light mode state
export const useThemeStore = defineStore("theme", {
  state: () => {
    const isDarkMode = usePreferredDark();
    const saved = localStorage.getItem("theme");

    return {
      dark: saved !== null ? saved === "true" : isDarkMode.value,
    };
  },
  actions: {
    toggleTheme() {
      this.dark = !this.dark;
      localStorage.setItem("theme", this.dark.toString());
    },
  },
});
