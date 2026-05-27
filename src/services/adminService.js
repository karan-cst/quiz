import api from "./api.js";

export const adminService = {
  /**
   * GET /api/admin/users
   *
   * All params are optional — omit to use backend defaults.
   * @param {object} params
   * @param {number}  params.page    — 1-based page number (default 1)
   * @param {number}  params.limit   — rows per page (default 20, max 100)
   * @param {string}  params.filter  — 'all'|'pending'|'ongoing'|'completed'
   * @param {string}  params.search  — partial match on name/email/mobile
   * @param {string}  params.sort    — 'created_at'|'full_name'|'course_progress_percent'|'last_login_at'
   * @param {string}  params.order   — 'asc'|'desc'
   */
  getUsers: async (params = {}) => {
    // Strip empty strings so the URL stays clean
    const clean = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined)
    );
    const { data } = await api.get("/admin/users", { params: clean });
    return data; // { success, message, data: { users, pagination, stats } }
  },

  getStats: async () => {
    const { data } = await api.get("/admin/stats");
    return data;
  },

  getUserDetail: async (userId) => {
    const { data } = await api.get(`/admin/users/${userId}`);
    return data;
  },

  getRecentActivity: async (limit = 20) => {
    const { data } = await api.get("/admin/activity", { params: { limit } });
    return data;
  },
};
