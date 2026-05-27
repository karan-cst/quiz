import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { adminService } from "../../services/adminService.js";

// ─────────────────────────────────────────────────────────────────────────────
// THUNK
// Reads all filter/pagination state from Redux before calling the API.
// Components just dispatch fetchAdminUsers() — no arguments needed.
// ─────────────────────────────────────────────────────────────────────────────
export const fetchAdminUsers = createAsyncThunk(
  "admin/fetchUsers",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { page, limit, filter, search, sort, order } = getState().admin;
      const res = await adminService.getUsers({
        page,
        limit,
        filter,
        search,
        sort,
        order,
      });
      return res.data; // { users, pagination, stats }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load users.",
      );
    }
  },
);

// ─────────────────────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────────────────────
const initialState = {
  // ── Server data ───────────────────────────────────────────────────────
  users: [],
  stats: { total: 0, pending: 0, ongoing: 0, completed: 0 },
  pagination: {
    total: 0,
    totalPages: 1,
    page: 1,
    limit: 20,
    hasNext: false,
    hasPrev: false,
  },

  // ── Filter / search / sort params (sent to backend on every fetch) ────
  page: 1,
  limit: 20,
  filter: "all", // 'all' | 'pending' | 'ongoing' | 'completed'
  search: "",
  sort: "created_at",
  order: "desc",

  // ── Status ────────────────────────────────────────────────────────────
  loading: false,
  error: null,
};

// ─────────────────────────────────────────────────────────────────────────────
// SLICE
// ─────────────────────────────────────────────────────────────────────────────
const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    // Each of these resets to page 1 then the component re-dispatches fetchAdminUsers
    setFilter: (state, { payload }) => {
      state.filter = payload;
      state.page = 1; // reset to first page on filter change
    },
    setSearch: (state, { payload }) => {
      state.search = payload;
      state.page = 1;
    },
    setSort: (state, { payload: { sort, order } }) => {
      state.sort = sort;
      state.order = order;
      state.page = 1;
    },
    setPage: (state, { payload }) => {
      state.page = payload; // explicit page jump
    },
    setLimit: (state, { payload }) => {
      state.limit = payload;
      state.page = 1;
    },
    clearAdminError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.users = payload.users;
        state.pagination = payload.pagination;
        state.stats = payload.stats;
      })
      .addCase(fetchAdminUsers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to load users.";
      });
  },
});

export const {
  setFilter,
  setSearch,
  setSort,
  setPage,
  setLimit,
  clearAdminError,
} = adminSlice.actions;

// ─────────────────────────────────────────────────────────────────────────────
// SELECTORS
// ─────────────────────────────────────────────────────────────────────────────
export const selectAdminUsers = (state) => state.admin.users;
export const selectAdminStats = (state) => state.admin.stats;
export const selectAdminPagination = (state) => state.admin.pagination;
export const selectAdminLoading = (state) => state.admin.loading;
export const selectAdminError = (state) => state.admin.error;
export const selectAdminFilter = (state) => state.admin.filter;
export const selectAdminSearch = (state) => state.admin.search;
export const selectAdminSort = (state) => state.admin.sort;
export const selectAdminOrder = (state) => state.admin.order;
export const selectAdminPage = (state) => state.admin.page;
export const selectAdminLimit = (state) => state.admin.limit;

export default adminSlice.reducer;
