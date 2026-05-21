import api from "./api";

export const moduleService = {
  getAll: async () => {
    const { data } = await api.get("/modules");
    return data; // full response — caller reads data.data
  },

  getById: async (moduleId) => {
    const { data } = await api.get(`/modules/${moduleId}`);
    return data;
  },
  updateVideoProgress: async (moduleId, { watchedSeconds, isComplete }) => {
    const { data } = await api.patch(`/modules/${moduleId}/video-progress`, {
      watchedSeconds,
      isComplete,
    });
    return data;
  },
};
