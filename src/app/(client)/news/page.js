// app/about/page.js
import NewsSection from './news';

export const metadata = {
  title: "Ambit Finvest - Latest News & Updates",
  description: "Stay informed with the latest news and press releases, including Daiwa Securities' acquisition of a minority stake in Ambit Finvest",
  alternates: {
    canonical: "https://finvest.ambit.co/news",
  },

};

export default function News() {
  return <NewsSection />;
}
