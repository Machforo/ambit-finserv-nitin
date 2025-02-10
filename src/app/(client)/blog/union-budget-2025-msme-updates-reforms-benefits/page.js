import React from "react";
import Budget from "./union-budget-2025-msme-updates-reforms-benefits";

export const metadata = {
  title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
  description:
    "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
  keywords:
    "Budget 2025, MSME in India, New MSME classification, Credit for MSMEs, Union Budget 2025-26",
  alternates: {
    canonical:
      "https://finvest.ambit.co/blog/union-budget-2025-msme-updates-reforms-benefits",
  },
  openGraph: {
    title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    description:
      "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
    url: "https://finvest.ambit.co/blog/union-budget-2025-msme-updates-reforms-benefits",
    siteName: "Ambit Finvest",
    images: [
      {
        url: "https://ambittestbuckets.s3.ap-south-1.amazonaws.com/images/1738668863638.jpeg",
        width: 1200,
        height: 630,
        alt: "Union Budget 2025 MSME Reforms",
      },
    ],
  },
  twitter: {
    card: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    title: "Union Budget 2025-26: Empowering Indian MSMEs for Greater Growth",
    description:
      "Explore the transformative changes for MSMEs in the Union Budget 2025-26. Learn about new classifications, enhanced credit access, and tax reforms aimed at boosting India's small businesses.",
    images: ["https://ambittestbuckets.s3.ap-south-1.amazonaws.com/images/1738668863638.jpeg"],
  },
};



const page = () => {
  return <Budget />;
};

export default page;
