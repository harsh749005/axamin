import React from "react";
import { motion } from "framer-motion";
function ServiceCard({ img, title, alt }) {
  return (
    <div className="w-full md:w-1/2 lg:w-1/4 px-4">
      <div className="specialty-card">
        <div className="specialty-image">
          <img src={img} alt={alt} className="w-full h-auto" loading="lazy" />
        </div>
        <div className="specialty-content">
          <h5>{title}</h5>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
