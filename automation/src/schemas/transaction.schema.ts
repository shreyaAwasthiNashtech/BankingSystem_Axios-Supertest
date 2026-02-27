export const transactionSchema = {
  type: "object",
  properties: {
    transactionId: { type: "number" },
    status: { type: "string" },
    transferredAmount: { type: "number" },
    remainingBalance: { type: "number" }
  },
  required: [
    "transactionId",
    "status",
    "transferredAmount",
    "remainingBalance"
  ]
};