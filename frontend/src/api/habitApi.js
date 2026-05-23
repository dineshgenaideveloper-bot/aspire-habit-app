import axiosClient from "./axiosClient";

export const getHabitsApi = () => {
  return axiosClient.get("/habits");
};

export const createHabitApi = (data) => {
  return axiosClient.post("/habits", data);
};

export const updateHabitApi = (id, data) => {
  return axiosClient.put(`/habits/${id}`, data);
};

export const completeHabitApi = (id) => {
  return axiosClient.patch(`/habits/${id}/complete`);
};

export const deleteHabitApi = (id) => {
  return axiosClient.delete(`/habits/${id}`);
};