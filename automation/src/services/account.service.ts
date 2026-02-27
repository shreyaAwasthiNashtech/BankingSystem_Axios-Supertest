import { apiClient } from "../client/apiClient";
import { AccountResponse } from "../models/types";

export const getAccount = async (): Promise<AccountResponse> => {
  return apiClient.get<AccountResponse>("/account");
};