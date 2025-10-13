import axios from "axios";

// in dev, baseURL '/api' will go through the Vite proxy
const api = axios.create({ baseURL: "/api" });

export const listHabits = () => api.get("/habits").then((r) => r.data);
export const createHabit = (name) =>
	api.post("/habits", { name }).then((r) => r.data);
export const toggleHabit = (id) =>
	api.patch(`/habits/${id}/toggle`).then((r) => r.data);
export const deleteHabit = (id) => api.delete(`/habits/${id}`);
