import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchTodos } from '../features/todosSlice';
import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';

const Todos = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="todo-container">
      <h2>Todo List</h2>
      <AddTodoForm />
      <TodoList />
    </div>
  );
};

export default Todos;