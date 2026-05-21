import api from "./api.js";

export const authService = {
  register: async (payload) => {
    // payload: { name, email, mobile }
    const { data } = await api.post("/auth/register", payload);
    return data;        // { success, message, data: { user, accessToken } }
  },

  login: async (payload) => {
    // payload: { identifier, password }  — identifier can be email OR mobile
    const { data } = await api.post("/auth/login", payload);
    return data;
  },

  logout: async () => {
    const { data } = await api.post("/auth/logout");
    return data;
  },

  getMe: async () => {
    const { data } = await api.get("/auth/me");
    return data;
  },

  refreshToken: async () => {
    const { data } = await api.post("/auth/refresh");
    return data;
  },

  acceptTerms: async () => {
    const { data } = await api.patch("/auth/accept-terms", { hasAcceptedTerms: true });
    return data;
  },
};
