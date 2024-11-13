import React from 'react'
import dynamic from 'next/dynamic';

const Impact = dynamic(() => import('./top-5-changes-union-budget-2024-impacting-msmes'), { ssr: false });


export const metadata = {
  title: "Top 5 Benefits for MSMEs in Union Budget 2024",
  description: "Learn about the top 5 changes in the Union Budget 2024 that significantly impact MSMEs and their growth prospects.",
};


const page = () => {
  return (
    <Impact/>
  )
}

export default page