"use client";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useEffect, useState } from "react";
import { FaUserCircle, FaWallet, FaPlus, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import axios from "axios";

type User = {
  id: string;
  username: string;
  email: string;
  contact: string;
};

interface Transaction {
  id: string | number;
  type: string;
  price: string;
  date: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<string>("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState<string>("");
  const [enterdOtp, setEnteredOtp] = useState("");
  const [getOtp, setGetOtp] = useState<boolean>(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [cardInfo, setCardInfo] = useState({ number: "", expiry: "", cvv: "" });
  const [message, setMessage] = useState<string>("");

  async function fetchProfile() {
    try {
      const res = await axios.get("/api/getProfile");
      if (!res.data) throw new Error("Failed to fetch profile");
      const getUserData = res.data?.data;
      console.log(getUserData);
      if (!getUserData) {
        console.error("No user data returned");
        setUser(null);
        return;
      }
      setUser(getUserData as User);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  }

  const fetchwallet = async () => {
    try {
      const walletres = await axios.get(`/api/getWalletAmount`);
      setWallet(walletres.data?.data.walletamount);
    } catch (walletErr: any) {
      if (walletErr.response?.status === 404) {
        console.log("No wallet found, creating one with 0 balance");
        const createRes = await axios.post("/api/wallet", {
          walletamount: 0,
        });
        setWallet("0");
      } else {
        console.error("Error fetching wallet:", walletErr);
      }
    }
  };

  const fetchTransactions = async () => {
    try {
      const transRes = await axios.get("/api/getTransactionHistory");
      const getData = transRes.data;
      if (getData.status && getData.data && wallet.length > 0) {
        setTransactions(
          getData.data.map((row: any) => ({
            id: row.id,
            type: row.type,
            price: row.price,
            date: row.date,
          }))
        );
      } else {
        setTransactions([]);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchwallet();
    fetchTransactions();
  }, []);

  const generateOtp = (): string => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const sendOtp = async () => {
    if (!user?.email) {
      toast.error("Please fill all fields before sending OTP", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    const generatedOtp = generateOtp();
    setOtp(generatedOtp);

    try {
      const res = await axios.post("/api/otpforwalletbalance", {
        email: user.email,
        otp: generatedOtp,
      });
      setGetOtp(true);
      if (res.data.status) {
        toast.success("OTP sent to your email", {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        toast.error(res.data.message || "Failed to send OTP", {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "OTP request failed", {
        position: "top-right",
        autoClose: 2000,
      });
    }
  };

  const handleTopUpClick = () => {
    if (!amount || isNaN(Number(amount))) return alert("Enter a valid amount!");
    setShowCardModal(true);
  };

  const processPayment = async () => {
    if (otp === enterdOtp) {
      if (!cardInfo.number || !cardInfo.expiry || !cardInfo.cvv) {
        return alert("Enter all card details!");
      }
      if (Number(wallet) === 0) {
        const res = await axios.post("/api/wallet", { walletamount: amount });
      } else {
        const res = await axios.post("/api/updatewallet", {
          newBalance: Number(wallet) + Number(amount),
        });
      }
      if (wallet) {
        const res = await axios.post("/api/walletamountadd", {
          wallet: amount,
          email: user?.email,
          name: user?.username,
        });
      }
      const res = await axios.post("/api/inserttransactionhistory", {
        type: "Top-up",
        amount: amount,
      });
      setCardInfo({ number: "", expiry: "", cvv: "" });
      setShowCardModal(false);
      setAmount("");
    } else {
      setMessage("Incorrect OTP. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-400 flex justify-center items-start py-20 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`w-full max-w-md sm:max-w-3xl ${
          showCardModal ? "blur-sm scale-95" : "bg-white"
        } rounded-3xl shadow-2xl p-6 sm:p-10 transition-transform duration-500`}
      >
        <div className="flex flex-col items-center mb-6 sm:mb-10">
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaUserCircle className="text-blue-400 text-7xl sm:text-9xl transition-transform duration-300" />
            </motion.div>
            <span className="absolute bottom-0 right-0 bg-green-400 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white animate-pulse"></span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-full sm:max-w-md w-full bg-white rounded-2xl shadow-lg p-4 sm:p-6 mx-auto mt-4 sm:mt-6 border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 text-center"
            >
              {user?.username || "Guest User"}
            </motion.h2>

            <motion.p className="text-gray-600 mb-1 text-center flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span className="font-medium">Email:</span>{" "}
              {user?.email || "No email provided"}
            </motion.p>

            <motion.p className="text-gray-600 text-center flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span className="font-medium">Contact:</span>{" "}
              {user?.contact || "No contact info provided"}
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="bg-gradient-to-r from-blue-200 via-blue-100 to-blue-200 p-4 sm:p-6 rounded-2xl shadow-inner mb-6 sm:mb-8 hover:shadow-xl transition-shadow duration-500"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-2">
            <h3 className="text-lg sm:text-xl font-semibold text-blue-900 flex items-center gap-2">
              <FaWallet /> Wallet Balance
            </h3>
            <motion.span
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-2xl sm:text-3xl font-bold text-blue-800"
            >
              ${wallet}
            </motion.span>
          </div>

          <div className="w-full h-3 bg-blue-300 rounded-full mb-4">
            <motion.div
              className="h-3 bg-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min((Number(wallet) / 5000) * 100, 100)}%`,
              }}
              transition={{ duration: 1 }}
            />
          </div>

          <div className="flex flex-col gap-3 mb-4">
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 shadow-sm hover:shadow-md"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 bg-white text-blue-700 px-4 py-2 rounded-lg shadow hover:shadow-xl flex items-center justify-center gap-2 transition-all duration-300 font-semibold"
              onClick={handleTopUpClick}
            >
              <FaPlus /> Top Up
            </motion.button>
          </div>
        </motion.div>

        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
            ✈️ Recent Transactions
          </h3>
          <div className="space-y-2 max-h-60 sm:max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
            {transactions.length > 0 ? (
              transactions.map((tx, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded-lg shadow-sm transition-colors duration-300 ${
                    tx.type === "Flight Booked"
                      ? "bg-red-300 hover:bg-red-200"
                      : "bg-green-300 hover:bg-green-200"
                  }`}
                >
                  <span className="font-semibold font-sans">{tx.type}</span>
                  <span className="font-bold font-sans">${tx.price}</span>
                  <span className="text-gray-900 font-semibold font-sans text-sm">
                    {tx.date}
                  </span>
                </motion.div>
              ))
            ) : (
              <div className="text-gray-500 text-center flex justify-center">
                <DotLottieReact
                  className="w-40 sm:w-60"
                  src="https://lottie.host/05254441-03a7-4e43-9bcd-90e858333a3b/gEQXaAS6uW.lottie"
                  loop
                  autoplay
                />
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Card Modal */}
      {showCardModal && (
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
            className="bg-gradient-to-br from-white via-gray-100 to-white rounded-3xl shadow-2xl p-4 sm:p-8 w-full max-w-md relative border border-gray-200 backdrop-blur-md"
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
              onClick={() => setShowCardModal(false)}
            >
              <FaTimes size={20} />
            </button>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
              Top Up Wallet
            </h2>

            {/* Card Inputs */}
            <input
              type="text"
              placeholder="Card Number"
              value={cardInfo.number}
              onChange={(e) =>
                setCardInfo({ ...cardInfo, number: e.target.value })
              }
              className="w-full px-4 py-3 mb-4 text-gray-700 placeholder-gray-400 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm hover:shadow-md"
            />

            <div className="flex flex-col sm:flex-row gap-3 mb-4 w-full">
              <input
                type="text"
                placeholder="Expiry MM/YY"
                value={cardInfo.expiry}
                onChange={(e) =>
                  setCardInfo({ ...cardInfo, expiry: e.target.value })
                }
                className="flex-1 px-4 py-3 w-[50%] text-gray-700 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm hover:shadow-md"
              />
              <input
                type="text"
                placeholder="CVV"
                value={cardInfo.cvv}
                onChange={(e) =>
                  setCardInfo({ ...cardInfo, cvv: e.target.value })
                }
                className="flex-1 px-4 py-3 w-[50%] text-gray-700 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm hover:shadow-md"
              />
            </div>

            {/* OTP Section */}
            <div className="flex flex-col gap-3 mb-4">
              {cardInfo.cvv && getOtp && cardInfo.number && cardInfo.expiry && (
                <>
                  <label className="text-gray-600 font-medium text-sm">
                    Enter OTP
                  </label>
                  <div className="flex gap-2 justify-center w-full">
                    <input
                      type="text"
                      maxLength={4}
                      value={enterdOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      className="h-12 w-full text-center text-xl font-semibold border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition"
                    />
                  </div>
                </>
              )}
            </div>

            {!getOtp ? (
              <>
                <button
                  onClick={sendOtp}
                  className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  Send OTP
                </button>
                <p
                  className={`mt-4 text-center font-medium text-sm${
                    enterdOtp.trim() !== otp
                      ? "text-red-500 animate-pulse"
                      : "text-green-500"
                  }`}
                >
                  {enterdOtp.trim() !== otp && "OTP sent"}
                </p>
              </>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={processPayment}
                className="w-full bg-blue-600 text-white py-3 rounded-2xl hover:bg-blue-700 transition font-semibold text-lg shadow-lg mt-2"
              >
                Top Up ${amount}
              </motion.button>
            )}

            <p className="text-gray-500 text-sm mt-3 text-center">
              Your card details are secure and encrypted.
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
