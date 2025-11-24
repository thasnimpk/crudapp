import React, { useState } from "react";
import img1 from "../../src/assets/30fa38de1bf4074f56c103066afe8bef.jpg";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handlelogin = async () => {
    try {
      const response = await axios.post("http://localhost:5000/Admin/login", {
        email,
        password,
      });

      console.log("Login response:", response.data);

      if (response.data.success === true) {
        alert("Login successful!");
        navigate("/Admin");
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error or network issue. Please try again later.");
    }
  };

  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="h-screen w-[50%] bg-gray-200 flex justify-center items-center">
        <div className="h-[70%] w-[70%] bg-amber-50">
          <h1 className="text-6xl text-center m-2 font-bold text-[#003153]">Liora</h1>
          <h3 className="text-center m-3 text-[#36454F]">Sign in here</h3>

          <div className="h-[100px] w-full ml-7">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Email Address
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="email"
              className="w-[75%] px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="h-[100px] w-full ml-7">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Password
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-[75%] px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="h-[100px] w-full flex justify-center items-center">
            <button
              onClick={handlelogin}
              className="h-[45px] w-[15%] bg-blue-950 text-white font-semibold px-4 py-1 mt-8 rounded-2xl"
            >
              Login
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundImage: `url(${img1})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="h-screen w-[50%]"
      ></div>
    </div>
  );
}

export default Login;
