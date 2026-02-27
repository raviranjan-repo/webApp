import { useState } from "react";
import "../styles/Heros.css";
const Heros = () => {
  const slides = [
    {
      title: "Welcome to Our Website",
      text: "We build amazing React applications.",
      pageUrl: "products.html",
      pageUrlText: "Explore Our Products",
      bg: "#3b82f6",
    },
    {
      title: "Modern Design",
      text: "Clean and professional UI design.",
      pageUrl: "products.html",
      pageUrlText: "Explore Our Modern Design",
      bg: "#10b981",
    },
    {
      title: "Fast Performance",
      text: "Optimized and scalable solutions.",
      pageUrl: "products.html",
      pageUrlText: "Explore Our Fast Performance",
      bg: "#f59e0b",
    },
    {
      title: "Welcome to Aartech Business Solutions",
      text: "Your Trusted Partner for Premium Printing Solutions",
      pageUrl: "products.html",
      pageUrlText: "Explore Our Products",
      bg: "#f59e0b",
    },
  ];
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };
  return <section className="hero">
      <button className="arrow left" onClick={handlePrev}>
        ❮
      </button>
        <div className="hero-content">
            <h1>{slides[current].title}</h1>
            <p>{slides[current].text}</p>
            <a href={slides[current].pageUrl} className="btn btn-primary">{slides[current].pageUrlText}</a>
      <button className="arrow right" onClick={handleNext}>
        ❯
      </button>
        </div>
    </section>;
};
export default Heros;