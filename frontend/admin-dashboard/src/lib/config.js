import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/v1",
  withCredentials: true,
});

export default api;

const mode = "production";
export const BASE_URL = mode === "production" ? "" : "http://127.0.0.1:3000";
