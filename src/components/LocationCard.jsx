import React from "react";
import { FiMapPin } from "react-icons/fi";
import { FaCar } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { FaBolt } from "react-icons/fa";
import { FaCheckSquare } from "react-icons/fa";
import { GiShield } from "react-icons/gi";
import { GiMoneyStack } from "react-icons/gi";

const LocationCard = () => {
  return (
    <div className="bg-white rounded-2xl p-6 w-full shadow-xl border border-gray-200">
      
      {/* TOP 2 INPUTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Location */}
        <div>
          <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
            <FiMapPin className="text-red-500" /> Your Location
          </label>
          <input
            type="text"
            placeholder="Enter your address or area"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#DB8820] outline-none"
          />
        </div>

        {/* Select Service */}
        <div>
          <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2 ">
            <FaCar className="text-orange-600 mr-2" /> Select Service
          </label>
          <select
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#DB8820] outline-none"
          >
            <option>Choose a service</option>
            <option>Exterior Car Wash</option>
            <option>Interior Deep Clean</option>
            <option>Full Car Detailing</option>
          </select>
        </div>
      </div>

      {/* BUTTONS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        {/* Book Instant Service */}
        <button className="flex items-center justify-center gap-2 bg-[#DB8820] text-black font-semibold py-3 rounded-lg text-lg shadow-md hover:bg-[#ca7c1c] transition">
          <FaCar /> Book Instant Service <FaBolt />
        </button>

        {/* Call Button */}
        <button className="flex items-center justify-center gap-3 border border-gray-500 py-3 rounded-lg text-lg font-semibold text-gray-800">
          <FiPhoneCall className="text-red-600 text-xl" />
          Call: +91 12345 67891
        </button>
      </div>

      {/* BOTTOM BADGES */}
      <div className="flex flex-wrap items-center gap-6 mt-6 text-gray-700">

        <div className="flex items-center gap-2">
          <FaCheckSquare className="text-green-600" />
          <p>Free Inspection</p>
        </div>

        <div className="flex items-center gap-2">
          <GiShield className="text-red-600" />
          <p>100% Satisfaction</p>
        </div>

        <div className="flex items-center gap-2">
          <GiMoneyStack className="text-yellow-500" />
          <p>Best Price Guarantee</p>
        </div>

      </div>
    </div>
  );
};

export default LocationCard;
