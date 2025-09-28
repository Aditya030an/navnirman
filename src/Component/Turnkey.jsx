


import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import i1 from "./photo/turnkey.jpeg";
import i2 from "./photo/site22.jpg"
import i3 from "./photo/turnkey3.jpeg";
import i4 from "./photo/turnkey4.jpeg";
import i5 from "./photo/turnkey5.jpeg";
import i7 from "./photo/turnkey7.jpeg";
import i8 from "./photo/turnkey8.jpeg";
import i9 from "./photo/turnkey9.jpeg";
import i10 from "./photo/turnkey10.jpeg";
import i11 from "./photo/turnkey11.jpeg";
import i12 from "./photo/turnkey12.jpeg";
import i13 from "./photo/turnkey13.jpeg";

gsap.registerPlugin(ScrollTrigger);

const Turnkey = () => {
  const scrollRef = useRef(null);
  const designRef = useRef(null);
  const videoRef = useRef(null);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [i1, i2, i4, i7, i8];
  const image1 = [i10, i9, i11, i12, i5, i13];

  // Auto Image Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Animations
  useEffect(() => {
    [designRef, videoRef].forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { scale: 1 },
          {
            scale: 1.05,
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          }
        );
      }
    });
  }, []);

  // Scroll Function
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-white to-gray-100 p-6 md:p-12 mt-16">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
        {/* Left Section */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">What We Offer</h1>
          <h2 className="text-lg text-gray-600 mb-6">Services</h2>
          <h3 className="text-2xl font-semibold mb-4">Turnkey Construction</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            TURNKEY CONSTRUCTION: A STRESS-FREE SOLUTION. <br />
            Your Vision, Our Expertise—Delivered Hassle-Free. <br />
            At Navnirman, we provide comprehensive project management services, overseeing every phase from initial concept to final completion.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our dedicated team ensures high-quality standards. We handle design planning, material selection, on-site execution, and final finishes—delivering turnkey spaces that are ready for immediate use.
          </p>
        </div>

        {/* Right Section - Auto Image Carousel */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-[350px] md:w-[450px] h-[350px] md:h-[450px] overflow-hidden rounded-xl shadow-lg">
            <img
              key={currentImage}
              src={images[currentImage]}
              alt="Project Image"
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-110"
            />
          </div>
        </div>
      </div>

      {/* Project Gallery */}
      <div className="mt-10 relative">
        <h2 className="text-3xl font-bold text-center mb-6">Our Design Portfolio</h2>
        <div
          className="flex gap-6 overflow-x-auto scrollbar-hide px-6"
          ref={scrollRef}
        >
          {image1.map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[240px] md:w-[280px] h-[300px] md:h-[350px] bg-gray-200 rounded-lg overflow-hidden shadow-xl hover:scale-105 transform transition duration-300"
            >
              <img
                src={img}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition"
        >
          <FaChevronLeft size={20} />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Turnkey;