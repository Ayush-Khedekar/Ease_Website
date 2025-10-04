"use client";
import React, { use } from "react";
import { motion } from "framer-motion";
import { FaCalendar, FaMapPin, FaPlane, FaSearch } from "react-icons/fa";
import type { Variants } from "framer-motion";
import { useRouter } from "next/navigation";

const terms = [
  "Easy Booking",
  "Best Prices",
  "24/7 Support",
  "Secure Payments",
  "Flexible Dates",
  "Global Destinations",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const data = [
  {
    icon: <FaPlane size={40} />,
    title: "Worldwide Flights",
    desc: "Search and book flights to over 100+ countries with the best deals.",
  },
  {
    icon: <FaCalendar size={40} />,
    title: "Easy Scheduling",
    desc: "Flexible date options and reminders for your perfect trip.",
  },
  {
    icon: <FaSearch size={40} />,
    title: "Smart Search",
    desc: "Find flights instantly with our advanced search filters.",
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80 },
  },
};

const Home: React.FC = () => {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-400 py-28 flex flex-col items-center justify-center">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="text-4xl md:text-6xl font-bold text-blue-900 mb-8"
      >
        Book Your Flight with Ease
      </motion.h1>
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {terms.map((term, idx) => (
          <motion.li
            key={term}
            variants={itemVariants}
            className="bg-white/80 rounded-xl shadow-lg px-8 py-6 text-xl font-semibold text-blue-700 flex items-center gap-3"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            }}
          >
            <span className="text-blue-500 text-2xl">✈️</span>
            {term}
          </motion.li>
        ))}
      </motion.ul>
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => router.replace("/dashboard/services")}
        className="mt-12 px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg text-lg transition-colors hover:bg-blue-700"
      >
        Start Booking
      </motion.button>
      <section className="flex flex-col items-center text-center mt-12 px-6">
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Book Your <span className="text-yellow-300">Dream Flight</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl"
        >
          Find the best deals on flights worldwide. Simple, fast, and reliable.
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="bg-white text-black rounded-2xl p-6 mt-10 shadow-2xl w-full max-w-3xl"
        >
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 border-b pb-2">
              <FaMapPin className="text-indigo-600" />
              <input
                type="text"
                placeholder="From"
                className="w-full outline-none"
              />
            </div>
            <div className="flex items-center gap-2 border-b pb-2">
              <FaMapPin className="text-indigo-600" />
              <input
                type="text"
                placeholder="To"
                className="w-full outline-none"
              />
            </div>
            <div className="flex items-center gap-2 border-b pb-2">
              <FaCalendar className="text-indigo-600" />
              <input type="date" className="w-full outline-none" />
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center gap-2 py-3 px-6 transition">
              <FaSearch size={18} /> Search
            </button>
          </div>
        </motion.div>
      </section>

      <section className="mt-20 px-8 md:px-16">
        <h3 className="text-3xl font-bold text-center mb-12">
          Why Choose <span className="text-yellow-300">FlyAway?</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {data.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition"
            >
              <div className="flex justify-center mb-4 text-yellow-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-gray-200">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
