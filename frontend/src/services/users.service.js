import api from "./api";

export const usersService = {
  updateMe: (payload) => api.patch("/users/me/", payload).then((r) => r.data),
};
