import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useRegistrationStore = defineStore("registration", () => {
  // ── State ─────────────────────────────────────────────────
  const showPendaftaran = ref(false);
  const activeTab = ref("tabList");
  const errors = ref({});
  // ── Getters ───────────────────────────────────────────────
  //   const theme = computed(() => darkMode.value ? 'simrsDark' : 'simrsLight')

  //   // ── Actions ───────────────────────────────────────────────
  //   function toggleSidebar()  { sidebarOpen.value = !sidebarOpen.value }
  //   function toggleMini()     { sidebarMini.value = !sidebarMini.value }
  //   function toggleDarkMode() { darkMode.value    = !darkMode.value }

  //   function showSnackbar(message, color = 'success', timeout = 3000) {
  //     snackbar.value = { show: true, message, color, timeout }
  //   }

  //   function showSuccess(msg) { showSnackbar(msg, 'success') }
  //   function showError(msg)   { showSnackbar(msg, 'error', 5000) }
  //   function showWarning(msg) { showSnackbar(msg, 'warning') }
  //   function showInfo(msg)    { showSnackbar(msg, 'info') }

  function setActiveTab(tab) {
    activeTab.value = tab;
  }

  function setShowPendaftaran(show) {
    showPendaftaran.value = show;
  }

  return {
    setActiveTab,
    activeTab,
    setShowPendaftaran,
    showPendaftaran,
    errors,
  };
});
