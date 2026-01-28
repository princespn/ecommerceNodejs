import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth";
import Home from "../pages/Home.vue";
import Login from "../pages/auth/Login.vue";
import Signup from "../pages/auth/Register.vue";
import Dashboard from "../pages/Dashboard.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/signup", component: Signup },
  {
    path: "/dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

let authChecked = false;
/*
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();


  if (!authChecked) {
    await auth.checkAuth();
    authChecked = true;
  }

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next("/login");
  }


  if (
    auth.isAuthenticated &&
    (to.path === "/login" || to.path === "/signup")
  ) {
    return next("/dashboard");
  }

  next();
});*/

export default router;
