import { login } from "../services/auth.service";
import { ENV } from "../config/env";

export default async function globalSetup() {
  console.log("Performing Global Login Setup...");

  const response = await login("john", "1234");

  if (!response.token) {
    throw new Error("Global login failed");
  }

  console.log(`
====================================
 Execution Mode: ${ENV.MODE}
 Base URL: ${ENV.BASE_URL}
====================================
`);

  console.log("Global Login Successful");
}