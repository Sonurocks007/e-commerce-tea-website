import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_API!;
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
}

interface AuthResponse {
  access_token: string;
  user: User;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// LOGIN with email
export const loginUser = createAsyncThunk<
  AuthResponse,
  { email: string; password: string },
  { rejectValue: string }
>("auth/loginUser", async ({ email, password }, thunkAPI) => {
  try {
    const response = await axios.post(`${API}/auth/login`, { email, password });
    return response.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Invalid email or password"
      );
    }
    return thunkAPI.rejectWithValue("Something went wrong");
  }
});

// SIGNUP with email
export const signupUser = createAsyncThunk<
  AuthResponse,
  {
    firstName: string;
    lastName?: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
  },
  { rejectValue: string }
>("auth/signupUser", async (data, thunkAPI) => {
  try {
    const response = await axios.post(`${API}/auth/signup`, data);
    return response.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Signup failed");
    }
    return thunkAPI.rejectWithValue("Something went wrong");
  }
});

// GOOGLE LOGIN
export const loginWithGoogle = createAsyncThunk<
  AuthResponse,
  { token: string },
  { rejectValue: string }
>("auth/googleLogin", async (data, thunkAPI) => {
  try {
    const response = await axios.post(`${API}/auth/google/login`, data);
    return response.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Google login failed");
    }
    return thunkAPI.rejectWithValue("Something went wrong");
  }
});

// GOOGLE SIGNUP 
export const signupWithGoogle = createAsyncThunk<
  AuthResponse,
  { token: string },
  { rejectValue: string }
>("auth/googleSignup", async (data, thunkAPI) => {
  try {
    const response = await axios.post(`${API}/auth/google/signup`, data);
    return response.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Google signup failed");
    }
    return thunkAPI.rejectWithValue("Something went wrong");
  }
});

// SLICE
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    loadUserFromStorage: (state) => {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      if (token && user) {
        state.accessToken = token;
        state.user = JSON.parse(user);
        state.isAuthenticated = true;
      }
    },
  },
  extraReducers: (builder) => {
    const fulfilledCase = (state: AuthState, action: PayloadAction<AuthResponse>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.access_token;
      state.isAuthenticated = true;

      localStorage.setItem("token", action.payload.access_token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    };

    const rejectedCase = (state: AuthState, action: PayloadAction<string | undefined>) => {
      state.loading = false;
      state.error = action.payload || "Something went wrong";
    };

    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, fulfilledCase)
      .addCase(loginUser.rejected, rejectedCase)

      // SIGNUP
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, fulfilledCase)
      .addCase(signupUser.rejected, rejectedCase)

      // GOOGLE LOGIN
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithGoogle.fulfilled, fulfilledCase)
      .addCase(loginWithGoogle.rejected, rejectedCase)

      // GOOGLE SIGNUP
      .addCase(signupWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupWithGoogle.fulfilled, fulfilledCase)
      .addCase(signupWithGoogle.rejected, rejectedCase);
  },
});

export const { logout, loadUserFromStorage } = authSlice.actions;
export default authSlice.reducer;
