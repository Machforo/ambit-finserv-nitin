// app/about/page.js
import LoanPage from './loan';

export const metadata = {
  title: "Apply Online for Udyam Loan - Fast Approval",
  description: "Need a fast Udyam loan? Apply online with Ambit Finvest. Benefit from quick processing, minimum documentation, and personalized support. Start now!",
  alternates: {
    canonical: "https://finvest.ambit.co/unsecured-business-loan",
  },

};

export default function AboutPage() {
  return <LoanPage />;
}
