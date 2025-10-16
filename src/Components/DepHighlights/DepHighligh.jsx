import React from "react";
import { motion } from "framer-motion";
function DepHighligh({ content, title }) {
  return (
    <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="department-highlight h-100"
      >
        <div className="highlight-icon">
          <i className="bi bi-activity"></i>
        </div>
        <h4>{title}</h4>
        <p>{content}</p>
        <a href="#" className="highlight-cta">
          Learn More
        </a>
      </motion.div>
    </div>
  );
}

export default DepHighligh;
