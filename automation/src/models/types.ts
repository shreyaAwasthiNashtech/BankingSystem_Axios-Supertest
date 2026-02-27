export interface LoginResponse {
  message: string;
  token: string;
}

export interface AccountResponse {
  userId: number;
  balance: number;
}

export interface TransferResponse {
  transactionId: number;
  status: string;
  transferredAmount: number;
  remainingBalance: number;
}

export interface TransferRequest {
  amount: number;
}