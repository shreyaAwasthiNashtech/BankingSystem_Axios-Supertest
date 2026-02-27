import { apiClient } from "../client/apiClient";
import { transactionSchema } from "../schemas/transaction.schema";
import { TransferRequest, TransferResponse } from "../models/types";

export const transfer = async (
  payload: TransferRequest
): Promise<TransferResponse> => {
  return apiClient.post<TransferResponse, TransferRequest>(
    "/transfer",
    payload,
    transactionSchema
  );
};