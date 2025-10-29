// src/pages/Profile.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Profile() {
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    // Загружаем профиль при открытии страницы
    axios.get('http://localhost:5000/api/profile')
      .then(res => {
        setFullName(res.data.fullName || '');
        setBio(res.data.bio || '');
        setAvatar(res.data.avatar || '');
      })
      .catch(err => {
        alert('Сначала войдите в систему');
        window.location.href = '/login';
      });
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setAvatar(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('fullName', fullName);
    formData.append('bio', bio);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput?.files[0]) {
      formData.append('avatar', fileInput.files[0]);
    }

    try {
      const res = await axios.put('http://localhost:5000/api/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Обновляем аватар из ответа сервера
      setAvatar(res.data.avatar);
      alert('Сохранено!');
    } catch (err) {
      alert('Ошибка');
    }
  };

  return (
    <div className="form-container">
      <h2>Личный кабинет</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img
            src={avatar.startsWith('http') ? avatar : (avatar ? `http://localhost:5000${avatar}` : 'https://via.placeholder.com/100')}
            alt="Аватар"
            width="100"
            onError={(e) => e.target.src = 'https://via.placeholder.com/100'}
          />
          <br />
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        <input
          type="text"
          placeholder="ФИО"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <textarea
          placeholder="О себе"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows="4"
        />
        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
}