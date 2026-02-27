import apiClient from "./apiClient";
import type { LoginResponse, AccountResponse, TransferResponse } from "../models/types";

export const login = async (
  username: string,
  password: string
): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("/login", {
    username,
    password
  });

  return response.data;
};

export const getAccount = async (): Promise<AccountResponse> => {
  const response = await apiClient.get<AccountResponse>("/account");
  return response.data;
};

export const transfer = async (amount: number): Promise<TransferResponse> => {
  const response = await apiClient.post<TransferResponse>("/transfer", {
    amount
  });

  return response.data;
};