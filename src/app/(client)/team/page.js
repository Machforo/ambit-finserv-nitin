// app/about/page.js
import Teams from './team';

export const metadata = {
  title: "Ambit Finvest Management Team | Leadership & Board of Directors",
  description:
    "Get to know Ambit Finvest’s leadership, with our Board of Directors and key management steering innovation and achievement in financial services.",
  keywords:
    "Ambit Finvest leadership, board directors Ambit, key management, financial advisors, Sanjay Agarwal CEO, Anil Mehta, Shalini Kamath, Ashok Wadhwa, NBFC management",
  alternates: {
    canonical: "https://finvest.ambit.co/team",
  },
  robots: {
    index: false,
    follow: true,
  }
};

export default function Team() {
  return <Teams />;
}
