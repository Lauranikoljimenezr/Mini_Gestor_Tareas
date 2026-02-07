import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginRequest, registerRequest, logoutRequest, meRequest } from "../services/authService";

const tokenFromStorage = localStorage.getItem("token");

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      return await loginRequest(credentials);
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      return await registerRequest(data);
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      await logoutRequest();
    }
  }
);

export const loadMe = createAsyncThunk(
  "auth/loadMe",
  async () => await meRequest()
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: tokenFromStorage || null,
    isAuthenticated: !!tokenFromStorage,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        if (action.payload?.errors?.email) {
          state.error = action.payload.errors.email[0];
        } else if (action.payload?.errors?.password) {
          state.error = action.payload.errors.password[0];
        } else {
          state.error =
            action.payload?.message ||
            "Credenciales invalidas";
        }
      })
      .addCase(register.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        if (action.payload?.errors?.email) {
          state.error = "El correo ya esta registrado";
        } else if (action.payload?.errors?.password) {
          state.error = action.payload.errors.password[0];
        } else if (action.payload?.errors?.name) {
          state.error = action.payload.errors.name[0];
        } else {
          state.error =
            action.payload?.message ||
            "No se pudo registrar";
        }
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
        localStorage.removeItem("token");
      })
      .addCase(loadMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadMe.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(loadMe.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        localStorage.removeItem("token");
      });
  },
});

export default authSlice.reducer;
