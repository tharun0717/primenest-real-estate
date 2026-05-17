import { useEffect, useState } from "react";
import { useParams, useNavigate,} from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

import {
  BedDouble,
  Bath,
  Maximize,
  MapPin,
} from "lucide-react";

function PropertyDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchProperty = async () => {

      try {

        const res = await axios.get(
          `http://127.0.0.1:5000/api/properties/${id}`
        );

        setProperty(res.data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

    fetchProperty();

  }, [id]);

  if (loading) {
    return (
      <div className="bg-[#0F0F10] min-h-screen text-white flex items-center justify-center text-3xl">
        Loading Property...
      </div>
    );
  }

  const deleteProperty = async () => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this property?"
  );

  if (!confirmDelete) return;

  try {

    await axios.delete(
      `http://127.0.0.1:5000/api/properties/${id}`
    );

    alert("Property Deleted");

    navigate("/properties");

  } catch (error) {

    console.log(error);

  }
};

  return (
    <div className="bg-[#0F0F10] min-h-screen text-[#F5F2EA]">

      <Navbar />

      <div className="max-w-[1600px] mx-auto px-10 pt-[170px] pb-20">

        <div className="grid grid-cols-2 gap-16">

          {/* IMAGE */}

          <div>

            <img
              src={property.image}
              alt={property.title}
              className="w-full h-[650px] object-cover rounded-[36px]"
            />

          </div>

          {/* DETAILS */}

          <div>

            <p className="text-[#C8A96B] text-lg mb-4">

              {property.type}

            </p>

            <h1 className="text-6xl leading-tight mb-6">

              {property.title}

            </h1>

            <div className="flex items-center gap-3 text-[#B8B1A6] text-lg mb-8">

              <MapPin size={20} />

              <span>{property.location}</span>

            </div>

            <h2 className="text-5xl text-[#C8A96B] mb-10">

              {property.price}

            </h2>

            {/* FEATURES */}

            <div className="flex items-center gap-12 border-y border-[#2A2A2D] py-8 mb-10">

              <div className="flex items-center gap-3">

                <BedDouble
                  className="text-[#C8A96B]"
                  size={24}
                />

                <span className="text-lg">

                  {property.bedrooms} Bedrooms

                </span>

              </div>

              <div className="flex items-center gap-3">

                <Bath
                  className="text-[#C8A96B]"
                  size={24}
                />

                <span className="text-lg">

                  {property.bathrooms} Bathrooms

                </span>

              </div>

              <div className="flex items-center gap-3">

                <Maximize
                  className="text-[#C8A96B]"
                  size={24}
                />

                <span className="text-lg">

                  {property.area}

                </span>

              </div>

            </div>

            {/* DESCRIPTION */}

            <div className="mb-12">

              <h3 className="text-3xl mb-6">

                Description

              </h3>

              <p className="text-[#B8B1A6] leading-9 text-lg">

                {property.description}

              </p>

            </div>

            {/* BUTTONS */}

            <div className="flex items-center gap-5">

              <button className="bg-[#C8A96B] hover:bg-[#d6b67a] text-black px-10 py-5 rounded-2xl text-lg font-semibold transition-all">

                Contact Agent

              </button>

              <button className="border border-[#2A2A2D] hover:border-[#C8A96B] px-10 py-5 rounded-2xl text-lg transition-all">

                Schedule Visit

              </button>

              <button onClick={() => navigate(`/edit-property/${id}`)}className="border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-black px-10 py-5 rounded-2xl text-lg transition-all">
                
                Edit Property

              </button>

              <button onClick={deleteProperty} className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-10 py-5 rounded-2xl text-lg transition-all">
                
                Delete Property
                
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PropertyDetails;