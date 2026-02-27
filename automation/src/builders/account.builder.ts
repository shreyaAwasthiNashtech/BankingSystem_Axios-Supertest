export interface TransferPayload {
  amount: number;
}

export class AccountBuilder {
  private amount: number;

  constructor() {
    // Default randomized amount for test isolation
    this.amount = Math.floor(Math.random() * 500) + 100;
  }

  withAmount(amount: number): this {
    this.amount = amount;
    return this;
  }

  withRandomAmount(min = 100, max = 1000): this {
    this.amount = Math.floor(Math.random() * (max - min)) + min;
    return this;
  }

  build(): TransferPayload {
    return {
      amount: this.amount
    };
  }
}