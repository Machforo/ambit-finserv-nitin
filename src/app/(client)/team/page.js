// app/about/page.js
import Teams from './team';

export const metadata = {
  title: "Management Team & Leadership | Ambit Finvest",
  description: "Meet Ambit Finvest's leadership team. Our Board of Directors and key management ensure success and innovation in financial services.",
  alternates: {
    canonical: "https://finvest.ambit.co/team",
  },

};

export default function Team() {
  return <Teams />;
}
