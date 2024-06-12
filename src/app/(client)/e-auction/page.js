import BackToTop from "@/src/components/BackToTop";
import ChatWithUs from "@/src/components/ChatWithUs";
import HeroSection from "@/src/components/heroSection";
import NewsLetter from "@/src/components/newsLetter";
import banner from "@/src/assets/images/banner/bannerr1.jpeg";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
import Link from "next/link";
import React from "react";

export default function E_auction() {
  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    {
      image: banner1,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
    {
      image: banner2,
      heading1: "Scale Up Your Business",
      heading2: "Amplify Your Profit",
    },
  ];

  return (
    <div>
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} />
      <div className=" my-10">
        <div className="text-center">
          <div className="text-xl text-gray-500">Welcome to</div>
          <div className="text-5xl font-medium">Ambit Finvest E-Auction</div>
        </div>
        <div className=" text-gray-500 mt-6 pl-8">
          Auction Details summaries as below:
        </div>
        <div className="h-[1px] w-screen bg-gray-200 mb-10"></div>
        <div className="overflow-y-auto max-w-[1320px] mx-auto">
          <table className="border-collapse w-full">
            <thead className="bg-[#f30402] text-white">
              <tr>
                <th className="border border-white px-4 py-2  ">S.No.</th>
                <th className="border border-white px-4 py-2 ">City/State</th>
                <th className="border border-white px-4 py-2 ">
                  Name of Customer
                </th>
                <th className="border border-white px-4 py-2">
                  Property Owner
                </th>
                <th className="border border-white px-4 py-2">
                  Property Address
                </th>
                <th className="border border-white px-4 py-2">
                  Reserved Price(RP)
                </th>
                <th className="border border-white px-4 py-2">End Amount</th>
                <th className="border border-white px-4 py-2">
                  Last Date Of EMD
                </th>
                <th className="border border-white px-4 py-2">
                  Date of Inspection
                </th>
                <th className="border border-white px-4 py-2">
                  Date of E_Auction
                </th>
                <th className="border border-white px-4 py-2">Documents</th>
              </tr>
            </thead>
            <tbody>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  1
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  2
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  3
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  4
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  5
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  6
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  7
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr className="uppercase text-sm ">
                <td className="border border-gray-400 align-top px-3 py-2 ">
                  8
                </td>
                <td className="border border-gray-400 align-top px-3 py-2  ">
                  Ludhiana
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  chauhan furniture house
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  mukhtiyar kaur
                </td>
                <td className="border border-gray-400 align-top px-3 py-2 w-44">
                  ALL THAT PIECE AND PARCEL OF PROPERTY MEASURING 605 SQ. YARDS,
                  COMPRISED UNDER IN KHASRA NO. 8//5/1 8//6/2, 8//7, 8//14/2,
                  259, 8//4, 245, 7//11, 7//20/1, 7//26, 8//6/3, 46, 7//10/2,
                  8//6/4, 811/15/1, KHATTA NO. 86/93, 94, 87/95, 88/96, 320/336
                  AS PER JAMABANDI FOR THE YEAR 2011-2012, SITUATED AT VILLAGE
                  MANGLI TANDA, RAHON ROAD, BACKSIDE GOVT. SCHOOL, H. B. NO. 49,
                  TEH. & DISTT. LUDHIANA, PUNJAB – 141007
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 4,266,738.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  {" "}
                  Rs. 426,674.00
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-23
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-18
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  2024-04-30
                </td>
                <td className="border border-gray-400 align-top px-3 py-2">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 1
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 2
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="font-semibold "
                        href="https://finvest.ambit.co/docs/FE%20-english%20publication%2020-03-2024.pdf"
                      >
                        Publication Paper 3
                      </Link>
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
