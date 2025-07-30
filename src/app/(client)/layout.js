"use client";
import ChatWithUs from "@/src/components/ChatWithUs";
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/header/Navbar";
import React, { useEffect } from "react";

const ClientLayout = ({ children }) => {
  // useEffect(() => {
  //   // Disable right-click context menu
  //   const handleContextMenu = (e) => {
  //     e.preventDefault();
  //     return false;
  //   };

  //   // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
  //   const handleKeyDown = (e) => {
  //     if (
  //       e.key === "F12" ||
  //       (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
  //       (e.ctrlKey && e.key === "U")
  //     ) {
  //       e.preventDefault();
  //       return false;
  //     }
  //   };

  //   // Disable text selection
  //   const handleSelectStart = (e) => {
  //     e.preventDefault();
  //     return false;
  //   };

  //   // Add event listeners
  //   document.addEventListener("contextmenu", handleContextMenu);
  //   document.addEventListener("keydown", handleKeyDown);
  //   document.addEventListener("selectstart", handleSelectStart);

  //   // Cleanup event listeners on unmount
  //   return () => {
  //     document.removeEventListener("contextmenu", handleContextMenu);
  //     document.removeEventListener("keydown", handleKeyDown);
  //     document.removeEventListener("selectstart", handleSelectStart);
  //   };
  // }, []);

  return (
    <>
      <Navbar />
      {children}

      <Footer />
    </>
  );
};

export default ClientLayout;
