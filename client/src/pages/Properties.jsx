import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";

function Properties() {

  const [properties, setProperties] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [selectedType, setSelectedType] =
    useState("All");

  const [minArea, setMinArea] =
    useState("");

  const [bedrooms, setBedrooms] =
    useState("");

  const [bathrooms, setBathrooms] =
    useState("");

  useEffect(() => {

    const fetchProperties = async () => {

      try {

        const res = await axios.get(
          "http://127.0.0.1:5000/api/properties"
        );

        setProperties(res.data);

      } catch (error) {

        console.log(error);

      }
    };

    fetchProperties();

  }, []);

  // FILTER

  const filteredProperties =
    properties.filter((property) => {

      const matchesSearch =

        property.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        property.location
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =

        selectedType === "All" ||

        property.type === selectedType;

      const matchesArea =

        minArea === "" ||

        parseInt(property.area) >=
        parseInt(minArea);

      const matchesBedrooms =

        bedrooms === "" ||

        property.bedrooms >=
        parseInt(bedrooms);

      const matchesBathrooms =

        bathrooms === "" ||

        property.bathrooms >=
        parseInt(bathrooms);

      return (

        matchesSearch &&
        matchesType &&
        matchesArea &&
        matchesBedrooms &&
        matchesBathrooms

      );

    });

  return (

    <div className="bg-[#0F0F10] min-h-screen text-[#F5F2EA] overflow-x-hidden">

      <Navbar />

      <section className="pt-[160px] pb-24">

        <div className="max-w-[1900px] mx-auto px-12">

          {/* HEADER */}

          <div className="mb-16">

            <p className="text-[#C8A96B] uppercase tracking-[0.45em] text-sm mb-5">

              Exclusive Collection

            </p>

            <h1 className="text-[72px] leading-none mb-6">

              Luxury Properties

            </h1>

            <p className="text-[#B8B1A6] text-[22px] max-w-[900px] leading-[1.8]">

              Discover world-class villas,
              penthouses, premium residences,
              and architectural masterpieces.

            </p>

          </div>

          {/* MAIN LAYOUT */}

          <div className="grid grid-cols-[380px_1fr] gap-16 items-start">

            {/* SIDEBAR */}

            <div className="sticky top-[140px]">

              <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[32px] p-10">

                <h2 className="text-[54px] leading-none mb-14">

                  Filters

                </h2>

                {/* SEARCH */}

                <div className="mb-10">

                  <label className="block text-[#B8B1A6] mb-4 uppercase tracking-[0.08em] text-sm">

                    Search

                  </label>

                  <input
                    type="text"
                    placeholder="Search properties..."
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    className="w-full bg-[#111112] border border-[#2A2A2D] rounded-2xl px-5 py-4 text-[#F5F2EA] outline-none"
                  />

                </div>

                {/* TYPE */}

                <div className="mb-10">

                  <label className="block text-[#B8B1A6] mb-4 uppercase tracking-[0.08em] text-sm">

                    Property Type

                  </label>

                  <select
                    value={selectedType}
                    onChange={(e) =>
                      setSelectedType(e.target.value)
                    }
                    className="w-full bg-[#111112] border border-[#2A2A2D] rounded-2xl px-5 py-4 text-[#F5F2EA] outline-none"
                  >

                    <option>All</option>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Penthouse</option>
                    <option>House</option>

                  </select>

                </div>

                {/* AREA */}

                <div className="mb-10">

                  <label className="block text-[#B8B1A6] mb-4 uppercase tracking-[0.08em] text-sm">

                    Minimum Area

                  </label>

                  <input
                    type="number"
                    placeholder="e.g. 1500 sqft"
                    value={minArea}
                    onChange={(e) =>
                      setMinArea(e.target.value)
                    }
                    className="w-full bg-[#111112] border border-[#2A2A2D] rounded-2xl px-5 py-4 text-[#F5F2EA] outline-none"
                  />

                </div>

                {/* BEDROOMS */}

                <div className="mb-10">

                  <label className="block text-[#B8B1A6] mb-4 uppercase tracking-[0.08em] text-sm">

                    Bedrooms

                  </label>

                  <select
                    value={bedrooms}
                    onChange={(e) =>
                      setBedrooms(e.target.value)
                    }
                    className="w-full bg-[#111112] border border-[#2A2A2D] rounded-2xl px-5 py-4 text-[#F5F2EA] outline-none"
                  >

                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>

                  </select>

                </div>

                {/* BATHROOMS */}

                <div className="mb-10">

                  <label className="block text-[#B8B1A6] mb-4 uppercase tracking-[0.08em] text-sm">

                    Bathrooms

                  </label>

                  <select
                    value={bathrooms}
                    onChange={(e) =>
                      setBathrooms(e.target.value)
                    }
                    className="w-full bg-[#111112] border border-[#2A2A2D] rounded-2xl px-5 py-4 text-[#F5F2EA] outline-none"
                  >

                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>

                  </select>

                </div>

              </div>

            </div>

            {/* PROPERTY GRID */}

            <div>

              <div className="grid grid-cols-3 gap-10">

                {filteredProperties.map((property) => (

                  <PropertyCard
                    key={property._id}
                    property={property}
                  />

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>

  );
}

export default Properties;