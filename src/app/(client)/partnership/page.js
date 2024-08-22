// app/about/page.js
import Partnerships from './partnership';

export const metadata = {
  title: "Ambit Finvest's Trusted Partners",
  description: "Join Ambit Finvest and collaborate with industry-leading partners like Lendingkart and Bajaj. Empower your business with our trusted financial and insurance solutions.",
  alternates: {
    canonical: "https://finvest.ambit.co/partnership",
  },

};

export default function PartnerShipPage() {
  return <Partnerships />;
}
