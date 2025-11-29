import { configureStore } from '@reduxjs/toolkit'; // ✅ correct import
import todosReducer from '../features/todosSlice'; // ✅ correct relative path

export const store = configureStore({
  reducer: {
    todos: todosReducer, // ✅ reducer key matches your slice name
  },
});

export default store; // ✅ exported for use in main.jsx