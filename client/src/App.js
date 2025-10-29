// client/src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      axios.get('http://localhost:5000/api/profile')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['Authorization'];
        });
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <Router>
      <Header user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

function Header({ user, onLogout }) {
  const [showServices, setShowServices] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">СтройМастер</Link>
        <nav>
          <div className="services-dropdown" onMouseEnter={() => setShowServices(true)} onMouseLeave={() => setShowServices(false)}>
            <span>Услуги ▼</span>
            {showServices && (
              <ul className="dropdown-menu">
                <li>Фундамент</li>
                <li>Кладка стен</li>
                <li>Кровля</li>
                <li>Отделка</li>
                <li>Инженерные системы</li>
              </ul>
            )}
          </div>
          {user ? (
            <>
              <Link to="/profile" className="btn">ЛК</Link>
              <button onClick={onLogout} className="btn">Выйти</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn">Вход</Link>
              <Link to="/register" className="btn">Регистрация</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default App;