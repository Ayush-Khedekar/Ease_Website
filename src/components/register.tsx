"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";
import FullPageLoader from "./FullPageLoader";

type RegisterDataType = {
  email: string;
  contact: string;
  password: string;
  OTP: string;
};

const Register = () => {
  const [registerData, setRegisterData] = useState<RegisterDataType>({
    email: "",
    contact: "",
    password: "",
    OTP: "",
  });
  const [otp, setOtp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [getOtp, setGetOtp] = useState<boolean>(false);
  const router = useRouter();
  const [message, setMessage] = useState<string>("");

  const getUserData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const generateOtp = (): string => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const sendOtp = async () => {
    if (
      !registerData.email ||
      !registerData.contact ||
      !registerData.password
    ) {
      toast.error("Please fill all fields before sending OTP", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    const generatedOtp = generateOtp();
    setOtp(generatedOtp);

    try {
      const res = await axios.post("/api/OTPverification", {
        email: registerData.email,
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

  const verifyOtpAndRegister = async () => {
    if (!registerData.OTP) {
      toast.error("Please enter OTP", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    try {
      setLoading(true);

      if (registerData.OTP.trim() === otp) {
        const res = await axios.post("/api/register", registerData);
        if (res.data.status) {
          toast.success("Registration successful!", {
            position: "top-right",
            autoClose: 2000,
          });
          await axios.post("/api/sucessregistration", {
            email: registerData.email,
          });
          setRegisterData({ email: "", contact: "", password: "", OTP: "" });
          setGetOtp(false);
          router.push("/login");
        } else {
          toast.error(res.data.message || "Registration failed", {
            position: "top-right",
            autoClose: 2000,
          });
        }
      } else {
        toast.error("Incorrect OTP", {
          position: "top-right",
          autoClose: 2000,
        });
        setMessage("Incorrect OTP. Please try again.");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong", {
        position: "top-right",
        autoClose: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-400 p-4">
      <FullPageLoader loading={loading} />
      {!loading && (
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
            Register
          </h2>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={registerData.email}
                onChange={getUserData}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label
                htmlFor="contact"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Contact
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                value={registerData.contact}
                onChange={getUserData}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your contact number"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={registerData.password}
                onChange={getUserData}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>

            {!getOtp && (
              <button
                type="button"
                onClick={sendOtp}
                className="w-full py-3 bg-gray-400 text-white font-semibold rounded-xl shadow-md hover:opacity-90 transition duration-200"
              >
                Send OTP
              </button>
            )}

            {getOtp && (
              <>
                <div className="flex gap-3 w-full justify-end">
                  <input
                    type="text"
                    name="OTP"
                    value={registerData.OTP}
                    maxLength={4}
                    onChange={getUserData}
                    className="w-full h-14 text-center text-xl font-semibold border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition"
                    placeholder="Enter OTP"
                  />
                </div>
                <p
                  className={`mt-4 text-center font-medium text-sm${
                    registerData.OTP.trim() !== otp
                      ? "text-red-500 animate-pulse"
                      : "text-green-500"
                  }`}
                >
                  {registerData.OTP.trim() !== otp ? message : "Verifying..."}
                </p>

                <button
                  type="submit"
                  onClick={verifyOtpAndRegister}
                  disabled={registerData.OTP.length !== 4}
                  className={`w-full py-3 font-semibold rounded-xl shadow-md transition duration-200 ${
                    registerData.OTP.length === 4
                      ? "bg-gray-400 text-white hover:opacity-90"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Verify OTP & Register
                </button>
              </>
            )}
          </form>

          <div className="mt-6 text-center text-sm text-gray-600 flex items-center justify-center gap-2">
            <a href="/login" className="hover:underline text-blue-600">
              Already Have an Account? Sign In
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
