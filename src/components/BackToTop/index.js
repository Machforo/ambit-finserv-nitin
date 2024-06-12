"use client";
import React, { useEffect, useState } from "react";
import { Fa0, FaChevronRight } from "react-icons/fa6";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  function goToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  function listenToScroll() {
    const height = 250;
    const winScroll =
      document.body.scrollTop || document.documentElement.scrollTop;
    if (winScroll > height) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }
  useEffect(() => {
    window.addEventListener("scroll", listenToScroll);
  }, []);
  return (
    isVisible && (
      <div
        onClick={goToTop}
        className="z-10 cursor-pointer scroll-smooth fixed top-[73%]  right-10 h-10 w-10 rounded-full bg-[#F30402] flex items-center justify-center"
      >
        <FaChevronRight className="-rotate-90" fill="white" />
      </div>
    )
  );
}
