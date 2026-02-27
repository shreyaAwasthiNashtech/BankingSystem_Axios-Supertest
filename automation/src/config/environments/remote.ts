import { Environment } from "../env";

const remote: Environment = {
  BASE_URL: process.env.BASE_URL || "",
  MODE: "remote"
};

export default remote;