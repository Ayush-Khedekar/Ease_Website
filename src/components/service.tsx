"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import Image from "next/image";
import { toast } from "react-toastify";
import axios from "axios";
import { CiSearch } from "react-icons/ci";

type User = {
  id: string;
  username: string;
  email: string;
};

interface Transaction {
  id: string | number;
  type: "Top-up" | "Flight Booking";
  amount: number;
  date: string;
  details?: string;
}

type Flight = {
  id: string;
  airline: string;
  image: string;
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
};

const flights: Flight[] = [
  {
    id: "1",
    airline: "Air India",
    image: "/vivek-arya-_HyaM8bzNEw-unsplash.jpg",
    source: "Delhi",
    destination: "Mumbai",
    departureTime: "08:00",
    arrivalTime: "10:30",
    price: 4500,
    duration: "2h 30m",
  },
  {
    id: "2",
    airline: "IndiGo",
    image: "/rudraksha-banjhal-ygWWGI61yeo-unsplash.jpg",
    source: "Bangalore",
    destination: "Chennai",
    departureTime: "12:15",
    arrivalTime: "13:45",
    price: 3200,
    duration: "1h 30m",
  },
  {
    id: "3",
    airline: "Olympic",
    image: "/krzysztof-kotkowicz-Mg-tqSrBLR8-unsplash.jpg",
    source: "Kolkata",
    destination: "Delhi",
    departureTime: "17:00",
    arrivalTime: "19:45",
    price: 5200,
    duration: "2h 45m",
  },
  {
    id: "4",
    airline: "Vistara",
    image: "/saim-munib-lFX5Lyo0tAw-unsplash.jpg",
    source: "Mumbai",
    destination: "Bangalore",
    departureTime: "09:30",
    arrivalTime: "11:45",
    price: 4800,
    duration: "2h 15m",
  },
  {
    id: "5",
    airline: "GoAir",
    image: "/praveen-thirumurugan-Tr04gFx1kNc-unsplash.jpg",
    source: "Chennai",
    destination: "Hyderabad",
    departureTime: "06:45",
    arrivalTime: "08:05",
    price: 2900,
    duration: "1h 20m",
  },
  {
    id: "6",
    airline: "Air India",
    image: "/vivek-arya-_HyaM8bzNEw-unsplash.jpg",
    source: "Delhi",
    destination: "Goa",
    departureTime: "13:00",
    arrivalTime: "15:30",
    price: 5500,
    duration: "2h 30m",
  },
  {
    id: "7",
    airline: "IndiGo",
    image: "/rudraksha-banjhal-ygWWGI61yeo-unsplash.jpg",
    source: "Kolkata",
    destination: "Mumbai",
    departureTime: "18:15",
    arrivalTime: "20:45",
    price: 5000,
    duration: "2h 30m",
  },
  {
    id: "8",
    airline: "Olympic",
    image: "/krzysztof-kotkowicz-Mg-tqSrBLR8-unsplash.jpg",
    source: "Bangalore",
    destination: "Delhi",
    departureTime: "07:30",
    arrivalTime: "10:00",
    price: 4700,
    duration: "2h 30m",
  },
  {
    id: "9",
    airline: "Vistara",
    image: "/saim-munib-lFX5Lyo0tAw-unsplash.jpg",
    source: "Hyderabad",
    destination: "Chennai",
    departureTime: "14:00",
    arrivalTime: "15:30",
    price: 3100,
    duration: "1h 30m",
  },
  {
    id: "10",
    airline: "GoAir",
    image: "/praveen-thirumurugan-Tr04gFx1kNc-unsplash.jpg",
    source: "Mumbai",
    destination: "Kolkata",
    departureTime: "16:20",
    arrivalTime: "19:05",
    price: 5300,
    duration: "2h 45m",
  },
];

