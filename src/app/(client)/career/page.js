// app/about/page.js
import Careers from './career';

export const metadata = {
  title: "Careers at Ambit Finvest | Job Openings in Mumbai & Madhya Pradesh",
  description:
    "Explore job opportunities at Ambit Finvest in IT, Credit, Marketing, and more. Apply now for roles in Mumbai and Madhya Pradesh with great benefits!",
  keywords:
    "Ambit Finvest jobs, careers at Ambit, job openings Mumbai, Madhya Pradesh jobs, IT jobs, Credit Manager vacancy, Java Developer jobs, Marketing Executive roles, employee benefits Ambit, SME lending careers",
  alternates: {
    canonical: "https://finvest.ambit.co/career",
  },
  robots: {
    index: false,
    follow: true,
  }

};

export default function Career() {
  return <Careers />;
}
