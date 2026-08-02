import api from "./api";

export const tasksService = {
  list: (params) => api.get("/tasks/", { params }).then((r) => r.data),
  create: (payload) => api.post("/tasks/", payload).then((r) => r.data),
  update: (id, payload) => api.patch(`/tasks/${id}/`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/tasks/${id}/`),
  complete: (id) => api.patch(`/tasks/${id}/complete/`).then((r) => r.data),
};
