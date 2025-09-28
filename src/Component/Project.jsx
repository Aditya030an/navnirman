


import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import project from "./photo/project5.jpeg";
import project1 from "./photo/project.png";
import project2 from "./photo/project2.jpeg";
import project3 from "./photo/project1.jpeg";
import project6 from "./photo/project6.jpeg";
import project7 from "./photo/project7.jpeg";
import project9 from "./photo/project9.jpg";
import project10 from "./photo/project10.jpeg";
import earth1 from "./photo/earth.jpeg";
import earth2 from "./photo/earth2.jpeg";
import earth3 from "./photo/earth3.jpeg";
import earth4 from "./photo/eath4.jpeg";
import goan from "./photo/goan.png";
import goan2 from "./photo/goan1.jpeg";
import goan3 from "./photo/goan3.png";
import twin from "./photo/twin.png";
import twin1 from "./photo/twin1.jpeg";
import taatva from "./photo/taatva.jpeg";
import taatva1 from "./photo/taatva1.jpeg";
import taatva2 from "./photo/taatva2.jpeg";
import house from "./photo/house.jpeg";
import house1 from "./photo/house1.jpeg";
import house2 from "./photo/house2.jpeg";
import house3 from "./photo/house3.jpeg";
import house4 from "./photo/house4.jpeg";
import shadow from "./photo/shadow.jpeg"
import shadow1 from "./photo/shadow1.jpeg"
import shadow2 from "./photo/shadow2.jpeg"
import arched from "./photo/arched.jpeg"
import arched1 from "./photo/arched1.png"
import arched2 from "./photo/arched2.jpeg"
import toy from "./photo/toy.jpg"
import toy1 from "./photo/toy1.jpg"
import toy2 from "./photo/toy2.jpg"
import atrium from "./photo/atrium.jpg"
import atrium1 from "./photo/atrium2.jpg"

export default function ServicesGrid() {
  const services = [
    {
      title: "Earth House",
      images: [earth1, earth2, earth3,earth4], // Add multiple images
      description: "1800 sq feet a sustainable home designed with most efficient cooling techniques of jaali walls and mangalore tiles .",
    },
    {
      title: "Goan House",
      images: [goan, goan2,goan3],
      description: "4500 sq feet farmhouse Inspired by the vibrant culture of Goa, this house features a traditional design with modern comforts.tattva space.",
    },
    {
      title: "the twin canopy ",
      images: [twin, twin1],
      description: "The 6800 sq. ft. two families features a well-balanced design with two sloping roofs and a central courtyard that enhances natural light and ventilation.The house integrates open spaces, verandahs, with Thoughtful zoning of spaces. ",
    },
    {
      title: "Tattva",
      images: [taatva, taatva1,taatva2],
      description: "5000 sq feet farmhouse features sloping terracotta-tiled roofs, exposed wooden trusses, with natural material palettes. The entrance is framed by a warm wooden porch, leading to an inviting interior filled with diffused daylight",
    },
    {
      title: "House of Childhood Rhythm",
      images: [house1, house2,house1,house3,house4],
      description: "is a 10,000 sq. ft. residence designed with fluid spatial zoning that seamlessly blends indoor and outdoor experiences. The planning incorporates playful transitional spaces, varied volumes, and natural material palettes",
    },
    {
      title: "House of Shadows",
      images: [shadow, shadow1,shadow2],
      description: "2000 sq feet space masterfully plays with light and shadow through its double heighted spaces, floating staircases, and geometric openings to get in light as much as possible . Its minimalist white façade, accented with wood and black metal, creates a timeless feel.",
    },
    {
      title: "The arched haven ",
      images: [arched, arched1, arched2],
      description: "7000 sq feet house in karai of three families  embraces a rhythmic interplay of arches and volumes, creating a dynamic yet harmonious facade. Elevated platforms, large double heighted glass openings, and vertical wooden screens gives contemporary spatial experience.",
    },
    {
      title: "The toy retail shop",
      images: [toy, toy1,toy2],
      description: "A cost efficient vibrant and modular retail toy shop designed with playful geometric elements, pegboard shelving, and interactive displays to enhance customer engagement. The space combines durable metal frameworks with warm wooden accents, ensuring flexibility and a dynamic shopping experience.",
    },
    {
      title: "The atrium",
      images: [atrium, atrium1],
      description: "2000 sq feet residence is designed with a modern brutalist approach, incorporating exposed concrete, warm wooden accents, and bold geometric forms. The layout seamlessly integrates open and semi-open spaces, featuring a central courtyard garden that acts as the heart of the home, enhancing natural light and ventilation.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold font-[Tinos] text-gray-900">
          Our Project Gallery
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div key={index} className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <Swiper
              spaceBetween={10}
              slidesPerView={1}
              autoplay={{ delay: 3000 }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="rounded-md"
            >
              {service.images.map((image, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={image}
                    alt={`${service.title} - ${idx}`}
                    className="w-full h-64 object-cover rounded-md"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <h3 className="text-lg font-semibold mt-4">{service.title}</h3>
            <p className="text-gray-600 font-[Tinos] text-sm mt-2">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}