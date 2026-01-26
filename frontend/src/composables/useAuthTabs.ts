import { ref } from "vue";

export type AuthTab = "login" | "register";

export function useAuthTabs() {
  const activeTab = ref<AuthTab>("login");

  const switchToLogin = () => (activeTab.value = "login");
  const switchToRegister = () => (activeTab.value = "register");

  return {
    activeTab,
    switchToLogin,
    switchToRegister,
  };
}
