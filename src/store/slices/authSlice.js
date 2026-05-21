import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../services/authService.js";

// ─────────────────────────────────────────────────────────────────────────────
// ASYNC THUNKS
// ─────────────────────────────────────────────────────────────────────────────

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authService.register(payload);
      // Store access token in memory (not localStorage — XSS safe)
      window.__accessToken__ = res.data.accessToken;
      return res.data; // { user, accessToken }
    } catch (err) {
      const message =
        err.response?.data?.message || "Registration failed. Please try again.";
      const errors = err.response?.data?.errors || null;
      return rejectWithValue({ message, errors });
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authService.login(payload);
      window.__accessToken__ = res.data.accessToken;
      return res.data; // { user, accessToken }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Login failed. Please check your credentials.";
      return rejectWithValue({ message });
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      window.__accessToken__ = null;
    } catch (err) {
      // Even if the server call fails, clear client state
      window.__accessToken__ = null;
      return rejectWithValue(null);
    }
  },
);

export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authService.getMe();
      return res.data; // { user }
    } catch (err) {
      return rejectWithValue(null);
    }
  },
);

export const acceptTerms = createAsyncThunk(
  "auth/acceptTerms",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authService.acceptTerms();
      return res.data; // { user }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to accept terms.",
      );
    }
  },
);

// ─────────────────────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────────────────────

const initialState = {
  // ── User ──────────────────────────────────────────────────────────────
  user: null, // full user object from API
  isAuthenticated: false,

  // ── Loading states — one per async action ────────────────────────────
  loading: {
    login: false,
    register: false,
    logout: false,
    fetchMe: false,
    acceptTerms: false,
  },

  // ── Errors ────────────────────────────────────────────────────────────
  error: null, // general error message string
  fieldErrors: null, // array of { field, message } from validation

  // ── App init ──────────────────────────────────────────────────────────
  // isInitialized: false, // true after first fetchMe attempt (prevents flicker)
};

// ─────────────────────────────────────────────────────────────────────────────
// SLICE
// ─────────────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Call this when the axios interceptor fires an auth:logout event */
    clearAuth: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.fieldErrors = null;
    },
    clearErrors: (state) => {
      state.error = null;
      state.fieldErrors = null;
    },
  },
  extraReducers: (builder) => {
    // ── Register ────────────────────────────────────────────────────────
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading.register = true;
        state.error = null;
        state.fieldErrors = null;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.loading.register = false;
        state.user = payload.user;
        state.isAuthenticated = true;
        // state.isInitialized = true;
      })
      .addCase(registerUser.rejected, (state, { payload }) => {
        state.loading.register = false;
        state.error = payload?.message || "Registration failed.";
        state.fieldErrors = payload?.errors || null;
      });

    // ── Login ───────────────────────────────────────────────────────────
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading.login = true;
        state.error = null;
        state.fieldErrors = null;
      })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.loading.login = false;
        state.user = payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, { payload }) => {
        state.loading.login = false;
        state.error = payload?.message || "Login failed.";
      });

    // ── Logout ──────────────────────────────────────────────────────────
    builder
      .addCase(logoutUser.pending, (state) => {
        state.loading.logout = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        return { ...initialState }; // full resetisInitialized: true
      })
      .addCase(logoutUser.rejected, (state) => {
        return { ...initialState }; // still clear on failure isInitialized: true
      });

    // ── Fetch Me (app init) ─────────────────────────────────────────────
    // builder
    //   .addCase(fetchMe.pending, (state) => {
    //     state.loading.fetchMe = true;
    //   })
    //   .addCase(fetchMe.fulfilled, (state, { payload }) => {
    //     state.loading.fetchMe = false;
    //     state.user = payload.user;
    //     state.isAuthenticated = true;
    //     state.isInitialized = true;
    //   })
    //   .addCase(fetchMe.rejected, (state) => {
    //     state.loading.fetchMe = false;
    //     state.isAuthenticated = false;
    //     state.user = null;
    //     state.isInitialized = true;
    //   });

    // ── Accept Terms ────────────────────────────────────────────────────
    builder
      .addCase(acceptTerms.pending, (state) => {
        state.loading.acceptTerms = true;
      })
      .addCase(acceptTerms.fulfilled, (state, { payload }) => {
        state.loading.acceptTerms = false;
        state.user = payload.user; // updated user with hasAcceptedTerms: true
      })
      .addCase(acceptTerms.rejected, (state, { payload }) => {
        state.loading.acceptTerms = false;
        state.error = payload || "Failed to accept terms.";
      });
  },
});

export const { clearAuth, clearErrors } = authSlice.actions;

// ─────────────────────────────────────────────────────────────────────────────
// SELECTORS
// ─────────────────────────────────────────────────────────────────────────────

export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
// export const selectIsInitialized = (state) => state.auth.isInitialized;
export const selectAuthError = (state) => state.auth.error;
export const selectFieldErrors = (state) => state.auth.fieldErrors;
export const selectAuthLoading = (key) => (state) => state.auth.loading[key];
export const selectHasAcceptedTerms = (state) =>
  state.auth.user?.hasAcceptedTerms ?? false;

export default authSlice.reducer;
