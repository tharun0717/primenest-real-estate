import { useState } from "react";

import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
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

      await axios.post(
        "http://127.0.0.1:5000/api/auth/register",
        formData
      );

      alert("Registration successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration failed");

    }

  };

  return (

    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#0D0D0F]">

      {/* BACKGROUND */}

      <img
        src="https://images.pexels.com/photos/6129999/pexels-photo-6129999.jpeg"
        alt="Luxury"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-black/70" />

      {/* GLOW */}

      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-[#C8A96B]/10 blur-[120px] rounded-full" />

      {/* CARD */}

      <div className="relative z-10 w-full max-w-[520px] px-8">

        <div className="bg-[#18181B]/95 border border-[#2A2A2D] rounded-[32px] p-12 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.45)]">

          {/* HEADER */}

          <div className="text-center mb-12">

            <p className="text-[#C8A96B] uppercase tracking-[0.35em] text-xs mb-5">

              PrimeNest Elite Collection

            </p>

            <h1 className="text-[54px] text-white font-semibold leading-none mb-5">

              Create Account

            </h1>

            <p className="text-[#A1A1AA] text-[16px] leading-relaxed">

              Join the future of luxury
              real estate today.

            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* NAME */}

            <div>

              <label className="block text-[#D4D4D8] text-[13px] uppercase tracking-[0.18em] mb-4 ml-1">

                Full Name

              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full h-[58px] bg-[#111112] border border-[#2A2A2D] rounded-xl px-5 text-white text-[15px] outline-none placeholder-[#71717A] focus:border-[#C8A96B] transition-all"
              />

            </div>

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
                placeholder="Create password"
                required
                className="w-full h-[58px] bg-[#111112] border border-[#2A2A2D] rounded-xl px-5 text-white text-[15px] outline-none placeholder-[#71717A] focus:border-[#C8A96B] transition-all"
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="w-full h-[60px] bg-[#C8A96B] text-black rounded-xl text-[17px] font-semibold hover:bg-[#d6b67a] transition-all mt-2"
            >

              Create Account

            </button>

          </form>

          {/* FOOTER */}

          <p className="text-center text-[#A1A1AA] mt-10 text-[15px]">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-[#C8A96B] hover:underline"
            >

              Login

            </Link>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Register;