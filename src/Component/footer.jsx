



import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaPinterestP, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      className="bg-[#F4F1EB] rounded-3xl p-10 md:p-16 max-w-7xl mx-auto mt-16"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80, damping: 12 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }} // Footer expands slightly on hover
    >
      <motion.div
        className="grid md:grid-cols-3 gap-10"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
        }}
      >
        {/* Left Section - Newsletter */}
        <motion.div
          variants={{ hidden: { x: -50, opacity: 0 }, visible: { x: 0, opacity: 1 } }}
          transition={{ type: "spring", stiffness: 100 }}
          whileHover={{ scale: 1.05, transition: { duration: 0.3 } }} // Section scales up on hover
        >
          <h2 className="text-xl font-semibold text-gray-900">Get in touch</h2>
          <p className="text-gray-600 mt-2 text-sm leading-relaxed">
            Your ideas deserve to be brought to life with care and craftsmanship. Let's create spaces that inspire, function, and endure.

            Reach out to start the conversation.
          </p>
          <div className="mt-6">
            <label className="block text-gray-900 text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              className="w-full border-b border-gray-400 bg-transparent p-2 outline-none focus:border-gray-900"
              placeholder="Enter your email"
            />
            <motion.button
              className="mt-4 px-6 py-2 bg-[#C7A783] text-white font-semibold rounded-full hover:bg-[#af8f6e] transition"
              whileTap={{ scale: 0.9 }}
            >
              Submit
            </motion.button>
          </div>
        </motion.div>

        {/* Middle Section - Links & Contact */}
        <motion.div
          variants={{ hidden: { x: -50, opacity: 0 }, visible: { x: 0, opacity: 1 } }}
          transition={{ type: "spring", stiffness: 100 }}
          whileHover={{ scale: 1.05, transition: { duration: 0.3 } }} // Section scales up on hover
        >
          <motion.ul
            className="space-y-3 text-gray-700 text-sm"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.2, duration: 0.5 },
              },
            }}
          >
            {[
              { name: " Architecture Consultancy", link: "/Career" },
              { name: "Turnkey Construction", link: "/Turnkey" },
              { name: " Interior Design ", link: "/Interior" },
            ].map((item, index) => (
              <motion.li
                key={index}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 10, color: "#111827", transition: { duration: 0.3 } }} // Text slides slightly on hover
              >
                <a href={item.link} className="hover:text-gray-900 cursor-pointer">
                  {item.name}
                </a>
              </motion.li>
            ))}
          </motion.ul>
          <div className="mt-6 text-gray-900 text-sm">
            <p className="font-semibold">+91 8269337616</p>
            <p className="mt-1">architects.navnirman@gmail.com</p>
            <motion.button
              className="mt-4 px-5 py-2 border border-gray-900 text-gray-900 font-semibold rounded-full hover:bg-gray-900 hover:text-white transition"
              whileTap={{ scale: 0.9 }}
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>

        {/* Right Section - Socials & Branding */}
      
      </motion.div>

      {/* Footer Bottom Section */}
      <motion.div
        className="mt-10 flex justify-between text-gray-600 text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
      >
 

      </motion.div>
    </motion.footer>
  );
};

export default Footer;