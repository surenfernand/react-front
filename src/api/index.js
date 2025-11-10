import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

// Product APIs
export const getAllProducts = () => {
  return axios.get(`${API_BASE}/get-products`);
};

export const createProduct = (data) => {
  return axios.post(`${API_BASE}/save-product`, data);
};

// (Optional) — You can later add these if needed
export const updateProduct = (id, data) => {
  return axios.put(`${API_BASE}/update-product/${id}`, data);
};

export const deleteProduct = (id) => {
  return axios.delete(`${API_BASE}/delete-product/${id}`);
};
