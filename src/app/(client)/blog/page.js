// app/about/page.js
import Blogs from './blog';

export const metadata = {
  title: "Ambit Finvest Blogs - Expert Tips for Financial Growth",
  description: "Explore Ambit Finvest blogs for expert tips on financial growth and stay informed with our latest insights to boost your business success.",
  alternates: {
    canonical: "https://finvest.ambit.co/blog",
  },

};

export default function Blog() {
  return <Blogs />;
}
