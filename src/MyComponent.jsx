import React from "react";
import arrow from "./assets/arrow.svg";

export default function MyComponent() {
  const scrollDown = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
  <button onClick={scrollDown}>""
    <img src={arrow} alt="Arrow" className="absolute left-[90%]  top-[3200px] filter brightness-0 invert w-40 h-80"  />
  </button>
  );
}