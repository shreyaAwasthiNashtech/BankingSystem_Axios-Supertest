import { apiClient, setToken } from "../client/apiClient";
import { LoginResponse } from "../models/types";

export const login = async (
  username: string,
  password: string
): Promise<LoginResponse> => {

  const data = await apiClient.post<LoginResponse>("/login", {
    username,
    password
  });

  setToken(data.token);

  return data;
};