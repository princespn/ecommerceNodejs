import { ref } from "vue";
import api from "../api/axios.ts";
import { useRouter } from "vue-router";

export function useAuth() {
  const loading = ref(false);
  const error = ref<string | null>(null);
  const router = useRouter();


  const login = async (email: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      await api.post("/api/v1/login", {
        email,
        password,
      });

      router.push("/dashboard");
    } catch (err: any) {
      error.value = err.response?.data?.message || "Login failed";
    } finally {
      loading.value = false;
    }
  };

  const register = async (form: {
    name: string;
    email: string;
    password: string;
  }) => {
    loading.value = true;
    error.value = null;

    try {
      await api.post("/api/v1/register", form);
      router.push("/login");
    } catch (err: any) {
      error.value = err.response?.data?.message || "Registration failed";
    } finally {
      loading.value = false;
    }
  };

  return {
    login,
    register,
    loading,
    error,
  };
}
