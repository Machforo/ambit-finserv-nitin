import React from "react";
import Contact from "../contactus";

export const metadata = {
  title: "Ambit Finvest Customer Care | MSME Support Services",
  description:
    "Connect with Ambit Finvest for MSME support. Reach our customer care for queries and assistance.",
};

const GrievancesRedressal = () => {
  return <Contact currentPage="grievances-redressal" redirect="/contact-us" />;
};

export default GrievancesRedressal;
