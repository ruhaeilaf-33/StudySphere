import api from "./api";

export const plannerService = {
  listSubjects: () => api.get("/subjects/").then((r) => r.data),
  createSubject: (payload) => api.post("/subjects/", payload).then((r) => r.data),
  listSessions: (params) => api.get("/study-sessions/", { params }).then((r) => r.data),
  createSession: (payload) => api.post("/study-sessions/", payload).then((r) => r.data),
  completeSession: (id) => api.patch(`/study-sessions/${id}/complete/`).then((r) => r.data),
};
