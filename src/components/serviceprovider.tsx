"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Headphones,
  ShieldCheck,
  CreditCard,
  Plane,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServicesPage() {
  const router = useRouter();
  const services = [
    {
      icon: <Globe size={40} />,
      title: "Global Coverage",
      desc: "Book flights to destinations worldwide with our extensive network of airlines.",
    },
    {
      icon: <Headphones size={40} />,
      title: "24/7 Support",
      desc: "Our support team is available anytime to help you with bookings and inquiries.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "Secure Booking",
      desc: "We ensure safe and secure payment gateways for a hassle-free booking experience.",
    },
    {
      icon: <CreditCard size={40} />,
      title: "Easy Payments",
      desc: "Pay using multiple options — credit card, UPI, net banking, or digital wallets.",
    },
    {
      icon: <Plane size={40} />,
      title: "Instant Ticketing",
      desc: "Get your e-tickets instantly after booking with real-time confirmation.",
    },
    {
      icon: <Users size={40} />,
      title: "Group Bookings",
      desc: "Special discounts and services for group travelers and corporate trips.",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center items-start gap-6 py-13 mt-10 bg-gradient-to-br from-blue-100 to-blue-400 min-h-screen">
      <div className="min-h-screen text-white px-8 md:px-16 py-20">
        {/* Header */}
        <motion.h2
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-center text-black mb-10"
        >
          Our <span className="text-yellow-300">Services</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16"
        >
          At FlyAway, we provide a seamless travel booking experience with
          top-notch services designed to make your journey stress-free.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 rounded-2xl p-8 text-black shadow-lg hover:scale-105 hover:bg-white/20 transition duration-300 text-center"
            >
              <div className="flex justify-center text-yellow-400 mb-4">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-700">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center bg-white/10 rounded-2xl p-10 shadow-xl"
        >
          <h3 className="text-3xl font-bold mb-4 text-black">
            Ready to <span className="text-yellow-300">Take Off?</span>
          </h3>
          <p className="text-gray-700 mb-6">
            Book your next flight with FlyAway and enjoy the best travel
            experience with our premium services.
          </p>
          <button
            onClick={() => router.replace("/dashboard/flightBooking")}
            className="bg-yellow-300 text-indigo-900 font-semibold px-6 py-3 rounded-xl hover:bg-yellow-400 transition"
          >
            Book Now
          </button>
        </motion.div>
      </div>
    </div>
  );
}
