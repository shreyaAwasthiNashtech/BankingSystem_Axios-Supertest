import request from "supertest";
import { ENV } from "../config/env";

describe("Smoke Test - API Running", () => {
  it("should return 200 from root endpoint", async () => {
    const response = await request(ENV.BASE_URL.replace("/api", ""))
      .get("/");

    expect(response.status).toBe(200);
  });
});