"use client";
import React, { useState, useEffect } from "react";
import banner from "@/src/assets/images/career11.png";
import ChatWithUs from "@/src/components/ChatWithUs";
import BackToTop from "@/src/components/BackToTop";
import HeroSection from "@/src/components/heroSection";
import LoanSection from "@/src/components/loanComponentCategory";
import { GoSearch } from "react-icons/go";
import CareerCard from "@/src/components/careerCard";
import CareerListCard from "@/src/components/careerListCard";
import { FaFilter } from "react-icons/fa";
import { FaListAlt } from "react-icons/fa";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { useRouter } from "next/navigation";
import Button from "@/src/components/button";

const IndianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function CareerPage() {
  const { getQuery, loading } = useGetQuery();
  const { getQuery: getMediaQuery, loading: getMediaLoading } = useGetQuery();
  const [careersData, setCareersData] = useState([]);
  const [mediaData, setMediaData] = useState([]);
  const [selected, setSelected] = useState("Explore jobs");
  const [searchKeywords, setSearchKeyWords] = useState("");
  const [grid, setGrid] = useState(true);
  const [filter, setFilter] = useState(false);
  const [state, setState] = useState("");
  const [department, setDepartment] = useState("");
  // const [list, setList] = useState(flase);
  const fetchAndFilterCareers = () => {
    getQuery({
      url: apiUrls?.careers?.getCareer,
      onSuccess: (result) => {
        const fetchedData = result?.data || [];
        const filteredCareers = fetchedData.filter((career) => {
          const careerState = career.state.toLowerCase();
          const careerDepartment = career.department.toLowerCase();
          return (
            (state ? careerState === state.toLowerCase() : true) &&
            (department ? careerDepartment === department.toLowerCase() : true)
          );
        });
        setCareersData(filteredCareers);
      },
    });
  };

  useEffect(() => {
    fetchAndFilterCareers();
  }, [state, department]);

  const listViewHandler = () => {
    setGrid(!grid);
  };
  useEffect(() => {
    getQuery({
      url: apiUrls?.careers?.getCareer,
      onSuccess: (result) => {
        setCareersData(result?.data);
      },
    });

    getMediaQuery({
      url: apiUrls?.funAtWork?.getFunAtWork,
      onSuccess: (result) => {
        setMediaData(result?.data);
      },
    });
  }, []);

  const onSearchItem = (text) => {
    getQuery({
      url: apiUrls?.careers?.searchCareer(text),
      onSuccess: (result) => {
        setCareersData(result?.data);
      },
    });
  };

  const sliderImages = [
    {
      image: banner,
      heading1: "Advance Your Career with Us",
      heading2: "",
    },
  ];

  const router = useRouter();

  return (
    <div>
      {/* */}
      <BackToTop />
      <HeroSection visible={false} sliderImages={sliderImages} />
      <div
        style={{
          backgroundColor: "#fff4dc",
        }}
      >
        <div className="w-screen  pb-10 " id="careers">
          <LoanSection
            items={[
              {
                title: "Explore jobs",
                onClick: () => {
                  setSelected("Explore jobs");
                  router.push("/career");
                },
              },
              {
                title: "Life At Ambit",
                onClick: () => {
                  setSelected("Life At Ambit");
                  router.push("/career/life-at-ambit");
                },
              },
              {
                title: "Employee Benefits & Perks",
                onClick: () => {
                  setSelected("Employee Benefits & Perks");

                  router.push("/career/benefits");
                },
              },
            ]}
            selected={selected}
          />
          <div className="pl-28">
            <div className="uppercase text-base font-semibold mb-5 text-center">
              Search jobs at Ambit finvest
            </div>
            <div className="flex  justify-center w-full">
              <input
                type="text"
                placeholder="Search..."
                className="sm:w-[40%] w-[60%] rounded-l-lg h-10 focus:ring-0 focus:ring-offset-0 outline-none pl-2"
                onChange={(e) => {
                  setSearchKeyWords(e.target.value);
                }}
              />
              <button
                onClick={() => {
                  onSearchItem(searchKeywords);
                }}
                className="h-10  text-xl text-white font-medium sm:w-[14%] w-[25%] rounded-r-lg bg-red-500 flex items-center justify-center"
              >
                <GoSearch />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between sm:mx-auto max-w-6xl mx-7 mb-8">
          <div className="sm:text-3xl text-xl   uppercase">
            Latest{" "}
            <span className="font-semibold">Jobs ({careersData?.length})</span>
          </div>
          <div className="flex items-center  space-x-20">
            <div className="flex space-x-4">
              <button
                className="uppercase flex items-center justify-center  h-12 w-44 border-2 font-medium border-black "
                onClick={listViewHandler}
              >
                <div>
                  <FaListAlt className="h-6 w-6 mr-2" />
                </div>
                {grid ? "List View" : "Grid View"}
              </button>

              <button
                onClick={() => setFilter((prev) => !prev)}
                className="uppercase flex items-center justify-center  h-12 w-44 border-2 font-medium border-black "
              >
                <div>
                  <FaFilter className="h-6 w-6 mr-2" />
                </div>
                filter results
              </button>
            </div>
          </div>
        </div>
        {filter && (
          <div className=" mb-4 text-xl font-medium flex justify-end gap-8 max-w-6xl mx-auto">
            <div class="relative inline-block">
              <select
                onChange={(e) => {
                  setState(e.target.value);
                  // const selectedState = e.target.value.toLowerCase();

                  // if (careersData.length === 0) {
                  //   getQuery({
                  //     url: apiUrls?.careers?.getCareer,
                  //     onSuccess: (result) => {
                  //       const fetchedData = result?.data;

                  //       const filteredCareers = fetchedData.filter(
                  //         (career) =>
                  //           career.state.toLowerCase() === selectedDepartment
                  //       );

                  //       setCareersData(filteredCareers);
                  //     },
                  //   });
                  // } else {
                  //   const filteredCareers = careersData.filter(
                  //     (career) =>
                  //       career.department.toLowerCase() === selectedDepartment
                  //   );
                  //   setCareersData(filteredCareers);
                  // }
                }}
                class="border border-black w-72  max-h-[300px] px-4 py-2 pr-10 appearance-none "
              >
                <option disabled selected>
                  Select State
                </option>
                {IndianStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  class="fill-current h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 12l-7-7h14z" />
                </svg>
              </div>
            </div>

            <div class="relative inline-block">
              <select
                onChange={(e) => {
                  setDepartment(e.target.value);
                  // const selectedDepartment = e.target.value.toLowerCase();
                  // if (careersData.length === 0) {
                  //   getQuery({
                  //     url: apiUrls?.careers?.getCareer,
                  //     onSuccess: (result) => {
                  //       const fetchedData = result?.data;
                  //       const filteredCareers = fetchedData.filter(
                  //         (career) =>
                  //           career.department.toLowerCase() ===
                  //           selectedDepartment
                  //       );
                  //       setCareersData(filteredCareers);
                  //     },
                  //   });
                  // } else {
                  //   const filteredCareers = careersData.filter(
                  //     (career) =>
                  //       career.department.toLowerCase() === selectedDepartment
                  //   );
                  //   setCareersData(filteredCareers);
                  // }
                }}
                class="border border-black w-72 px-4 py-2 pr-10 appearance-none"
              >
                <option disabled selected>
                  Select Department
                </option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  class="fill-current h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 12l-7-7h14z" />
                </svg>
              </div>
            </div>
          </div>
        )}
        <div
          className={`mb-8 max-w-6xl sm:mx-auto mx-7  gap-8 justify-center items-center ${
            grid && "grid grid-cols-1 lg:grid-cols-3"
          }`}
        >
          {careersData?.map((item, index) =>
            grid ? (
              <>
                <CareerCard key={index} data={item} />
              </>
            ) : (
              <>
                <CareerListCard key={index} data={item} />
              </>
            )
          )}
        </div>
        <div className="w-full flex justify-center text-xl font-semibold">
          OR
        </div>
        <div className="w-fit sm:w-full mx-2 flex justify-center text-lg font-medium">
          No current matches? Don&#39;t hesitate - submit your CV and be first
          in line for future openings!
        </div>
        <div className="flex justify-center w-full">
          <Button
            classNames="mt-2"
            onClick={() => {
              router.push("/career/form");
            }}
          />
        </div>
        <NewsLetter />
      </div>
    </div>
  );
}
