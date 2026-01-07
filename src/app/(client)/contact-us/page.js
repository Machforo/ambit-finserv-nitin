// app/about/page.js
import Contact from "./contactus";

export const metadata = {
  title: "Ambit Finvest Customer Care | MSME Support Services",
  description:
    "Connect with Ambit Finvest for MSME support. Reach our customer care for queries and assistance.",
  alternates: {
    canonical: "https://finvest.ambit.co/contact-us",
  },
};

export default function Contactus() {
  return <Contact currentPage="contact-us" />;
}
