// app/about/page.js
import Careers from './career';

export const metadata = {
  title: "Job Opportunities at Ambit Finvest - Join Our Team Today!",
  description: "Discover a variety of job openings at Ambit Finvest and advance your career with us. Explore employee benefits, life at Ambit, and apply for the latest positions in Mumbai and Maharashtra.",
  alternates: {
    canonical: "https://finvest.ambit.co/career",
  },


};

export default function Career() {
  return <Careers />;
}
