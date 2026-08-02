import api from "./api";

export const calendarService = {
  listEvents: (month, year) => api.get("/events/", { params: { month, year } }).then((r) => r.data),
  createEvent: (payload) => api.post("/events/", payload).then((r) => r.data),
};
