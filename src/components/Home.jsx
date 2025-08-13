import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Prev Arrow
function PrevArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
    >
      &lt;
    </button>
  );
}

// Custom Next Arrow
function NextArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-700"
    >
      &gt;
    </button>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Only first five images
  const slides = [
    { img: "/images/p1.avif", quote: "Code is like humor. When you have to explain it, it’s bad." },
    { img: "/images/p2.avif", quote: "First, solve the problem. Then, write the code." },
    { img: "/images/p3.jpg", quote: "Talk is cheap. Show me the code." },
    { img: "/images/p4.jpg", quote: "Experience is the name everyone gives to their mistakes." },
    { img: "/images/p5.jpg", quote: "Clean code always looks like it was written by someone who cares." }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    centerMode: true,
    centerPadding: "0px",
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 2500,
    beforeChange: (_, next) => setActiveSlide(next),
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-6 relative">
      <h1 className="text-4xl font-bold mb-8 text-center">Welcome to DevPath</h1>
      <div className="w-full max-w-7xl relative">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="px-2">
              <div
                className={`relative rounded-lg overflow-hidden shadow-lg group transition-transform duration-500 ${
                  index === activeSlide ? "scale-110 opacity-100" : "scale-90 opacity-60"
                }`}
              >
                <img
                  src={slide.img}
                  alt="Coding Inspiration"
                  className="w-full h-[300px] object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-lg italic text-center">{slide.quote}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
