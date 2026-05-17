import { useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

function AddProperty() {

  const [formData, setFormData] =
    useState({

      title: "",
      location: "",
      price: "",
      bedrooms: "",
      bathrooms: "",
      area: "",
      type: "",
      image: "",
      description: "",

    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://127.0.0.1:5000/api/properties",

        formData

      );

      alert(
        "Property added successfully"
      );

      setFormData({

        title: "",
        location: "",
        price: "",
        bedrooms: "",
        bathrooms: "",
        area: "",
        type: "",
        image: "",
        description: "",

      });

    } catch (error) {

      console.log(error);

      alert(
        "Failed to add property"
      );

    }

  };

  return (

    <div className="bg-[#0F0F10] min-h-screen text-[#F5F2EA]">

      <Navbar />

      <section className="pt-[180px] pb-28 px-10">

        <div className="max-w-[1300px] mx-auto">

          {/* HEADER */}

          <div className="mb-20">

            <p className="text-[#C8A96B] uppercase tracking-[0.5em] text-base mb-6">

              Luxury Listing Portal

            </p>

            <h1 className="text-[84px] leading-none mb-8 font-semibold">

              Add New Property

            </h1>

            <p className="text-[#B8B1A6] text-[24px] leading-[1.9] max-w-[900px]">

              Create elegant real estate
              listings with premium
              presentation, detailed
              specifications, and luxury
              marketplace styling.

            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="bg-[#18181B] border border-[#2A2A2D] rounded-[40px] p-16"
          >

            <div className="grid grid-cols-2 gap-x-14 gap-y-14">

              {/* TITLE */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Property Title

                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Luxury Villa"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* LOCATION */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Location

                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Bangalore, India"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* PRICE */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Price

                </label>

                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="₹2,50,00,000"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* TYPE */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Property Type

                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 outline-none"
                >

                  <option value="">

                    Select Type

                  </option>

                  <option value="Villa">

                    Villa

                  </option>

                  <option value="Apartment">

                    Apartment

                  </option>

                  <option value="Penthouse">

                    Penthouse

                  </option>

                  <option value="House">

                    House

                  </option>

                </select>

              </div>

              {/* BEDROOMS */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Bedrooms

                </label>

                <input
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  placeholder="4"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* BATHROOMS */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Bathrooms

                </label>

                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  placeholder="5"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* AREA */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Area

                </label>

                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="4500 sqft"
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

              {/* IMAGE */}

              <div>

                <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                  Image URL

                </label>

                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  required
                  style={{
                    color: "#F5F2EA",
                    fontSize: "20px",
                  }}
                  className="w-full h-[72px] bg-[#111112] border border-[#2A2A2D] rounded-2xl px-7 placeholder-[#777] outline-none"
                />

              </div>

            </div>

            {/* DESCRIPTION */}

            <div className="mt-16">

              <label className="block mb-5 text-[#B8B1A6] uppercase tracking-[0.12em] text-base">

                Property Description

              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the luxury property..."
                required
                style={{
                  color: "#F5F2EA",
                  fontSize: "20px",
                }}
                className="w-full bg-[#111112] border border-[#2A2A2D] rounded-3xl px-7 py-7 placeholder-[#777] outline-none min-h-[240px]"
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="mt-16 w-full h-[80px] bg-[#C8A96B] text-black rounded-2xl text-[24px] font-semibold hover:bg-[#d6b67a] transition-all"
            >

              Add Property

            </button>

          </form>

        </div>

      </section>

    </div>

  );
}

export default AddProperty;