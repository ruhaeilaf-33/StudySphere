import api from "./api";

export const dsaService = {
  list: (params) => api.get("/dsa/", { params }).then((r) => r.data),
  create: (payload) => api.post("/dsa/", payload).then((r) => r.data),
  stats: () => api.get("/dsa/stats/").then((r) => r.data),
};
