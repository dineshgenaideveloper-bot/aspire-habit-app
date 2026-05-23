import axiosClient from "./axiosClient";

export const registerApi = (data) => axiosClient.post("/auth/register", data);
export const loginApi = (data) => axiosClient.post("/auth/login", data);
export const getMeApi = () => axiosClient.get("/auth/me");
export const updateProfileApi = (data) => axiosClient.put("/auth/profile", data);
export const changePasswordApi = (data) =>
  axiosClient.put("/auth/change-password", data);

export const sendOtpApi = (data) =>
  axiosClient.post("/auth/forgot-password/send-otp", data);

export const verifyOtpApi = (data) =>
  axiosClient.post("/auth/forgot-password/verify-otp", data);

export const resetPasswordApi = (data) =>
  axiosClient.post("/auth/forgot-password/reset-password", data);

