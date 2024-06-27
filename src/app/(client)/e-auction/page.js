"use client";
import BackToTop from "@/src/components/BackToTop";
import ChatWithUs from "@/src/components/ChatWithUs";
import HeroSection from "@/src/components/heroSection";
import NewsLetter from "@/src/components/newsLetter";
import banner from "@/src/assets/images/banner/H1.png";
import banner1 from "@/src/assets/images/banner/secondbanner.jpeg";
import banner2 from "@/src/assets/images/banner/bannerr3.jpeg";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";

export default function E_auction() {
  const { getQuery } = useGetQuery();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const sliderImages = [
    {
      image: banner,
      heading1: "Achieve Your Milestones",
      heading2: "with Our Business Loans",
    },
    // {
    //   image: banner1,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
    // {
    //   image: banner2,
    //   heading1: "Scale Up Your Business",
    //   heading2: "Amplify Your Profit",
    // },
  ];
  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.eAuction?.getAuction,
      onSuccess: (result) => {
        setData(result?.data);
        console.log(result?.data, "data of e-auction");
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };
  useEffect(() => {
    fetchedCompliences();
  }, []);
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
              {data.map((item, idx) => {
                return (
                  <tr key={idx} className="uppercase text-sm ">
                    <td className="border border-gray-400 align-top px-3 py-2 ">
                      {idx + 1}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2  ">
                      {item.city}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.name_of_customer}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.property_owner}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2 w-44">
                      {item.property_address}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.reserved_price}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.emd_amount}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.last_date_of_emd}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.date_of_inspection}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      {item.date_of_eauction}
                    </td>
                    <td className="border border-gray-400 align-top px-3 py-2">
                      <ul className="space-y-4">
                        <li>
                          <Link
                            href={`${item.publication_paper_one}`}
                            className="font-semibold "
                          >
                            Publication Paper 1
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="font-semibold "
                            href={`${item.publication_paper_two}`}
                          >
                            Publication Paper 2
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="font-semibold "
                            href={`${item.publication_paper_three}`}
                          >
                            Auction Notice
                          </Link>
                        </li>
                      </ul>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
