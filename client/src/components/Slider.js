// client/src/components/Slider.js
import React, { useState, useEffect } from 'react';

const images = [
  'https://s3.stroi-news.ru/img/panoramnie-kartinki-1.jpg',
  'https://cs8.pikabu.ru/post_img/big/2016/03/29/6/1459241134114051877.jpg',
  'https://panoramacity.ru/wp-content/uploads/2016/07/2725535_panoramnye-vidy-moskvy%201.jpg'
];

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Меняем каждые 3 секунды

    return () => clearInterval(interval); // Очистка при размонтировании
  }, []);

  return (
    <div className="slider">
      <img
        src={images[currentIndex]}
        alt={`Слайд ${currentIndex + 1}`}
        className="slider-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/1600x900?text=Стройка';
        }}
      />
      <div className="slider-overlay">
        <h1>СтройМастер</h1>
        <p>Надёжное строительство под ключ</p>
      </div>
      <div className="slider-dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}