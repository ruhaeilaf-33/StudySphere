import api from "./api";

export const analyticsService = {
  productivityScore: () => api.get("/analytics/productivity-score/").then((r) => r.data),
  weekly: () => api.get("/analytics/weekly/").then((r) => r.data),
  overview: () => api.get("/analytics/overview/").then((r) => r.data),
};
