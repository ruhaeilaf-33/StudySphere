import api from "./api";

export const authService = {
  async signup({ fullName, email, password }) {
    const { data } = await api.post("/auth/signup/", {
      full_name: fullName,
      email,
      password,
    });
    return data;
  },

  async login({ email, password }) {
    const { data } = await api.post("/auth/login/", { email, password });
    localStorage.setItem("ss_access_token", data.access);
    localStorage.setItem("ss_refresh_token", data.refresh);
    return data;
  },

  async forgotPassword(email) {
    const { data } = await api.post("/auth/forgot-password/", { email });
    return data;
  },

  async resetPassword({ uid, token, newPassword }) {
    const { data } = await api.post("/auth/reset-password/", {
      uid,
      token,
      new_password: newPassword,
    });
    return data;
  },

  async fetchMe() {
    const { data } = await api.get("/users/me/");
    return data;
  },

  logout() {
    localStorage.removeItem("ss_access_token");
    localStorage.removeItem("ss_refresh_token");
  },

  isAuthenticated() {
    return Boolean(localStorage.getItem("ss_access_token"));
  },
};
