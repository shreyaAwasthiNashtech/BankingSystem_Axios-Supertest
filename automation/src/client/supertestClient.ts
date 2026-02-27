import request from "supertest";
import { ENV } from "../config/env";

let token: string | null = null;

export const setToken = (newToken: string) => {
  token = newToken;
};

export const supertestClient = () => {
  return request(ENV.BASE_URL);
};

export const authHeader = () => {
  return token ? { Authorization: `Bearer ${token}` } : {};
};