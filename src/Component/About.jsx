




import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";

import image1 from "./photo/Portfolio _page-0001.jpg";
import image2 from "./photo/Portfolio _page-0002.jpg";
// ...add the rest of your images here
import image12 from "./photo/Portfolio _page-0012.jpg";

import maitri1 from "./photo/maitri.jpeg";
import maitri2 from "./photo/maitri2.jpeg";
import maitri3 from "./photo/maitri3.jpeg";
import maitri4 from "./photo/maitri1.jpeg";
import partner from "./photo/father.jpeg";
const landingPageImages = [image1, image2, /*...*/, image12];
const profileImages = [maitri1, maitri2, maitri3, maitri4];

const AboutMe = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % landingPageImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 font-serif overflow-x-hidden relative">

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row  overflow-hidden items-center justify-center px-8 md:px-24 py-28 gap-20 relative z-0">


        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex-1 max-w-xl space-y-8"
        >
          <h1 className="text-6xl md:text-7xl font-normal tracking-tight leading-snug text-gray-900 drop-shadow-sm">
            Design.<br />
            Structure.<br />
            Inspire.
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-700 max-w-lg leading-relaxed tracking-wide">
            Shaping spaces with visionary design and innovative thinking — crafting environments that elevate lives.
          </p>

        </motion.div>

        {/* Profile Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl ring-4 ring-gray-100"
          style={{ boxShadow: "0 35px 70px rgba(0, 0, 0, 0.18)" }}
        >
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            className="rounded-3xl"
          >
            {profileImages.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  alt={`Profile ${index + 1}`}
                  className="w-full h-[450px] object-cover rounded-3xl transition-transform duration-500 hover:scale-105"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </section>

      {/* Floating Text Right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 0.1, x: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="hidden lg:block absolute top-1/3 right-16 text-right select-none pointer-events-none"
        style={{ fontSize: "6rem", fontWeight: "900", color: "rgba(0,0,0,0.05)", lineHeight: 1 }}
      >
        Elevate<br />Design
      </motion.div>

      {/* About Me Text Block */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        className="max-w-5xl mx-auto px-8 md:px-20 py-20 text-center md:text-left"
      >
        <h2 className="text-5xl font-normal mb-8 tracking-tight text-gray-900">About</h2>
        Maitri is a  architect committed to crafting soulful, climate-responsive spaces that are deeply rooted in community, culture, and context. With a strong foundation in sustainable design, she has worked with renowned organizations such as Biome Environmental Solutions in Bangalore, Hunnarshala in Kutch, and the Naqshbandi in Auroville —where she refined her skills in earth-based construction and human-centered architecture.

A recipient of the prestigious COA Excellence Award at the state level, her work thoughtfully weaves together local materials, traditional techniques, and modern sensibilities to create spaces that feel alive—spaces that speak to the people who inhabit them. Clients value her grounded design process, sensitivity to detail, and her ability to take projects from concept to completion with clarity, care, and creativity.

She is also the author of a research publication and book titled "Poetics of Dwelling: A Case of the Baiga Tribe," which explores the architectural and cultural richness of indigenous communities—reflecting her deep respect for local wisdom and lived experience.

Maitri’s approach to design is shaped by a belief that architecture is not just about constructing buildings, but about nurturing the relationships between people, place, and memory. Her work continues to explore how spaces can feel both timeless and intimately alive. children racing rooftops under monsoon skies, I seek to craft spaces that blur boundaries, invite belonging, and resonate with emotional energy. Architecture, at its best, should be lived, not just seen.

      </motion.section>
      {/* Partner Section */}
{/* Partner Section */}
<section className="max-w-6xl mx-auto px-8 md:px-20 py-20 flex flex-col md:flex-row items-center gap-16">
  {/* Partner Image */}
  <motion.div
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    viewport={{ once: true }}
    className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-gray-100"
  >
    <img
      src= {partner} // Replace with correct path
      alt="Rajesh Shah"
      className="w-full h-[450px] object-cover rounded-3xl"
    />
  </motion.div>

  {/* Partner Text */}
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    viewport={{ once: true }}
    className="w-full md:w-1/2 space-y-6"
  >
    <h3 className="text-4xl font-semibold text-gray-900">
      Rajesh Shah — Partner, Technical & Execution Head
    </h3>
    <p className="text-lg text-gray-700 leading-relaxed tracking-wide">
      An electrical engineer from GSITS with over 25 years of hands-on experience in the field, Rajesh brings unmatched practical knowledge in construction execution and material handling. With a strong background in business management and a keen eye for process efficiency, he brings structure and long-term vision to the firm. His experience across industries adds immense value in streamlining operations, budgeting, and client coordination.
    </p>
    <p className="text-lg text-gray-700 leading-relaxed tracking-wide">
      Always observing with clarity and intervening at the right moments, his presence ensures that each project is not only well-executed but also strategically grounded and future-ready.
    </p>
  </motion.div>
</section>

      {/* Background Image Carousel */}
      <section className="relative w-full h-[90vh] mt-16 overflow-hidden">
        {landingPageImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              filter: "brightness(0.5) saturate(1.15)",
              transform: index === current ? "scale(1)" : "scale(1.1)",
              transition: "all 1.4s ease-in-out",
            }}
          />
          
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-16 left-16 max-w-xl text-white drop-shadow-lg">
          <h3 className="text-5xl font-normal mb-3 tracking-wide">My Portfolio Speaks</h3>
          <p className="text-xl max-w-md font-light tracking-wide">
            Visual storytelling of transformation, purpose, and innovative architectural design.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutMe;