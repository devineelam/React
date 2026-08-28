import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Page / Feature Imports (Fixed file paths)
import DynamicButton from './Components/DynamicButton';
import StatusMessage from './Components/StatusMessage';
import TodoList from './Components/TodoList';
import LandingPage from './Components/LandingPage';
function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '15px', padding: '15px', background: '#f0f0f0' }}>
        <Link to="/">Task 1: Dynamic Button</Link>
        <Link to="/status">Task 2: Status Props</Link>
        <Link to="/todo">Task 3: Class Todo List</Link>
        <Link to="/landing">Task 4: Landing Page</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<DynamicButton />} />
          <Route path="/status" element={
            <div>
              <h3>Task 2: Conditional Styling</h3>
              <StatusMessage status="success" />
              <br />
              <StatusMessage status="warning" />
              <br />
              <StatusMessage status="error" />
            </div>
          } />
          <Route path="/todo" element={<TodoList />} />
          <Route path="/landing" element={<LandingPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;