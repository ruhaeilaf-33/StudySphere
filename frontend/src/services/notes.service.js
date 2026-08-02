import api from "./api";

export const notesService = {
  list: (params) => api.get("/notes/", { params }).then((r) => r.data),
  create: (payload) => api.post("/notes/", payload).then((r) => r.data),
  update: (id, payload) => api.patch(`/notes/${id}/`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/notes/${id}/`),
};
