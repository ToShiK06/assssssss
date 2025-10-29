// src/pages/Home.js
import React from 'react';
import Slider from '../components/Slider';

export default function Home() {
  return (
    <div>
      <Slider />
      <div className="container">
        <h2>О компании</h2>
        <p>Мы — команда профессионалов с 10-летним опытом в строительстве частных и коммерческих объектов. Гарантируем качество, соблюдение сроков и прозрачность цен.</p>
      </div>
    </div>
  );
}