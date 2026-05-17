import { useState } from "react";

import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Invalid credentials");

    }

  };

  return (

    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#0D0D0F]">

      {/* BACKGROUND IMAGE */}

      <img
        src="https://images.pexels.com/photos/7031402/pexels-photo-7031402.jpeg"
        alt="Luxury"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-black/70" />

      {/* GLOW */}

      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-[#C8A96B]/10 blur-[120px] rounded-full" />

      {/* CARD */}

      <div className="relative z-10 w-full max-w-[520px] px-8">

        <div className="bg-[#18181B]/95 border border-[#2A2A2D] rounded-[32px] p-12 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.45)]">

          {/* HEADER */}

          <div className="text-center mb-12">

            <p className="text-[#C8A96B] uppercase tracking-[0.35em] text-xs mb-5">

              PrimeNest Luxury Living

            </p>

            <h1 className="text-[54px] text-white font-semibold leading-none mb-5">

              Welcome Back

            </h1>

            <p className="text-[#A1A1AA] text-[16px] leading-relaxed">

              Login to access your premium
              real estate dashboard.

            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* EMAIL */}

            <div>

              <label className="block text-[#D4D4D8] text-[13px] uppercase tracking-[0.18em] mb-4 ml-1">

                Email Address

              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full h-[58px] bg-[#111112] border border-[#2A2A2D] rounded-xl px-5 text-white text-[15px] outline-none placeholder-[#71717A] focus:border-[#C8A96B] transition-all"
              />

            </div>

            {/* PASSWORD */}

            <div>

              <label className="block text-[#D4D4D8] text-[13px] uppercase tracking-[0.18em] mb-4 ml-1">

                Password

              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full h-[58px] bg-[#111112] border border-[#2A2A2D] rounded-xl px-5 text-white text-[15px] outline-none placeholder-[#71717A] focus:border-[#C8A96B] transition-all"
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="w-full h-[60px] bg-[#C8A96B] text-black rounded-xl text-[17px] font-semibold hover:bg-[#d6b67a] transition-all mt-2"
            >

              Login

            </button>

          </form>

          {/* FOOTER */}

          <p className="text-center text-[#A1A1AA] mt-10 text-[15px]">

            Don’t have an account?{" "}

            <Link
              to="/register"
              className="text-[#C8A96B] hover:underline"
            >

              Register

            </Link>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Login;