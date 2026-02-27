import { ENV } from "../config/env";
import { axiosClient, setToken as setAxiosToken } from "./axiosClient";
import {
  supertestClient,
  setToken as setSupertestToken,
  authHeader
} from "./supertestClient";
import { ApiError } from "../utils/apiError";
import { validateSchema } from "../utils/validator";

/**
 * Unified token setter for both execution modes
 */
export const setToken = (newToken: string) => {
  setAxiosToken(newToken);
  setSupertestToken(newToken);
};

/**
 * Normalize Axios & Supertest responses
 */
const extractData = <T>(response: unknown): T => {
  if (
    typeof response === "object" &&
    response !== null &&
    "data" in response
  ) {
    return (response as { data: T }).data;
  }

  if (
    typeof response === "object" &&
    response !== null &&
    "body" in response
  ) {
    return (response as { body: T }).body;
  }

  return response as T;
};

/**
 * Centralized API abstraction layer
 */
export const apiClient = {
  get: async <T>(url: string, schema?: object): Promise<T> => {
    console.log(`GET ${url} [${ENV.MODE}]`);

    let response;

    if (ENV.MODE === "remote") {
      try {
         response = await axiosClient.get<T>(url);
        // return extractData<T>(response);
      } catch (error: any) {
        throw new ApiError(
          error.response?.data?.message || "GET request failed",
          error.response?.status || 500,
          error.response?.data
        );
      }
    } else{
     response = await supertestClient()
      .get(url)
      .set(authHeader());

    if (response.status >= 400) {
      throw new ApiError(
        response.body?.message || "GET request failed",
        response.status,
        response.body
      );
    }
}

    const data = extractData<T>(response);

    if (schema) {
      validateSchema(schema, data);
    }

    return data;
  },

  post: async <T, B extends Record<string, any> | string | undefined = Record<string, any>>(
    url: string,
    body: B,
    schema?: object
  ): Promise<T> => {
    console.log(`POST ${url} [${ENV.MODE}]`);

    let response;

    if (ENV.MODE === "remote") {
      try {
        response = await axiosClient.post<T>(url, body);
        // return extractData<T>(response);
      } catch (error: any) {
        throw new ApiError(
          error.response?.data?.message || "POST request failed",
          error.response?.status || 500,
          error.response?.data
        );
      }
    }else {
    response = await supertestClient()
      .post(url)
      .send(body)
      .set(authHeader());

    if (response.status >= 400) {
      throw new ApiError(
        response.body?.message || "POST request failed",
        response.status,
        response.body
      );
    }
}

    const data = extractData<T>(response);

    if (schema) {
      validateSchema(schema, data);
    }

    return data;
  }
};