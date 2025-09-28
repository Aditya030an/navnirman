


import React, { useState, useEffect } from "react";
import Project from "./project";
import image1 from "./photo/photo4.jpeg";
import image3 from "./photo/photo11.jpeg";
import image2 from "./photo/pp4.jpeg";
import about2 from "./photo/about33.jpg"

import video from "./photo/moving.mp4";
import about from "./photo/about.png";
// import about2 from "./photo/a.png";
import about3 from "./photo/about3.png";
import { motion } from "framer-motion";
import p1 from "./photo/site1.jpeg"
import p2 from "./photo/site23.jpg"
import p3 from "./photo/site22.jpg"
import p4 from "./photo/site4.jpeg"
import p5 from "./photo/site5.jpg"
import p6 from "./photo/site44.jpeg"

import p8 from "./photo/site8.jpeg"
import p9 from "./photo/site2.jpg"
import p10 from "./photo/life.jpeg"
import p11 from "./photo/life2.jpeg"
import p12 from "./photo/life3.jpg"
import p13 from "./photo/life5.jpeg"



import earth from "./photo/earth.jpeg"
import childhood from "./photo/childhood.jpeg"
import shadows from "./photo/shadows.jpeg"
import vault from "./photo/vault.jpeg"

const landingPageImages = [image1, image2, image3];
// Second carousel images
const builtToLastImages = [about, about2, about3];


const Home = () => {
  // Landing Page Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Built to Last Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);


  // Landing Page Carousel Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % landingPageImages.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Built to Last Carousel Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === builtToLastImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("#menu")) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <div>
      {/* Navbar */}

      {/* Landing Page */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-4 sm:px-6 md:px-12">
  {/* Background Image Slider */}
  <div className="absolute inset-0 w-full h-full overflow-hidden">
    {landingPageImages.map((image, index) => (
      <div
        key={index}
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          index === currentSlide ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
    ))}
  </div>

  {/* Overlay & Text Content */}
  <div className="relative z-10 bg-black bg-opacity-50 text-white p-4 sm:p-8 rounded-lg shadow-lg w-full max-w-[90%] sm:max-w-xl md:max-w-3xl text-center">
    {/* Heading */}
    <div className="flex justify-center items-center">
      <h2 className="flex flex-col items-end font-[tinos] font-bold">
        <span className="text-3xl sm:text-4xl md:text-5xl">NAVNIRMAN</span>
        <span className="text-2xl sm:text-3xl md:text-4xl tracking-wide">
          Architects
        </span>
      </h2>
    </div>
    
    {/* Description */}
    <p className="text-base sm:text-lg leading-7 font-[tinos] mb-4">
      Navnirman Architects envisions spaces that breathe life and emotion.
      Based in Indore, we specialize in architecture, construction, and
      interiors across India. We craft architecture that harmonizes with its
      surroundings, blending sustainability with soulful design. With every
      project, we seek to create not just structures, but experiences that
      connect deeply with people and place.
    </p>
  </div>
</section>

      {/* Video Section */}
      <div className="flex items-center justify-center h-auto bg-white px-4 sm:px-6 md:px-12 py-6 md:py-8 lg:py-10 overflow-hidden">
  <div className="w-full max-w-6xl flex justify-center items-center">
    <video
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-auto max-h-[60vh] rounded-lg shadow-xl transition-transform duration-500 hover:scale-105 object-cover"
    ></video>
  </div>
</div>{/* Video Section */}


      {/* Built to Last Section */}
      <section className="flex flex-col md:flex-row items-center gap-10 px-6 sm:px-12 md:px-20 py-12 bg-gray-50">
        {/* Left Content */}
        <div className="w-full md:w-3/5 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[Tinos] text-gray-900 mb-6 leading-tight">
            About Navnirman
          </h2>

          <p className="text-base sm:text-lg text-gray-700 font-[Tinos] leading-relaxed">
            Navnirman Architects is a distinguished architectural firm based in Indore, Madhya Pradesh, India. Our firm is registered under the
            <span className="font-semibold text-gray-900"> Startup India initiative</span>, underscoring our commitment to innovative and sustainable design solutions. We specialize in creating
            <span className="text-gray-900 font-semibold"> environmentally conscious</span> architectural designs, construction, and interior spaces that harmonize with their surroundings.
          </p>

          <p className="text-base sm:text-lg text-gray-700 font-[Tinos] leading-relaxed mt-4">
            Our projects span across <span className="font-semibold text-gray-900">Central India and Gujarat</span>, each thoughtfully designed to foster meaningful connections and enhance the well-being of their occupants. 
          </p>

          <ul className="text-left text-lg font-[tinos] space-y-3 sm:space-y-4 list-disc list-inside">
      <li><span className="font-bold">Cities Only Sustainable Building Firm</span> – Working towards climate-responsive designs.</li>
      <li><span className="font-bold">A Recognized Startup India Firm</span> – Young, dynamic, and driven to revolutionize construction.</li>
      <li><span className="font-bold">Cloud-Based Services</span> – No need to visit an office; we bring expert consultation to you, anywhere, anytime.</li>
      <li><span className="font-bold">One SPACE. One Chance.</span> – Let’s make it count with sustainable materials and cutting-edge design.</li>
      <li><span className="font-bold">Personalized & Hassle-Free Process</span> – We guide you from idea to execution with ease.</li>
    </ul>
    <p className="mt-6 text-2xl sm:text-3xl font-bold text-black">
      Let’s create something extraordinary together!
    </p>
        </div>

        {/* Right Content (Image Carousel) */}
        <div className="relative w-full md:w-1/2 h-72 sm:h-80 md:h-[500px] bg-pink-100 rounded-lg overflow-hidden shadow-lg">
          {/* Image */}
          <img
            src={builtToLastImages[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
        </div>
      </section>

      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="w-full py-10 px-6 md:px-16 text-center">
          {/* Heading */}
          <h2 className="text-4xl font-bold text-gray-800 font-[tinos] mb-6">Life on Site</h2></div>
        {/* Scrollable Images Container */}
        <div className="flex gap-9 overflow-x-auto scrollbar-hide">
          {/* Directly defining image elements */}
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p9} // Replace with actual image path
              alt="Gallery Image 1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p3} // Replace with actual image path
              alt="Gallery Image 2"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p1} // Replace with actual image path
              alt="Gallery Image 3"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p2} // Replace with actual image path
              alt="Gallery Image 4"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p5} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p4} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
         
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p8} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p6} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p10} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>


          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p12} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-shrink-0 w-[300px] h-[400px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={p13} // Replace with actual image path
              alt="Gallery Image 5"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Left Button */}
        {isHovered && (
          <button
            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full"
            onClick={() =>
              document.querySelector(".overflow-x-auto").scrollBy({ left: -300, behavior: "smooth" })
            }
          >
            &lt;
          </button>
        )}

        {/* Right Button */}
        {isHovered && (
          <button
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full"
            onClick={() =>
              document.querySelector(".overflow-x-auto").scrollBy({ left: 300, behavior: "smooth" })
            }
          >
            &gt;
          </button>
        )}
      </div>
      <Project />




    </div>
  );
};

export default Home;


