# Ex05 Image Carousel
## Date:

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
app.jsx

```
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


```
app.css

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #141e30, #243b55);
  min-height: 100vh;
}

.container {
  text-align: center;
  padding: 60px 20px;
  color: white;
}

h1 {
  font-size: 38px;
  letter-spacing: 3px;
  margin-bottom: 10px;
}

.subtitle {
  color: #b8c7d9;
  margin-bottom: 35px;
  font-size: 17px;
}

.carousel {
  position: relative;
  width: 700px;
  max-width: 95%;
  margin: auto;
  overflow: hidden;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.carousel img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}

button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  color: #243b55;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #00d4ff;
  transform: translateY(-50%) scale(1.1);
}

.prev {
  left: 15px;
}

.next {
  right: 15px;
}

.image-info {
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
}

.dots {
  margin-top: 15px;
}

.dot {
  display: inline-block;
  height: 11px;
  width: 11px;
  background: #8294a8;
  border-radius: 50%;
  margin: 0 6px;
  cursor: pointer;
}

.dot.active {
  background: #00d4ff;
  transform: scale(1.3);
}

@media (max-width: 600px) {
  .carousel img {
    height: 250px;
  }

  h1 {
    font-size: 28px;
  }
}


```

## OUTPUT
![alt text](<Screenshot 2026-12-08 002059-1.png>)
![alt text](<Screenshot 2026-12-08 002118.png>)
![alt text](<Screenshot 2026-12-08 002134.png>)
![alt text](<Screenshot 2026-12-08 002149.png>)
![alt text](<Screenshot 2026-12-08 002222.png>)
## RESULT
The program for creating Image Carousel using React is executed successfully.
