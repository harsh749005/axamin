import React from "react";
import logo from "../../../assets/logo.png";

const TypingIndicator = () => (
  <div className="flex items-start space-x-3 sm:space-x-4">
    <div className="relative flex-shrink-0 w-10 h-10 flex items-center justify-center bg-transparent rounded-full">
      {/* <span className="text-gray-700 font-bold text-sm">A</span> */}
      <img src={logo} alt="logo" className="w-8 h-8" />
      <div className="absolute w-10 h-10 inset-0 rounded-full border-2 border-transparent border-t-blue-600 animate-spin"></div>
    </div>
    <div className="flex space-x-1 p-4 bg-gray-200 rounded-2xl">
      <div
        className="w-2 h-2 bg-gray-500  rounded-full animate-bounce"
        style={{ animationDelay: "0ms" }}
      ></div>
      <div
        className="w-2 h-2 bg-gray-500  rounded-full animate-bounce"
        style={{ animationDelay: "150ms" }}
      ></div>
      <div
        className="w-2 h-2 bg-gray-500  rounded-full animate-bounce"
        style={{ animationDelay: "300ms" }}
      ></div>
    </div>
  </div>
);

export default TypingIndicator;
