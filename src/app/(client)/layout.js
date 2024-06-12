import ChatWithUs from "@/src/components/ChatWithUs";
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/header/Navbar";
import React from "react";

const ClientLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}

      <Footer />
    </>
  );
};

export default ClientLayout;
