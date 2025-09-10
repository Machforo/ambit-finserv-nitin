import React from "react";
import Contact from "../contactus";

export const metadata = {
  title: "Customer Grievances Redressal | Ambit Finvest",
  description:
    "Customer grievances redressal portal for Ambit Finvest. Submit your service-related complaints and track resolution progress.",
};

const CustomerGrievances = () => {
  return <Contact currentPage="customer-grievances" redirect="/contact-us" />;
};

export default CustomerGrievances;
