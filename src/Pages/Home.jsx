import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to the Todo App</h1>
      <p>Your APPDEV1 Final Exam Project</p>

      <div style={{ marginTop: '1.5rem' }}>
        <Link to="/login" style={{ marginRight: '1rem' }}>
          Go to Login
        </Link>

        <Link to="/todos">
          View Todos
        </Link>
      </div>
    </div>
  );
};

export default Home;