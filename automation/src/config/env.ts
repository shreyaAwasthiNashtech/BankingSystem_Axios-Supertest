import local from "./environments/local";
import remote from "./environments/remote";

export type ExecutionMode = "local" | "remote";

export interface Environment {
  BASE_URL: string;
  MODE: ExecutionMode;
}

const mode = process.env.MODE as ExecutionMode;

if (!mode) {
  throw new Error("MODE environment variable is required (local | remote)");
}

const environments: Record<ExecutionMode, Environment> = {
  local,
  remote
};

if (!environments[mode]) {
  throw new Error(`Invalid MODE provided: ${mode}`);
}

export const ENV: Environment = environments[mode];