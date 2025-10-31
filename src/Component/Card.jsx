import React from "react";
import { Bookmark } from "lucide-react";

const Card = ({company, img, position, price}, prp) => {
  console.log(prp)
  return (
   <div className="w-full max-w-md rounded-2xl shadow-lg bg-white text-black p-6 flex flex-col gap-6 transition-transform hover:-translate-y-1">
        {/* Card Top */}
        <div className="flex items-center justify-between">
          <img
            className="h-14 w-14 rounded-full border-2 border-gray-200 p-1.5 object-cover"
            src={img}
            alt="Company Logo"
          />
          <button className="border border-gray-300 rounded-xl flex items-center gap-2 px-4 py-1.5 text-sm font-medium hover:bg-gray-50 transition">
            Save
            <Bookmark size={18} />
          </button>
        </div>

        {/* Card Middle */}
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold mb-1">
            {company} <span className="text-xs font-normal text-gray-500">· 5 Days Ago</span>
          </h3>
          <h2 className="text-xl font-extrabold mb-2">{position}</h2>
          <div className="flex gap-3">
            <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
              Part Time
            </span>
            <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
              Senior Level
            </span>
          </div>
        </div>

        {/* Card Bottom */}
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-lg font-bold text-green-600">{price}</h3>
            <p className="text-gray-600 text-sm">Mumbai, India</p>
          </div>
          <button className="bg-black text-white rounded-xl px-6 py-2 font-semibold hover:bg-gray-900 transition">
            Apply now
          </button>
        </div>
      </div>
       
  );
};

export default Card;
