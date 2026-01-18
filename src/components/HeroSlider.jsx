import { useEffect, useState } from "react";
import "./HeroSlider.css";

// Import your local images correctly
import image from "../assets/image.png";
import image1 from "../assets/image1.png";
import image3 from "../assets/image3.png";

function HeroSlider() {
  const images = [image, image1, image3]; // Local images

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="hero-slider">
      <img src={images[index]} alt={`slider-${index}`} />
    </div>
  );
}

export default HeroSlider;
