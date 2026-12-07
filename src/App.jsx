import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>IMAGE CAROUSEL</h1>
      <p className="subtitle">Explore Beautiful Moments</p>

      <div className="carousel">
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
        />

        <button className="prev" onClick={previousImage}>
          ❮
        </button>

        <button className="next" onClick={nextImage}>
          ❯
        </button>
      </div>

      <p className="image-info">
        Image {currentIndex + 1} / {images.length}
      </p>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={currentIndex === index ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;