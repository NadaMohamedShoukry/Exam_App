import "server-only";

import axios from "axios";

export const createAxiosApiClient = (accessToken?: string) => {
  const api = axios.create({
    baseURL: process.env.API_BASE_URL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  api.interceptors.request.use(
    (config) => {
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong";

        // return Promise.reject(new Error(message));
      }
      console.error("Backend response:", error.response?.data);
      console.error("Backend status:", error.response?.status);
      return Promise.reject(error);
    },
  );

  return api;
};
