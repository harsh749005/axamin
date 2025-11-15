import React from "react";

function FooLinks({
  title,
  l1,
  l2,
  l3,
  l4,
  l5,
  href1,
  href2,
  href3,
  href4,
  href5,
}) {
  return (
    // Sets the width of the column in the footer grid
    <div className="w-1/2 lg:w-1/4 px-4 mb-8 lg:mb-0">
      {/* Link Title */}
      <h6 className="text-lg font-semibold text-white mb-4">{title}</h6>

      {/* List of Links */}
      <nav className="flex flex-col space-y-3">
        <a
          href={href1}
          className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
        >
          {l1}
        </a>
        <a
          href={href2}
          className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
        >
          {l2}
        </a>
        <a
          href={href3}
          className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
        >
          {l3}
        </a>
        <a
          href={href4}
          className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
        >
          {l4}
        </a>
        <a
          href={href5}
          className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
        >
          {l5}
        </a>
      </nav>
    </div>
  );
}

export default FooLinks;
