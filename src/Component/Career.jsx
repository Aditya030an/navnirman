



import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import i2 from "./photo/consult2.jpeg";
import i1 from "./photo/consult3.jpeg";
import i4 from "./photo/consult4.jpeg";
import i7 from "./photo/consult7.jpeg";
import i8 from "./photo/consult8.jpeg";
import i6 from "./photo/i6.jpg";
import ac1 from "./photo/ac.jpeg"
import ac from "./photo/ac.jpg"
import ac2 from "./photo/ac2.jpg"



gsap.registerPlugin(ScrollTrigger);

const Turnkey = () => {
  const scrollRef = useRef(null);
  const designRef = useRef(null);
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [ac1,ac,ac2 ];
  const image1 = [i2,i1,i7,i8,i6 ];


  // Auto Image Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // GSAP Animations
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
    <div className="min-h-screen bg-gradient-to-r from-gray-50 via-white to-gray-50 p-6 md:p-12 mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <div className="w-full md:w-2/3">
  <h1 className="text-4xl md:text-5xl font-[Tinos] font-bold mb-4 text-gray-900">
    What We Offer
  </h1>
  <h2 className="text-lg text-gray-600 font-[Tinos] mb-8">Services</h2>
  <h3 className="text-2xl font-semibold font-[Tinos] mb-4">
    Architecture Consultancy
  </h3>
  <p className="text-gray-700 font-[Tinos] leading-relaxed mb-6">
    At Navnirman Architects, we offer comprehensive architectural planning services, including detailed drawings and high-quality renderings, at competitive market rates. Our services are designed to provide clients with a clear and precise visualization of their projects, ensuring informed decision-making and effective project execution.
  </p>

  <h3 className="text-2xl font-[Tinos] font-semibold  mb-4 text-gray-900">
    Our Drawing and Rendering Services Include
  </h3>
  <ul className="list-disc list-inside text-gray-700 font-[Tinos] space-y-2">
    <li>
      <span className="font-semibold font-[Tinos] text-gray-900">Detailed Architectural Drawings:</span> We create precise floor plans, elevations, and sections that serve as the foundation for your project.
    </li>
    <li>
      <span className="font-semibold font-[Tinos] text-gray-900">3D Renderings:</span> Our photorealistic 3D renderings provide a vivid representation of the final project, allowing you to visualize the design in detail.
    </li>
    <li> 
      <span className="font-semibold font-[Tinos] text-gray-900">Conceptual Sketches:</span> Early-stage sketches to explore design ideas and concepts.
    </li>
    <li>
      <span className="font-semibold font-[Tinos] text-gray-900">Technical Documentation:</span> Comprehensive documents that detail specifications, materials, and construction methods.
    </li>
  </ul>  {/* ✅ Closing </ul> tag added */}
</div>

        {/* Right Section - Auto Image Carousel */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-[450px] h-[450px] overflow-hidden rounded-xl shadow-lg">
            <img
              key={currentImage}
              src={images[currentImage]}
              alt="Project Image"
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-110"
            />
          </div>
        </div>
      </div>

      {/* Project Gallery with Buttons */}
      <div className="overflow-hidden mt-10 font-[Tinos] relative">
        <h2 className="text-3xl font-bold text-center mb-8">
        Our Design Portfolio
        </h2>

        <div
          className="flex gap-6 justify-center overflow-x-auto scrollbar-hide"
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {image1.map((image1, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[280px] h-[350px] bg-gray-200 rounded-lg overflow-hidden shadow-xl hover:scale-105 transform transition duration-300"
            >
              <img
                src={image1}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition"
        >
          <FaChevronLeft size={20} />
        </button>

        {/* Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition"
        >
          <FaChevronRight size={20} />
        </button>
      </div>

      {/* Call to Action */}
     
    </div>
  );
};

export default Turnkey;