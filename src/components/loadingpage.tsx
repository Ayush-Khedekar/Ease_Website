import React from "react";
import { motion } from "framer-motion";

const loadingpage = () => {
  return (
    <div className="flex w-full flex-col justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <motion.div
        className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 animate-spin-slow shadow-lg"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
      />
      <motion.p
        className="mt-6 text-blue-800 font-semibold text-lg"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
      >
        Loading profile...
      </motion.p>
    </div>
  );
};

export default loadingpage;
