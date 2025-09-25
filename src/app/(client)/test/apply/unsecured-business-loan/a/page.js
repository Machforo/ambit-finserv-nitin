// app/about/page.js
import UnsecuredBusinessLoan from "./unsecured-buiness-loan";

export const metadata = {
  title: "Online Application for Unsecured Business Loans",
  description:
    "Apply for unsecured business loans online. Fast approval, minimal documentation, and a dedicated relationship manager to assist you. Start your application now!",
  alternates: {
    canonical: "https://finvest.ambit.co/secured-business-loan",
  },
};

export default function AffiliateMarketing() {
  return <UnsecuredBusinessLoan />;
}
