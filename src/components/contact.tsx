"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

import type { Variants } from "framer-motion";
import axios from "axios";
import FullPageLoader from "./FullPageLoader";

const slideDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: "spring" } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, type: "spring" } },
};

type contactDataType = {
  name: string;
  email: string;
  message: string;
};

const Contact: React.FC = () => {
  const [contactData, setContactData] = useState<contactDataType>({
    email: "",
    message: "",
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    if (
      contactData.name.length > 0 ||
      contactData.email.length > 0 ||
      contactData.message.length > 0
    ) {
      setStatus("Sending...");
      setLoading(true);
      const res = await axios.post("/api/sendmail", contactData);
      if (res.data) {
        setLoading(false);
        setStatus(res.data.message || "Email sent successfully!");
        setContactData({ name: "", email: "", message: "" });
      } else {
        setStatus(res.data.message || "Error sending email");
      }
    } else {
      setStatus("All fields are required");
    }
  };

  const getEmail = async () => {
    try {
      const res = await fetch("/api/getProfile");
      if (!res.ok) throw new Error("Failed to fetch profile");
      const data = await res.json();
      const getUserData = data.data.email;
      setContactData({ ...contactData, email: getUserData });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmail();
  });

  return (
    <motion.div
      className="max-w-5xl mx-auto my-12 p-8 bg-blue-100 rounded-2xl shadow-2xl relative overflow-hidden"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
    >
      <FullPageLoader loading={loading} />
      <motion.h1
        className="text-4xl font-bold text-center mb-10 text-blue-700"
        variants={slideDown}
        initial="hidden"
        animate="visible"
      >
        Contact Us
      </motion.h1>

      <div className="flex flex-wrap gap-6 justify-center mb-10">
        {[
          { icon: "📧", title: "Email", detail: "ayushkhedekar07@gmail.com" },
          { icon: "📞", title: "Phone", detail: "+91 98765 43210" },
          { icon: "📍", title: "Address", detail: "Mumbai, India" },
        ].map((info, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl shadow-md"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-2xl">{info.icon}</span>
            <div>
              <h3 className="font-semibold text-blue-700">{info.title}</h3>
              <p className="text-gray-600 text-sm">{info.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-10">
        <motion.form
          className="flex-1 min-w-[280px] space-y-4"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block mb-1 font-medium text-gray-700">Name</label>
            <input
              value={contactData.name}
              onChange={(e) =>
                setContactData({ ...contactData, name: e.target.value })
              }
              required
              className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Email
            </label>
            <input
              value={contactData.email}
              onChange={(e) =>
                setContactData({ ...contactData, email: e.target.value })
              }
              required
              className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Message
            </label>
            <textarea
              value={contactData.message}
              onChange={(e) =>
                setContactData({ ...contactData, message: e.target.value })
              }
              required
              className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
              rows={5}
              placeholder="How can we help you?"
            />
          </div>
          <motion.button
            onClick={handleSubmit}
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-md font-semibold shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            Send Message
          </motion.button>
          <motion.p
            className={`text-center mt-4 font-medium ${
              status === "Sending..."
                ? "text-blue-500"
                : status.toLowerCase().includes("success")
                ? "text-green-600"
                : status && status !== "Sending..."
                ? "text-red-500"
                : "text-gray-500"
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={status ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {status}
          </motion.p>
        </motion.form>

        <motion.div
          className="flex-1 min-w-[320px]"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold mb-3 text-blue-600">
            Live Airplane Map
          </h2>
          <div className="overflow-hidden rounded-lg shadow-lg transform">
            <iframe
              title="Live Airplane Map"
              src="https://embed.flightaware.com/commercial/integrated/web/delay_map.rvt"
              width="100%"
              height="350"
              className="border-0 w-full"
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            View live air traffic and airplane routes around the world.
          </p>
        </motion.div>
      </div>

      <motion.a
        href="https://web.whatsapp.com/"
        className="fixed bottom-8 right-8 bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl cursor-pointer z-50"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
        whileHover={{ scale: 1.1 }}
      >
        💬 Chat with Us
      </motion.a>
    </motion.div>
  );
};

export default Contact;
