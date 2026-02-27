import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login/Login';
import './App.css';

// Placeholder if you don't have a Dashboard file yet
const Dashboard = () => <h1>Dashboard</h1>;

function App() {
  return (
    <Routes>
      <Route path="/" element={<div className="login-theme"><Login /></div>} />
      <Route path="/dashboard" element={<div className="dashboard-theme"><Dashboard /></div>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;