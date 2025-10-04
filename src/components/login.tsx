"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";
import FullPageLoader from "./FullPageLoader";

type loginDataType = {
  email: string;
  password: string;
};

const Login = () => {
  const [loginData, setLoginData] = useState<loginDataType>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/login", loginData, {
        withCredentials: true,
      });
      if (res.data.status) {
        await axios.post("/api/loginBack", {
          email: loginData.email,
        });
        setLoginData({ email: "", password: "" });
        toast.success("Login successful", {position: "top-right", autoClose: 2000})
        router.replace("/dashboard/Home");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed", {
        position: "top-right",
        autoClose: 2000,
      });
    }
    setLoading(false);
  };

  const getUserData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-400">
      <FullPageLoader loading={loading} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Login
        </h2>

        <div className="mb-5">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={loginData.email}
            onChange={(e) => getUserData(e)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={loginData.password}
            onChange={(e) => getUserData(e)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>

        <button
          type="submit"
          onClick={() => {
            handleLogin();
          }}
          className="w-full py-2 bg-gradient-to-r from-blue-400 to-blue-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-200"
        >
          Login
        </button>
        <div className="mt-6 text-center text-sm text-gray-600 flex items-center justify-center gap-2">
          <a href="#" className="text-black">
            Don't have an Account ?
          </a>
          <a href="/register" className="hover:underline text-blue-600">
            Create account
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;
