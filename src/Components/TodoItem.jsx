import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../features/todosSlice';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  return (
    <div className="todo">
      <li className={todo.completed ? "completed" : ""}>
        {todo.title}
      </li>

      <button className="delete-btn" onClick={handleDelete}>
        <i className="fas fa-trash"></i>
      </button>

      <button className="check-btn" onClick={handleToggle}>
        <i className="fas fa-check"></i>
      </button>
    </div>
  );
};

export default TodoItem;