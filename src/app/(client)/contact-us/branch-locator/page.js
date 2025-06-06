import React from "react";
import Contact from "../contactus";

export const metadata = {
  title: "Ambit Finvest Customer Care | MSME Support Services",
  description:
    "Connect with Ambit Finvest for MSME support. Reach our customer care for queries and assistance.",
};

const BranchLocators = () => {
  return <Contact currentPage="branch-locator" redirect="/contact-us" />;
};

export default BranchLocators;
