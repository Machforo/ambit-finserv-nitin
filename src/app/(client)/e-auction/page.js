// app/about/page.js
import Auction from './eauction';

export const metadata = {
  title: "Ambit Finvest Property Auctions in India",
  description: "Join Ambit Finvest's property e-auctions in India. Check schedules, prices, and inspection dates. Place your bids now!",
  alternates: {
    canonical: "https://finvest.ambit.co/e-auction",
  },

};

export default function Eauction() {
  return <Auction />;
}
