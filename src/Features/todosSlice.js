import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_APP_API_URL}/todos`;

// ✅ GET all todos
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

// ✅ ADD todo
export const addTodo = createAsyncThunk('todos/addTodo', async (newTodo) => {
  const response = await axios.post(API_URL, newTodo);
  return response.data;
});

// ✅ UPDATE todo
export const updateTodo = createAsyncThunk('todos/updateTodo', async (todo) => {
  const response = await axios.put(`${API_URL}/${todo.id}`, todo);
  return response.data;
});

// ✅ DELETE todo
export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

// ✅ TOGGLE todo (NEW)
export const toggleTodo = createAsyncThunk(
  'todos/toggleTodo',
  async (id, { getState }) => {
    const state = getState();
    const todo = state.todos.items.find((t) => t.id === id);

    const updatedTodo = { ...todo, completed: !todo.completed };

    const response = await axios.put(`${API_URL}/${id}`, updatedTodo);
    return response.data;
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      // ✅ FETCH
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to load todos';
      })

      // ✅ ADD
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // ✅ UPDATE
      .addCase(updateTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      // ✅ TOGGLE (NEW)
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      // ✅ DELETE
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export default todosSlice.reducer;