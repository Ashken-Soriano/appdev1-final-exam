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

      {/* ✅ HEADER FROM TEMPLATE */}
      <div id="header">
        <div className="flexrow-container">
          <div className="standard-theme theme-selector" />
          <div className="light-theme theme-selector" />
          <div className="darker-theme theme-selector" />
        </div>

        <h1 id="title">
          Just do it.
          <div id="border" />
        </h1>
      </div>

      {/* ✅ FORM + LIST */}
      <AddTodoForm />
      <TodoList />

    </div>
  );
};

export default Todos;