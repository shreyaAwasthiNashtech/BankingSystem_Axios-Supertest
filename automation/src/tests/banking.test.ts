import { login } from "../services/auth.service";
import { getAccount } from "../services/account.service";
import { transfer } from "../services/transaction.service";
import { AccountBuilder } from "../builders/account.builder";
import { validateSchema } from "../utils/validator";
import { transactionSchema } from "../schemas/transaction.schema";

describe("Smart Banking - End to End Flow", () => {

  it("should login → fetch account → transfer → validate schema", async () => {

    // Step 1: Login
    const loginResponse = await login("john", "1234");
    expect(loginResponse.token).toBeDefined();

    // Step 2: Fetch Account
    const accountBefore = await getAccount();
    expect(accountBefore.balance).toBeGreaterThan(0);

    // Step 3: Transfer using Data Builder
    const payload = new AccountBuilder()
      .withAmount(500)
      .build();

    const transferResponse = await transfer(payload);

    // Step 4: Schema Validation
    validateSchema(transactionSchema, transferResponse);

    expect(transferResponse.status).toBe("SUCCESS");

    // Step 5: Verify Balance Reduced
    const accountAfter = await getAccount();
    expect(accountAfter.balance).toBe(accountBefore.balance - 500);

  });

  it("should fail for invalid login", async () => {
  await expect(
    login("invalidUser", "wrongPassword")
  ).rejects.toMatchObject({
    status: 401
});
});
});