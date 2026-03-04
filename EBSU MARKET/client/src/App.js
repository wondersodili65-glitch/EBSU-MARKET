import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Auth from './pages/Auth';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const setAndStoreToken = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth setToken={setAndStoreToken} />} />
        <Route
          path="/protected"
          element={token ? <div>Protected content</div> : <Navigate to="/auth" />}
        />
      </Routes>
    </Router>
  );
}

export default App;