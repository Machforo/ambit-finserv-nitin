// app/about/page.js
import VisionPage from './about';

export const metadata = {
  title: "Ambit Finvest - MSME Loan Solutions",
  description: "Discover Ambit Finvest's mission, values, and leadership. Providing fast loans tailored to MSMEs, focusing on excellent customer service.",
  alternates: {
    canonical: "https://finvest.ambit.co/about-us",
  },
  };

export default function AboutPage() {
  return <VisionPage />;
}
