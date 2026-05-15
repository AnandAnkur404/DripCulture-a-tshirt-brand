import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API}/auth/me`, { withCredentials: true });
      return data;
    } catch (e) {
      return rejectWithValue("not_authed");
    }
  }
);

export const exchangeSession = createAsyncThunk(
  "auth/exchangeSession",
  async (sessionId, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        `${API}/auth/session`,
        null,
        { headers: { "X-Session-ID": sessionId }, withCredentials: true }
      );
      return data;
    } catch (e) {
      return rejectWithValue("Session exchange failed");
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await axios.post(`${API}/auth/logout`, null, { withCredentials: true });
    } catch {}
    return true;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    status: "idle", // idle | loading | authed | unauthed
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.pending, (s) => { s.status = "loading"; })
      .addCase(fetchMe.fulfilled, (s, a) => { s.status = "authed"; s.user = a.payload; })
      .addCase(fetchMe.rejected, (s) => { s.status = "unauthed"; s.user = null; })
      .addCase(exchangeSession.fulfilled, (s, a) => { s.status = "authed"; s.user = a.payload; })
      .addCase(exchangeSession.rejected, (s) => { s.status = "unauthed"; })
      .addCase(logoutUser.fulfilled, (s) => { s.status = "unauthed"; s.user = null; });
  },
});

export default authSlice.reducer;