export default function FlightList() {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<string>("0");
  const [showModal, setShowModal] = useState(false);
  const [currentFlightPrice, setCurrentFlightPrice] = useState<number>(0);
  const [currentFlight, setCurrentFlight] = useState<Flight | null>(null);
  const [Query, setQuery] = useState<string>("");

  async function fetchProfile() {
    try {
      const res = await fetch("/api/getProfile");
      const data = await res.json();
      const getUserData = data.data;
      setUser(getUserData);
      try {
        const walletres = await axios.get("/api/getWalletAmount");
        if (!walletres.data) throw new Error("Failed to fetch wallet amount");

        const getWalletData = walletres.data.data.walletamount;
        setWallet(getWalletData);

        if (!getWalletData || getWalletData === 0) {
          console.log("Please add money to the wallet");
        }
      } catch (walletErr: any) {
        if (walletErr.response && walletErr.response.status === 404) {
          console.log("No wallet found, setting wallet to 0");
          setWallet("0");
        }
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleBookNow = async (flight: Flight) => {
    setCurrentFlightPrice(flight.price);
    setCurrentFlight(flight);
    if (Number(wallet) > currentFlightPrice) {
      setShowModal(true);
    } else {
      alert("Insufficient Balance");
    }
  };

  const processBooking = async () => {
    try {
      if (wallet.length > 0) {
        const newBalance = Number(wallet) - Number(currentFlightPrice);

        if (newBalance < 0) {
          console.log("Insufficient balance");
          return;
        }
        const res = await axios.post("/api/updatewallet", {
          newBalance: newBalance,
        });
        const resTrans = await axios.post("/api/inserttransactionhistory", {
          type: "Flight Booked",
          amount: currentFlightPrice,
        });

        if (res.data) {
          setShowModal(false);
          const res = await axios.post("/api/flightBooked", {
            email: user?.email,
            wallet: wallet,
            name: user?.username,
            airline: currentFlight?.airline,
            source: currentFlight?.source,
            destination: currentFlight?.destination,
            arrival: currentFlight?.arrivalTime,
            departure: currentFlight?.departureTime,
            duration: currentFlight?.duration,
            image: currentFlight?.image,
            price: currentFlight?.price,
            currentFlightPrice: currentFlightPrice,
          });
        }
      }
    } catch (error) {
      console.log("Error updating wallet", error);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const filteredFlights = flights.filter(
    (flight) =>
      flight.airline.toLowerCase().includes(Query.toLowerCase()) ||
      flight.source.toLowerCase().includes(Query.toLowerCase()) ||
      flight.destination.toLowerCase().includes(Query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-400 py-40 sm:py-30 px-4 sm:px-6 lg:px-10">
      <div
        className={`${
          showModal ? "blur-sm scale-95" : "bg-white"
        } bg-gradient-to-br from-blue-100 to-blue-400`}
      >
        <div className="max-w-4xl relative mb-8">
          <CiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
          <input
            type="search"
            value={Query}
            onChange={handleSearch}
            placeholder="Search flights by airline, source, or destination"
            className="w-full sm:w-3/4 md:w-1/2 pl-10 pr-4 py-3 rounded-full border border-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition placeholder-gray-600 text-gray-700"
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredFlights.map((flight, i) => (
            <motion.div
              key={flight.id}
              className="relative bg-gradient-to-br from-white via-blue-50 to-white rounded-3xl shadow-lg flex flex-col md:flex-row items-center gap-6 p-5 md:p-6 transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-blue-300"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.1 } }}
            >
              {/* Flight Image */}
              <div className="flex-shrink-0 w-full md:w-36 h-28 md:h-36 rounded-xl overflow-hidden flex items-center justify-center bg-gray-100">
                <Image
                  src={flight.image}
                  alt={flight.airline}
                  width={144}
                  height={112}
                  className="object-contain w-full h-full p-2 transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Flight Info */}
              <div className="flex-1 flex flex-col justify-between gap-2 w-full">
                <h3 className="text-lg md:text-xl font-bold text-blue-700">
                  {flight.airline}
                </h3>

                <div className="flex flex-wrap items-center gap-2 text-gray-700 font-medium">
                  <span className="px-3 py-1 bg-blue-100 rounded-full">
                    {flight.source}
                  </span>
                  <span>✈️</span>
                  <span className="px-3 py-1 bg-blue-100 rounded-full">
                    {flight.destination}
                  </span>
                </div>

                <div className="flex flex-wrap justify-between text-gray-500 text-sm mt-1 gap-2">
                  <span>Dep: {flight.departureTime}</span>
                  <span>Arr: {flight.arrivalTime}</span>
                  <span className="italic">{flight.duration}</span>
                </div>

                <div className="flex justify-between items-center mt-3 flex-wrap gap-2">
                  <span className="text-lg md:text-xl font-bold text-green-600">
                    ₹{flight.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-5 py-2 rounded-2xl shadow font-semibold transition-all duration-300"
                    onClick={() => handleBookNow(flight)}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredFlights.length === 0 && (
            <div className="col-span-full text-center text-gray-500 text-lg mt-10">
              No flights match your search.
            </div>
          )}
        </div>
      </div>

      {showModal && currentFlight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-opacity-40 flex justify-center items-center z-50 p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-md relative border border-gray-200 overflow-hidden"
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
              onClick={() => setShowModal(false)}
            >
              <FaTimes size={20} />
            </button>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
              Book Flight - {currentFlight.airline}
            </h2>

            <div className="flex justify-center items-center gap-2 mb-4 flex-wrap">
              <span className="px-4 py-2 bg-blue-100 rounded-full font-medium">
                {currentFlight.source}
              </span>
              <span className="text-blue-500 text-lg">✈️</span>
              <span className="px-4 py-2 bg-blue-100 rounded-full font-medium">
                {currentFlight.destination}
              </span>
            </div>

            <div className="flex justify-between text-gray-500 text-sm mb-4 px-2 flex-wrap gap-2">
              <span>Dep: {currentFlight.departureTime}</span>
              <span>Arr: {currentFlight.arrivalTime}</span>
              <span className="italic">{currentFlight.duration}</span>
            </div>

            <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden shadow-md mb-4 flex justify-center items-center bg-gray-100">
              <img
                src={currentFlight.image}
                alt={currentFlight.airline}
                className="object-contain w-full h-full transition-transform hover:scale-105"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={processBooking}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-2xl hover:from-blue-600 hover:to-blue-700 transition font-semibold text-lg shadow-lg mb-3"
            >
              Pay ₹{currentFlightPrice}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
