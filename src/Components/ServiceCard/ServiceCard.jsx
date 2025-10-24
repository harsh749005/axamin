import React from "react";
import { ArrowRight } from "lucide-react";

function ServiceCard({ img, title, alt }) {
  // The card itself is the grid item. Spacing is applied in the parent's grid.
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1">
      <div className="specialty-image relative">
        <img
          src={img}
          alt={alt}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlay icon for hover */}
        <div className="absolute top-4 right-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowRight size={20} />
        </div>
      </div>
      <div className="specialty-content p-5">
        <h5 className="text-lg font-semibold text-gray-900">{title}</h5>
      </div>
    </div>
  );
}

export default ServiceCard;
