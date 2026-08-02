import api from "./api";

export const placementsService = {
  list: () => api.get("/placements/").then((r) => r.data),
  create: (payload) => api.post("/placements/", payload).then((r) => r.data),
  setStage: (id, stage) => api.patch(`/placements/${id}/stage/`, { stage }).then((r) => r.data),
};
