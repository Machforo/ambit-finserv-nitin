// app/about/page.js
import SecuredBusinessLoan from './secured-buiness-loan';

export const metadata = {
  title: "Online Application for Secured Business Loans",
  description: "Apply for secured business loans online. Fast approval, minimal documentation, and a dedicated relationship manager to assist you. Start your application now!",
  alternates: {
    canonical: "https://finvest.ambit.co/apply/secured-business-loan",
  },

};

export default function SecuredBusinessLoans() {
  return <SecuredBusinessLoan />;
}
