import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://http://localhost:7000/api"
      : "/api",
  withCredentials: true,
});
