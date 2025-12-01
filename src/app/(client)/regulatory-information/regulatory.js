"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // ADD THIS LINE
import { BiSolidFilePdf } from "react-icons/bi";
import {
  MdDownloadForOffline,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
} from "react-icons/md";
import banner from "@/src/assets/images/anual.jpg";
import banner1 from "@/src/assets/images/ListingCompliances.png";
import banner2 from "@/src/assets/images/Disclosures.png";
import banner3 from "@/src/assets/images/Information.png";
import BackToTop from "@/src/components/BackToTop";
import HeroSection from "@/src/components/heroSection";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import { Loading } from "@/src/components/shared/Loading";
import Link from "next/link";
import YearSelector from "@/src/components/yearSelector";
function RegulatoryInformation() {
  const router = useRouter(); // ADD THIS LINE
  const [disclosure, setDisclosure] = useState(1);
  const onClickSubmit = () => {
    router.push("/apply");
  };
  const [selected, setSelected] = useState("Policies");
  const [border, setBorder] = useState(0);
  const [policiesData, setPoliciesData] = useState([]);
  const [disclosureData, setDisclosureData] = useState([]);
  const [complienceData, setComplienceData] = useState([]);
  const [annualReportsData, setAnnualReportsData] = useState([]);
  const { getQuery: getPolicies, loading: policiesLoading } = useGetQuery();
  const { getQuery: getDisclosure, loading: disclosureLoading } = useGetQuery();
  const { getQuery: getComplience, loading: complienceLoading } = useGetQuery();
  const { getQuery: getAnnualReports, loading: annualReportLoading } =
    useGetQuery();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [filteredData, setFilteredData] = useState(complienceData);
  const [filteredAData, setFilteredAData] = useState(annualReportsData);
  const [selectedYear, setSelectedYear] = useState(2025); // Initial selected year for compliances
  const [selectedAnnualYear, setSelectedAnnualYear] = useState(2025); // Initial selected year for annual reports

  const filteredComplianceData = complienceData.filter(
    (item) => Number(item.year) === Number(selectedYear)
  );
  const handleYearChange = (year) => {
    let Year = parseInt(year.split("-")[0]);
    setSelectedYear(Year);
    // setFilteredData(filteredComplianceData);
  };
  const filteredAnnualData = annualReportsData.filter((item) => {
    if (!item || item.year === undefined || item.year === null) return false;
    const itemYear = Number(item.year);
    const selectedYear = Number(selectedAnnualYear);
    return itemYear === selectedYear;
  });
  const handleYearChange1 = (year) => {
    let Year = parseInt(year.split("-")[0]);
    setSelectedAnnualYear(Year + 1);
    // setFilteredAData(filteredAnnualData);
  };
  const data = [
    "FY 2017",
    "FY 2018",
    "FY 2019",
    "FY 2020",
    "FY 2021",
    "FY 2022",
    "FY 2023",
    "FY 2024",
    "FY 2025",
  ];
  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % (data.length - 4)); // Increment current slide index
  };

  const prevSlide = () => {
    setCurrentSlide((currentSlide - 1 + (data.length - 4)) % (data.length - 4)); // Decrement current slide index
  };

  const downloadPDF = (pdfPath) => {
    const link = document.createElement("a");

    link.href = pdfPath;

    link.target = "_blank"; // Open in a new tab

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  const ARHead = [
    "Procedure - Return of property documents",
    "Framework on Change of Registered Mobile No",
    "Grievance Redressal Policy",
    "Corporate Governance",
    "Policy - Fair Practice Code",
    "Policy on Co-Lending",
    "Statutory Auditor Policy",
    "Policy - Restructuring of Advances",
    "Code of Conduct for Directors and Senior Management",
    "Policy - Corporate Social Responsibility",
    "Interest Rate Policy",
    "Policy - Moratorium - COVID-19",
    "Nomination and Remuneration Policy",
    "Policy for Preservation of Documents",
    "Prevention of Insider Trading Policy",
    "Related Party Transactions Policy",
    "Whistle Blower Policy",
    "RBI - Integrated Ombudsman Scheme and salient features",
    "Salient features of the Ombudsman Scheme for Non-Banking Financial Company",
    "List of Branches",
    "Terms and Conditions for appointment of an Independent Director",
  ];

  const ListCompliences = [
    "BSE - AU NCDs disclosure - 60(2)_April 2024",
    "BSE - AU NCDs disclosure - 57(4)_QE June 30, 2024",
    "BSE - AU NCDs disclosure - 57(1)_March 2024",
    "BSE - AU NCDs disclosure - 57(1)_signed",
    "Reg 51 - Conversion of CCPS into Equity shares",
    "Reg 51 - Intimation on issuance of equity shares",
    "Regulation-51 Intimation of Scrutinizers Report Unsecured Debenture Holders_sign",
    "Regulation-51 Intimation of Scrutinizers Report Secured Debenture Holders_signed",
    "Reg 51 Intimation of Proceedings Secured Debenture Holders_Signed",
    "Reg 51 Intimation of Proceedings Unsecured Debenture Holders_signed",
    "BSE - AU NCDs disclosure - 60(2)_March 2024",
    "BSE - AU NCDs disclosure - 57(1)_February 2024",
    "Regulation 51(2) and Sch III - Proceedings of the EGM",
    "Reg 51(2) - Change in Directors",
    "Newspaper Publication Intimation_signed",
    "Reg 52(7) - Utilisation of issue proceeds of NCS",
    "Reg 54 - Financial results and Assets cover",
    "Reg 52 - Financial Result",
    "BSE Intimation Covering Letter for Newspaper Publication",
    "Reg 51(2) - Outcome of Board meeting",
    "BSE Intimation Covering Letter for Publication in Navshakti Newspaper",
    "Reg 50(2) - Intimation of Unsecured DH meetings for merger",
    "Reg 50(2) - Intimation of Secured DH meetings for merger",
    "Letter to BSE - Regulation 55 - Credit Rating_signed",
    "BSE - AU NCDs disclosure - 60(2)_signed",
    "BSE - AU NCDs disclosure - 57(1)_January 2024",
    "Reg 50(1) - BM Intimation - February 9, 2024",
    "BSE - AU NCDs disclosure - 57(5)",
    "Intimation - Closure of Trading Window",
    "BSE - AU NCDs disclosure - 60(2)",
    "BSE - AU NCDs disclosure - 57(4)",
    "BSE - AU NCDs disclosure - 57(1)",
    "Regulation 51(2) and Sch III - Proceedings of the EGM",
    "BSE - AU NCDs disclosure - 60(2) - Dec 2023",
    "BSE - AU NCDs disclosure - 57(1) - Nov 2023",
    "Newspaper Publication Intimation Nov 9,2023",
    "Reg 51(2) - Change in Directors",
    "Reg 52 - Financial Results",
    "BSE - AU NCDs disclosure - 60(2) - August 2023",
    "BSE - AU NCDs disclosure - 57(1) - July 2023",
    "Reg 50(1) - BM Intimation - Final",
    "SDD Compliance Certificate - June 2023",
    "Reg 6(1) and 7(1)",
  ];

  const AnnualReports = [
    "EGM Notice_April 2, 2024",
    "Annual Return in Form MGT-7 (2022 - 23)",
    "Annual Return in Form MGT-7 (2021 - 22)",
    "Annual Return in Form MGT-7 (2020 - 21)",
    "Annual Return in Form MGT-7 (2019 - 20)",
    "Annual Report - FY23",
    "Annual Report - FY22",
    "Annual Report - FY21",
    "Annual Report - FY20",
    "Notice of AGM - 23.06.2023",
    "Notice of AGM - 10.06.2022",
    "Notice of AGM - 28.07.2021",
    "Notice of AGM - 28.07.2020",
  ];

  useEffect(() => {
    getPolicies({
      url: apiUrls?.policiesV2?.getAllPolicies({ page: 1, limit: 100 }),
      onSuccess: (result) => {
        // Response structure: { success: true, data: { policies: [...], pagination: {...} } }
        const data = result?.data?.data?.policies || result?.data?.policies || [];
        setPoliciesData(data);
      },
    });

    getDisclosure({
      url: apiUrls?.disclosuresV2?.getAllDisclosures({ page: 1, limit: 100 }),
      onSuccess: (result) => {
        // Response structure: { success: true, data: { disclosures: [...], pagination: {...} } }
        const data = result?.data?.data?.disclosures || result?.data?.disclosures || [];
        setDisclosureData(data);
      },
    });

    getComplience({
      url: apiUrls?.listingCompliancesV2?.getAllListingCompliances({ page: 1, limit: 100 }),
      onSuccess: (result) => {
        // Response structure: { success: true, data: { compliances: [...], pagination: {...} } }
        const data = result?.data?.data?.compliances || result?.data?.compliances || [];
        setComplienceData(data);
      },
    });

    getAnnualReports({
      url: apiUrls?.annualReportsV2?.getAllAnnualReports({ page: 1, limit: 100 }),
      onSuccess: (result) => {
        // Response structure from API: { success: true, data: { reports: [...], pagination: {...} } }
        // getQuery hook passes the axios response.data, so result = { success: true, data: { reports: [...] } }
        const data = result?.data?.reports || result?.data?.data?.reports || result?.data?.annualReports || result?.data?.data?.annualReports || [];
        const reportsArray = Array.isArray(data) ? data : [];
        setAnnualReportsData(reportsArray);
        
        // If we have data, ensure the selected year matches one of the available years
        if (reportsArray.length > 0) {
          const availableYears = [...new Set(reportsArray.map(item => Number(item.year)))].sort((a, b) => b - a);
          if (availableYears.length > 0) {
            // Set to the most recent year available in the data if current selection doesn't match
            setSelectedAnnualYear(prevYear => {
              return availableYears.includes(prevYear) ? prevYear : availableYears[0];
            });
          }
        }
      },
    });
  }, []);

  const addressdata = [1, 2];
  const items = [
    {
      title: "Policies",
      sliderImages: [
        {
          image: banner3,
          alt: "Wooden blocks stacked in a pyramid with various icons representing regulatory information on Ambit Finevest which provides unsecured business loans, business loans without collateral, used car loan, used commercial vehicle loan and many more.",
          heading1: "Policies",
          heading2: "",
        },
      ],
      content: {
        heading: banner.src,
        paragraph: (
          <div
            style={{ backgroundColor: "rgba(255,244,220)" }}
            className="flex flex-col gap-7 "
          >
            {policiesData?.map((heading, index) => (
              <div
                className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                key={index}
              >
                <div className="flex justify-between w-[100%] item-center">
                  <div className="flex items-center ">
                    <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                    <div className="font-regular text-lg capitalize mb-0 ml-3">
                      {heading?.title}
                    </div>
                  </div>
                  <MdDownloadForOffline
                    onClick={() => {
                      downloadPDF(heading?.upload_document);
                    }}
                    className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                  />
                </div>
              </div>
            ))}
          </div>
        ),
      },
      additionalData: "Policies Additional Data",
      onClick: () => setSelected("Policies"),
    },
    {
      title: "Disclosures",
      sliderImages: [
        {
          image: banner2,
          heading1: "Disclosures",
          heading2: "",
        },
      ],
      content: {
        heading: banner1.src,
        paragraph: (
          <div>
            <div className="flex justify-center item-center gap-8 flex-wrap mx-2">
              <div
                onClick={() => setDisclosure(1)}
                className={`${
                  disclosure == 1 &&
                  "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
                } border-2 rounded-lg shadow-2xl  border-red-700 px-2 py-2 text-center cursor-pointer h-[100px] w-72 md:w-60 flex flex-col items-center justify-center`}
              >
                <h2 className="text-lg ">Liquidity Risk </h2>
                <h2 className="text-lg ">Management Framework </h2>
              </div>
              <div
                onClick={() => setDisclosure(2)}
                className={`${
                  disclosure == 2 &&
                  "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
                } border-2 rounded-lg shadow-2xl border-red-700 w-72  md:w-60 h-[100px] text-center flex flex-col items-center justify-center  cursor-pointer`}
              >
                <h2 className="text-xl ">Secured assets possessed under the</h2>
                <h2 className="text-lg ">SARFAESI Act, 2002</h2>
              </div>
              <div
                onClick={() => setDisclosure(3)}
                className={`${
                  disclosure == 3 &&
                  "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
                } border-2 rounded-lg shadow-2xl border-red-700 w-72 md:w-60 h-[100px] text-center flex items-center justify-center  cursor-pointer`}
              >
                <h2 className="text-lg ">Public Notice for Branch Closure</h2>
              </div>
              <div
                onClick={() => setDisclosure(4)}
                className={`${
                  disclosure == 4 &&
                  "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
                } border-2 rounded-lg shadow-2xl border-red-700 w-72 md:w-60 h-[100px] flex items-center justify-center cursor-pointer`}
              >
                <h2 className="text-lg ">Notice of General Meetings</h2>
              </div>
              <div
                onClick={() => setDisclosure(5)}
                className={`${
                  disclosure == 5 &&
                  "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
                } border-2 rounded-lg shadow-2xl border-red-700 w-72 md:w-60 h-[100px] flex items-center justify-center cursor-pointer`}
              >
                <h2 className="text-lg ">Other Disclosures</h2>
              </div>
            </div>
            <div
              style={{ backgroundColor: "rgba(255,244,220)" }}
              className="flex flex-col gap-7 mt-6"
            >
              {disclosure == 1 &&
                disclosureData
                  ?.filter(
                    (item) =>
                      item?.type === "Liquidity Risk Management Framework"
                  )
                  ?.map((heading, index) => (
                    <div
                      className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                      key={index}
                    >
                      <div className="flex justify-between w-[100%] item-center">
                        <div className="flex items-center ">
                          <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                          <div className="font-regular text-lg capitalize mb-0 ml-3">
                            {heading?.title}
                          </div>
                        </div>
                        <MdDownloadForOffline
                          onClick={() => {
                            downloadPDF(heading?.upload_document);
                          }}
                          className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                        />
                      </div>
                    </div>
                  ))}
              {disclosure == 2 &&
                disclosureData
                  ?.filter(
                    (item) =>
                      item?.type ===
                      "Secured assets possessed under the SARFAESI Act, 2002"
                  )
                  ?.map((heading, index) => (
                    <div
                      className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                      key={index}
                    >
                      <div className="flex justify-between w-[100%] item-center">
                        <div className="flex items-center ">
                          <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                          <div className="font-regular text-lg capitalize mb-0 ml-3">
                            {heading?.title}
                          </div>
                        </div>
                        <MdDownloadForOffline
                          onClick={() => {
                            downloadPDF(heading?.upload_document);
                          }}
                          className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                        />
                      </div>
                    </div>
                  ))}
              {disclosure == 3 &&
                disclosureData
                  ?.filter(
                    (item) => item?.type === "Public Notice for Branch Closure"
                  )
                  ?.map((heading, index) => (
                    <div
                      className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                      key={index}
                    >
                      <div className="flex justify-between w-[100%] item-center">
                        <div className="flex items-center ">
                          <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                          <div className="font-regular text-lg capitalize mb-0 ml-3">
                            {heading?.title}
                          </div>
                        </div>
                        <MdDownloadForOffline
                          onClick={() => {
                            downloadPDF(heading?.upload_document);
                          }}
                          className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                        />
                      </div>
                    </div>
                  ))}
              {disclosure == 4 &&
                disclosureData
                  ?.filter(
                    (item) => item?.type === "Notice of General Meetings"
                  )
                  ?.map((heading, index) => (
                    <div
                      className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                      key={index}
                    >
                      <div className="flex justify-between w-[100%] item-center">
                        <div className="flex items-center ">
                          <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                          <div className="font-regular text-lg capitalize mb-0 ml-3">
                            {heading?.title}
                          </div>
                        </div>
                        <MdDownloadForOffline
                          onClick={() => {
                            downloadPDF(heading?.upload_document);
                          }}
                          className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                        />
                      </div>
                    </div>
                  ))}
              {disclosure == 5 &&
                disclosureData
                  ?.filter((item) => item?.type === "Other Disclosures")
                  ?.map((heading, index) => (
                    <div
                      className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[900px] w-full my-0 mx-auto shadow-md rounded-md"
                      key={index}
                    >
                      <div className="flex justify-between w-[100%] item-center">
                        <div className="flex items-center ">
                          <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                          <div className="font-regular text-lg capitalize mb-0 ml-3">
                            {heading?.title}
                          </div>
                        </div>
                        <MdDownloadForOffline
                          onClick={() => {
                            downloadPDF(heading?.upload_document);
                          }}
                          className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                        />
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        ),
      },
      additionalData: "Disclosures Additional Data",
      onClick: () => setSelected("Disclosures"),
    },
    {
      title: "Listing Compliances",
      sliderImages: [
        {
          image: banner1,
          heading1: "Listing Compliances",
          heading2: "",
        },
      ],
      content: {
        heading: banner.src,
        paragraph: (
          <>
            <YearSelector
              data={[
                "2019-20",
                "2020-21",
                "2021-22",
                "2022-23",
                "2023-24",
                "2024-25",
                "2025-26"
              ]}
              onYearChange={handleYearChange}
            />
            {/* <div className="px-4 py-4 mt-6 mb-10 flex items-center justify-between max-w-[1000px] w-full mx-auto">
              <MdKeyboardArrowLeft
                className="w-[5%] cursor-pointer text-3xl"
                onClick={prevSlide}
              />
              <div className="flex justify-between w-[90%] gap-4 font-medium text-xl mx-4 cursor-pointer">
                {data
                  .slice(currentSlide, currentSlide + 5)
                  .map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setBorder(index)}
                      className={`outline-none pb-2 ${
                        border === index ? "border-b-[1px] border-black" : ""
                      }`}
                    >
                      {item}
                    </button>
                  ))}
              </div>
              <MdKeyboardArrowRight
                className="w-[5%] cursor-pointer text-3xl"
                onClick={nextSlide}
              />
            </div> */}
            <div
              style={{ backgroundColor: "rgba(255,244,220)" }}
              className="flex flex-col gap-7 "
            >
              {filteredComplianceData.map((heading, index) => (
                <div
                  className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[1000px] w-full my-0 mx-auto shadow-md rounded-md"
                  key={index}
                >
                  {/* {console.log(heading)} */}
                  <div className="flex items-center ">
                    <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                    <div className="font-regular text-lg capitalize mb-0 ml-3">
                      {heading?.title}
                    </div>
                  </div>
                  <MdDownloadForOffline
                    onClick={() => {
                      downloadPDF(heading?.upload_document);
                    }}
                    className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                  />
                </div>
              ))}
            </div>
          </>
        ),
      },
      additionalData: "Listing Compliances Additional Data",
      onClick: () => setSelected("Listing Compliances"),
    },
    {
      title: "Annual Reports",
      sliderImages: [
        {
          image: banner,
          heading1: "Annual Reports",
          heading2: "",
        },
      ],
      content: {
        heading: banner1.src,
        paragraph: (
          <>
            <YearSelector
              data={["2019-20", "2020-21", "2021-22", "2022-23", "2023-24","2024-25", "2025-26"]}
              onYearChange={handleYearChange1}
              selectedY="2024-25"
            />
            <div
              style={{ backgroundColor: "rgba(255,244,220)" }}
              className="flex flex-col gap-7 mx-6"
            >
              {filteredAnnualData && filteredAnnualData.length > 0 ? (
                filteredAnnualData.map((heading, index) => (
                  <div
                    key={heading?.id || index}
                    className="px-4 py-4 flex items-center justify-between bg-gray-100 max-w-[1000px] w-full my-0 mx-auto shadow-md rounded-md"
                  >
                    <div className="flex items-center ">
                      <BiSolidFilePdf className="ml-2 text-3xl text-red-700" />
                      <div className="font-regular text-lg capitalize mb-0 ml-3">
                        {heading?.title}
                      </div>
                    </div>
                    <MdDownloadForOffline
                      onClick={() => {
                        downloadPDF(heading?.upload_document);
                      }}
                      className=" cursor-pointer ml-4 text-3xl text-red-700 mr-2"
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No annual reports found for the selected year.
                </div>
              )}
            </div>
          </>
        ),
      },
      additionalData: "Annual Reports Additional Data",
      onClick: () => setSelected("Annual Reports"),
    },
  ];

  if (
    policiesLoading ||
    disclosureLoading ||
    complienceLoading ||
    annualReportLoading
  ) {
    return <Loading />;
  }

  return (
    <div style={{ backgroundColor: "rgba(255,244,220)" }}>
      {/* */}
      <BackToTop />
      <HeroSection
        sliderImages={
          items.find((item) => item.title === selected)?.sliderImages
        }
        nbfc={false}
        visible={false}
      />
      <div className="flex justify-center">
        <div className="mt-10 flex justify-center items-center gap-2 md:gap-10">
          {items.map((item) => (
            <Link
              href={`/regulatory-information/#${item.title}`}
              key={item.title}
              onClick={item.onClick}
              title={item.title}
              className={`!rounded-full text-black px-2 bg-gray-300 ${
                selected === item.title &&
                "bg-gradient-to-r to-[#f68c28] from-[#722e3e] text-white"
              }`}
            >
              <button className="rounded-md px-2 md:px-6 py-1 font-semibold flex items-center gap-2 text-large whitespace-nowrap">
                {item.title}
              </button>
            </Link>
          ))}
        </div>
      </div>
      <div className="my-[3.2rem]">
        <div className="max-w-[1210px] my-0 mx-auto">
          {items.find((item) => item.title === selected)?.content.paragraph}
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}

export default RegulatoryInformation;