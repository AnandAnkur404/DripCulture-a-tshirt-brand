import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const storedToken = localStorage.getItem("verdant_token");
const storedUser = localStorage.getItem("verdant_user");

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("verdant_token", data.token);
      localStorage.setItem("verdant_user", JSON.stringify(data.user));
      return data;
    } catch (e) {
      const d = e.response?.data?.detail;
      return rejectWithValue(typeof d === "string" ? d : "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API}/auth/register`, { name, email, password });
      // After register, login to get token
      const login = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("verdant_token", login.data.token);
      localStorage.setItem("verdant_user", JSON.stringify(login.data.user));
      return { token: login.data.token, user: data };
    } catch (e) {
      const d = e.response?.data?.detail;
      return rejectWithValue(typeof d === "string" ? d : "Registration failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser ? JSON.parse(storedUser) : null,
    token: storedToken || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("verdant_token");
      localStorage.removeItem("verdant_user");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false; s.user = a.payload.user; s.token = a.payload.token;
      })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.loading = false; s.user = a.payload.user; s.token = a.payload.token;
      })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
