import axios from "axios";

const API = "http://localhost:5000/api/users";

export const getUsers = () => axios.get(API);
export const addUser = (data) => axios.post(API, data);
export const deleteUser = (id) => axios.delete(`${API}/${id}`);
export const getUser = (id) => axios.get(`${API}/${id}`);
export const updateUser = (id, data) => axios.put(`${API}/${id}`, data);
