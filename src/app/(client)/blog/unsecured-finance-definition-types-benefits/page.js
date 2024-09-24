import React from "react";
import BusinessLoans from "./unsecured-finance-definition-types-benefits";

export const metadata = {
  title: "Unsecured Finance: Definition, Benefits, and Key Loan Types",
  description:
    "Learn what unsecured finance is, explore its benefits, and discover the various types of unsecured loans available to businesses and individuals.",
  keywords:
    "Unsecured finance, Types of unsecured finance, Small business finance,How to apply for unsecured loans, No collateral business loans, secured vs unsecured loan",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/unsecured-finance-definition-types-benefits",
  },
  openGraph: {
    title:
      "Unsecured vs. Secured Loans: Key Differences Every Business Owner Should Know",
    description:
      "Compare unsecured and secured loans to understand their differences in collateral, interest rates, and loan amounts, helping you make informed financial decisions.",
  },
};

const page = () => {
  return <BusinessLoans />;
};

export default page;
