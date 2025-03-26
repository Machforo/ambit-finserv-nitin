import React from 'react'
import dynamic from 'next/dynamic';

const Impact = dynamic(() => import('./top-5-changes-union-budget-2024-impacting-msmes'), { ssr: false });


export const metadata = {
  title: "Union Budget 2024: Top 5 MSME Highlights",
  description: "Explore 5 key Union Budget highlights for MSMEs: bigger loans, TReDS access, and more to grow your business!",
  keywords:"Union Budget 2024, Union Budget 2024 meme, budget 2024 msme key insights",
  alternates: {
    canonical: "https://finvest.ambit.co/blog/top-5-changes-union-budget-2024-impacting-msmes",
  },
  openGraph: {
    title: "Top 5 Union Budget Highlights for MSMEs",
    description:
      "Discover 5 Union Budget highlights for MSMEs—bigger Mudra loans, TReDS access, and credit support to thrive!",
  },
};


const page = () => {
  return (
    <Impact/>
  )
}

export default page