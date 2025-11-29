import axios from 'axios';

const API_URL = `${import.meta.env.VITE_APP_API_URL}/todos`;

export const getTodos = () => {
  return axios.get(API_URL);
};

export const createTodo = (todo) => {
  return axios.post(API_URL, todo);
};

export const updateTodoById = (id, updatedTodo) => {
  return axios.put(`${API_URL}/${id}`, updatedTodo);
};

export const deleteTodoById = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};