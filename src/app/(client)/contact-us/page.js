// app/about/page.js
import Contact from './contactus';

export const metadata = {
  title: "Ambit Finvest Support | Offices, Contact & Branch Finder",
  description:
    "Reach Ambit Finvest at 9115998000 or customercare@ambit.co. Explore our Mumbai offices & branch finder for queries or grievance redressal.",
  keywords:
    "Ambit Finvest contact, Ambit House Mumbai, branch locator Ambit, grievance redressal Ambit, corporate office Andheri, registered office Lower Parel, customercare@ambit.co, Mumbai finance company",
  alternates: {
    canonical: "https://finvest.ambit.co/contact-us",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function Contactus() {
  return <Contact />;
}
