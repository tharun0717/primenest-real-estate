import { Link } from "react-router-dom";

import {
  BedDouble,
  Bath,
  Move,
} from "lucide-react";

function PropertyCard({ property }) {

  const saveProperty = () => {

    const savedProperties =
      JSON.parse(
        localStorage.getItem(
          "savedProperties"
        )
      ) || [];

    const alreadySaved =
      savedProperties.find(
        (item) =>
          item._id === property._id
      );

    if (alreadySaved) {

      alert("Property already saved");

      return;
    }

    savedProperties.push(property);

    localStorage.setItem(
      "savedProperties",
      JSON.stringify(savedProperties)
    );

    alert("Property saved successfully");

  };

  return (

    <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[28px] overflow-hidden hover:-translate-y-2 transition-all duration-500">

      {/* IMAGE */}

      <div>

        <img
          src={property.image}
          alt={property.title}
          className="w-full h-[280px] object-cover"
        />

      </div>

      {/* CONTENT */}

      <div className="p-7">

        <h2 className="text-[32px] leading-tight mb-3 text-[#F5F2EA] font-semibold">

          {property.title}

        </h2>

        <p className="text-[#B8B1A6] text-lg mb-5">

          {property.location}

        </p>

        <h3 className="text-[#C8A96B] text-[40px] mb-7 font-semibold">

          {property.price}

        </h3>

        {/* FEATURES */}

        <div className="flex justify-between items-center text-[#B8B1A6] mb-8">

          <div className="flex items-center gap-2">

            <BedDouble size={18} />

            <span>

              {property.bedrooms} Beds

            </span>

          </div>

          <div className="flex items-center gap-2">

            <Bath size={18} />

            <span>

              {property.bathrooms} Baths

            </span>

          </div>

          <div className="flex items-center gap-2">

            <Move size={18} />

            <span>

              {property.area}

            </span>

          </div>

        </div>

        {/* BUTTONS */}

        <div className="flex flex-col gap-4">

          {/* SAVE BUTTON */}

          <button
            onClick={saveProperty}
            className="w-full border border-[#C8A96B] text-[#C8A96B] py-4 rounded-2xl text-lg font-semibold hover:bg-[#C8A96B] hover:text-black transition-all duration-300"
          >

            Save Property

          </button>

          {/* VIEW DETAILS */}

          <Link
            to={`/property/${property._id}`}
            className="block text-center bg-[#C8A96B] text-black py-4 rounded-2xl text-lg font-semibold hover:bg-[#d6b67a] hover:text-black transition-all duration-300"
          >

            View Details

          </Link>

        </div>

      </div>

    </div>

  );
}

export default PropertyCard;