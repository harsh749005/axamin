import React, { memo } from "react";
import logo from "../../../assets/logo.png";
import styled from "styled-components";

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="loader">
        <div className="box-load1" />
        <div className="box-load2" />
        <div className="box-load3" />
        <div className="box-load4" />
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .loader {
    display: flex;
    align-items: center;
    transition: all 0.4s;
  }

  .loader div {
    margin-left: 0.3rem;
    background-color: rgb(34, 34, 34);
    box-shadow: inset 1px 1px 4px black;
    border-radius: 100%;
    height: 0.5rem;
    width: 0.5rem;
  }

  .loader div:first-child {
    margin-left: 0;
  }

  .box-load1 {
    animation: brighten 1.2s infinite;
  }

  .box-load2 {
    animation: brighten 1.2s infinite;
    animation-delay: 0.2s;
  }

  .box-load3 {
    animation: brighten 1.2s infinite;
    animation-delay: 0.4s;
  }

  .box-load4 {
    animation: brighten 1.2s infinite;
    animation-delay: 0.6s;
  }

  @keyframes brighten {
    100% {
      background-color: rgb(165, 165, 165);
      box-shadow: none;
    }
  }
`;

const TypingIndicator = () => (
  <div className="flex items-start space-x-3 sm:space-x-4">
    <div className="relative flex-shrink-0 w-10 h-10 flex items-center justify-center bg-transparent rounded-full">
      <img src={logo} alt="logo" className="w-8 h-8" />
    </div>
    <div className="flex items-start pt-3">
      <Loader />
    </div>
  </div>
);

export default memo(TypingIndicator);
