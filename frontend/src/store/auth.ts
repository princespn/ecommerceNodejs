import { defineStore } from "pinia";
import api from "../api/axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as any,
    isAuthenticated: false,
    loading: false,
  }),

  actions: {
    async checkAuth() {
      try {
        const res = await api.get("/api/v1/me", {
          withCredentials: true,
        });

        this.user = res.data.user;
        this.isAuthenticated = true;
      } catch (err) {
        this.user = null;
        this.isAuthenticated = false;
      }
    },

    logout() {
      this.user = null;
      this.isAuthenticated = false;
    },
  },
});
