import api from "./api";

export const assignmentsService = {
  list: (params) => api.get("/assignments/", { params }).then((r) => r.data),
  create: (payload) => api.post("/assignments/", payload).then((r) => r.data),
  setStatus: (id, status) => api.patch(`/assignments/${id}/status/`, { status }).then((r) => r.data),
};
