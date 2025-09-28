


import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import i1 from "./photo/interior1.jpeg";
import i2 from "./photo/interior2.jpeg";
import i3 from "./photo/interior3.jpeg";

import i5 from "./photo/interior5.jpeg";
import i6 from "./photo/interior6.png";
import i7 from "./photo/interior7.jpeg";
import i8 from "./photo/interior8.jpeg";
import i9 from "./photo/interior9.jpeg";
import i10 from "./photo/interior10.jpeg";
import i11 from "./photo/interior11.jpeg";
import i12 from "./photo/interior12.jpeg";
import i13 from "./photo/interior13.jpeg";
import i14 from "./photo/interior14.jpeg";
import i15 from "./photo/interior15.jpeg";
import ine from "./photo/in.jpeg";
import ine3 from "./photo/in1.jpeg";
import ine4 from "./photo/in2.jpeg";





gsap.registerPlugin(ScrollTrigger);

const images = [i11, i12, i13, i7, i8, i9, i10, i6];
const images1 = [i1, i2, i3, i5, i14, i15,ine,,ine3,ine4];


function Turnkey() {
  const designRef = useRef(null);
  const videoRef = useRef(null);
  const scrollRef = useRef(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (designRef.current) {
      gsap.fromTo(
        designRef.current,
        { scale: 1 },
        {
          scale: 1.05,
          scrollTrigger: {
            trigger: designRef.current,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        }
      );
    }

    if (videoRef.current) {
      gsap.fromTo(
        videoRef.current,
        { scale: 1 },
        {
          scale: 1.05,
          scrollTrigger: {
            trigger: videoRef.current,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-50 via-white to-gray-50 p-6 md:p-12 mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-[Tinos] font-bold text-gray-800 mb-6">
            What We Offer
          </h1>
          <h2 className="text-xl font-[Tinos] text-gray-600 mb-6">Services</h2>
          <h3 className="text-2xl font-[Tinos] font-semibold text-gray-800 mb-6">
            Interior Designing
          </h3>
          <p className="text-lg font-[Tinos] text-gray-700 leading-relaxed mb-6">
             We create interiors that are not just aesthetically pleasing but also useful, comfortable, and deeply connected to the people who use them.
             From thoughtful and tailor made drawings, space planning to material selection and execution, we handle every detail with care. We focus on seamless layouts, ambient lighting, and elegant  design elements to craft interiors that feel natural and evergreen.

           </p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-[450px] h-[450px] overflow-hidden rounded-xl shadow-lg">
            <img
              key={currentImage}
              src={images1[currentImage]}
              alt="Project Image"
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-110"
            />
          </div>
        </div>
      </div>
      <div className="overflow-hidden mt-10 relative">
        <h2 className="text-3xl font-[Tinos] font-bold text-center mb-8">Our Design Portfolio</h2>
        <div className="flex items-center justify-between relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700 transition"
          >
            &#8592;
          </button>
          <div className="flex gap-6 overflow-x-scroll scroll-smooth px-12" ref={scrollRef}>
            {images.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] h-[350px] bg-gray-200 rounded-lg overflow-hidden shadow-xl hover:scale-105 transform transition duration-300"
              >
                <img
                  src={image}
                  alt={`Gallery Image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <button
            onClick={scrollRight}
            className="absolute right-0 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700 transition"
          >
            &#8594;
          </button>
        </div>
      </div>
    
    </div>
  );
}

export default Turnkey;
