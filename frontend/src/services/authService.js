import api from "../api/client";

export const loginRequest = async (data) => {
  const response = await api.post("/login", data);
  return response.data;
};

export const registerRequest = async (data) => {
  const response = await api.post("/register", data);
  return response.data;
};

export const logoutRequest = async () => {
  const response = await api.post("/logout");
  return response.data;
};

export const meRequest = async () => {
  const response = await api.get("/me");
  return response.data;
};

// Compat exports for components that import login/register/logout
export const login = loginRequest;
export const register = registerRequest;
export const logout = logoutRequest;
