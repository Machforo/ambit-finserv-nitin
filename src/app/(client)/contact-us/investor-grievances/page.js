import React from "react";
import Contact from "../contactus";

export const metadata = {
  title: "Investor Grievances Redressal | Ambit Finvest",
  description:
    "Investor grievances redressal portal for Ambit Finvest. Contact our investor relations team for investment-related queries and concerns.",
};

const InvestorGrievances = () => {
  return <Contact currentPage="investor-grievances" redirect="/contact-us" />;
};

export default InvestorGrievances;
