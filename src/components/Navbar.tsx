"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const navArray = [
    { name: "Home", href: "/dashboard/Home" },
    { name: "Service", href: "/dashboard/services" },
    { name: "Book Ticket", href: "/dashboard/flightBooking" },
    { name: "Wallet", href: "/dashboard/wallet" },
    { name: "Contact", href: "/dashboard/contact" },
  ];

  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const Logout = async () => {
    try {
      const response = await axios.post("/api/logout");
      if (response.data.status) {
        console.log("Logout successful");
        router.replace("/login");
      } else {
        console.error("Logout failed:", response.data.message);
      }
    } catch (error) {
      console.error("An error occurred during logout:", error);
    }
  };
  return (
    <nav className="bg-gray-100 py-4 px-4 md:px-10 flex justify-between items-center shadow-md relative">
      <a href="/dashboard/Home">
        <h1 className="text-2xl text-blue-600 font-bold">✈️Ease✈️</h1>
      </a>

      <ul className="hidden md:flex list-none gap-9 m-0 p-0 items-center">
        {navArray.map((nav) => (
          <li key={nav.name}>
            <a
              href={nav.href}
              className="text-gray-800 font-bold no-underline hover:text-blue-600 transition-colors"
            >
              {nav.name}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden md:block">
        <button
          onClick={Logout}
          className="bg-blue-500 text-white px-4 py-2 rounded-full shadow hover:bg-blue-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="md:hidden flex items-center gap-4">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-800 text-2xl focus:outline-none"
        >
          {isMobileMenuOpen ? <FaTimes /> : <RxHamburgerMenu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-100 shadow-md flex flex-col items-center md:hidden z-50 py-4">
          <ul className="flex flex-col gap-4 list-none m-0 p-0 items-center w-full">
            {navArray.map((nav) => (
              <li key={nav.name} className="w-full text-center">
                <a
                  href={nav.href}
                  className="block text-gray-800 font-bold py-2 hover:text-blue-600 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {nav.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={Logout}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-full shadow hover:bg-blue-600 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
