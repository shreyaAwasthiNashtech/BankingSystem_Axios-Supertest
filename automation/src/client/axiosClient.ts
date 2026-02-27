import axios from "axios";
import { ENV } from "../config/env";

let token: string | null = null;

export const setToken = (newToken: string) => {
  token = newToken;
};

export const axiosClient = axios.create({
  baseURL: ENV.BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

axiosClient.interceptors.request.use((config) => {
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    console.log("Response:", response.data);
    return response;
  },
  (error) => {
    console.error("API Error:", error.response?.data);
    return Promise.reject(error);
  }
);