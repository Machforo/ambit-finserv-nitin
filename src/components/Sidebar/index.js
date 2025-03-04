import React, { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { images } from "@/src/assets/images";
import { LoginContext } from "@/src/app/admin/layout";
import { IoIosArrowDown } from "react-icons/io";
import { MdSpaceDashboard } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import { BsQrCodeScan } from "react-icons/bs";

import {
  FaAddressCard,
  FaBlog,
  FaNewspaper,
  FaUserGraduate,
} from "react-icons/fa6";
import { TbFileAnalytics } from "react-icons/tb";
import { RiAuctionFill, RiLockPasswordFill } from "react-icons/ri";
import { MdPolicy } from "react-icons/md";
import { GrCompliance } from "react-icons/gr";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { TbCopy } from "react-icons/tb";
import { MdOutlineLocalPostOffice } from "react-icons/md";
import { SiLibreoffice } from "react-icons/si";
import { BsPostcard } from "react-icons/bs";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { TbGiftCard } from "react-icons/tb";
import { FaPodcast } from "react-icons/fa";
import { MdOutlineFactCheck } from "react-icons/md";
import { GiPiggyBank } from "react-icons/gi";
import { MdSubscriptions } from "react-icons/md";
import { CiBoxList } from "react-icons/ci";
import { GiLaurelsTrophy } from "react-icons/gi";
import { IoDocumentText } from "react-icons/io5";

const Sidebar = ({ sidebarOpen, setSidebarOpen = () => {} }) => {
  const [RegulatoryOpen, setRegulatoryOpen] = useState(false);
  const [NewsOpen, setNewsOpen] = useState(false);
  const [CareerOpen, setCareerOpen] = useState(false);
  const [nachMandateOpen, setNachMandate] = useState(false);
  const [AboutOpen, setAboutOpen] = useState(false);
  const [AddressOpen, setAddressOpen] = useState(false);
  const [users, setUsers] = useState({});
  const router = useRouter()
  let { setLoginState } = useContext(LoginContext);
  const pathname = usePathname();

  const trigger = useRef(null);
  const sidebar = useRef(null);

  let storedSidebarExpanded = "true";
  const [sidebarExpanded, setSidebarExpanded] = useState(
    storedSidebarExpanded === null ? false : storedSidebarExpanded === "true"
  );

  useEffect(() => {
    const getItems = localStorage.getItem("user");
    if (getItems) {
      try {
        const parsedItems = JSON.parse(getItems);
        setUsers(parsedItems);
      } catch (error) {
        console.error("Failed to parse JSON", error);
      }
    }
  }, []);

  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  useEffect(() => {
    const keyHandler = ({ key }) => {
      if (!sidebarOpen || key !== "Escape") return;
      setSidebarOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", sidebarExpanded.toString());
    if (sidebarExpanded) {
      document.querySelector("body")?.classList.add("sidebar-expanded");
    } else {
      document.querySelector("body")?.classList.remove("sidebar-expanded");
    }
  }, [sidebarExpanded]);

  return (
    <aside
      ref={sidebar}
      className={`absolute left-0 top-0 z-9999 flex h-screen w-72.5 flex-col overflow-y-hidden bg-white duration-300 ease-linear dark:bg-boxdark lg:static lg:translate-x-0 text-black shadow-lg border-r-2 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <Link href="/">
          <Image
            className="mt-6"
            width={200}
            height={12}
            src={images.AmbitFinvestLogo}
            alt="Logo"
          />
        </Link>

        <button
          ref={trigger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          className="block lg:hidden"
        >
          <svg
            className="fill-current"
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
              fill=""
            />
          </svg>
        </button>
      </div>
      {users?.role === "admin" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              {/* <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3> */}
              <ul className="mb-6 flex flex-col gap-1.5">
                <li>
                  <Link
                    href="/admin/DashboardAmeneties"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <MdSpaceDashboard size={16} />
                    Dashboard
                  </Link>
                  <div
                    onClick={() => setRegulatoryOpen((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <IoDocuments size={16} />
                    Investors
                    <IoIosArrowDown
                      className={`ml-2 ${RegulatoryOpen && "rotate-180"}`}
                    />
                  </div>
                  {RegulatoryOpen && (
                    <div className="pl-4">
                      <Link
                        href="/admin/policies"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <MdPolicy size={16} />
                        Policies
                      </Link>
                      <Link
                        href="/admin/disclosure"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <TbCopy size={16} />
                        Disclosure
                      </Link>
                      <Link
                        href="/admin/ListingCompliences"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <GrCompliance size={16} />
                        Listing Compliences
                      </Link>
                      <Link
                        href="/admin/AnnualReports"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <HiOutlineDocumentReport size={16} />
                        Annual Reports
                      </Link>
                    </div>
                  )}
                  <div
                    onClick={() => setCareerOpen((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <FaUserGraduate size={16} />
                    Careers
                    <IoIosArrowDown
                      className={`ml-4 ${CareerOpen && "rotate-180"}`}
                    />
                  </div>
                  {CareerOpen && (
                    <div className="pl-4">
                      <Link
                        href="/admin/resume"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <MdOutlineLocalPostOffice size={16} />
                        Resume
                      </Link>
                      <Link
                        href="/admin/adhocApplications"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <SiLibreoffice size={16} />
                        Adhoc Job Applications
                      </Link>

                      <Link
                        href="/admin/careers"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <BsPostcard size={16} />
                        Job Posting
                      </Link>
                      <Link
                        href="/admin/funAtWork"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <AiOutlineFundProjectionScreen size={16} />
                        Fun At Work
                      </Link>
                      <Link
                        href="/admin/perks"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <TbGiftCard size={16} />
                        Perks & Benefits
                      </Link>
                    </div>
                  )}
                  <div
                    onClick={() => setAboutOpen((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <MdOutlineFactCheck size={16} />
                    About Us
                    <IoIosArrowDown
                      className={`ml-4 ${AboutOpen && "rotate-180"}`}
                    />
                  </div>
                  {AboutOpen && (
                    <div className="pl-4">
                      <Link
                        href="/admin/testimonial"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <FaPodcast size={16} />
                        Testimonial
                      </Link>
                      <Link
                        href="/admin/awards"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <GiLaurelsTrophy size={16} />
                        Awards
                      </Link>
                      <Link
                        href="/admin/blogs"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <FaBlog size={16} />
                        Blogs
                      </Link>
                    </div>
                  )}
                  <div
                    onClick={() => setNewsOpen((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <FaNewspaper size={16} />
                    News
                    <IoIosArrowDown
                      className={`ml-8 ${NewsOpen && "rotate-180"}`}
                    />
                  </div>
                  {NewsOpen && (
                    <div className="pl-4">
                      <Link
                        href="/admin/News"
                        className={`group  relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <FaNewspaper size={16} />
                        News
                      </Link>
                      <Link
                        href="/admin/MediaContact"
                        className={`group  relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <TbFileAnalytics size={16} />
                        Media Contact
                      </Link>
                    </div>
                  )}
                  <div
                    onClick={() => setAddressOpen((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <FaAddressCard size={16} />
                    Address
                    <IoIosArrowDown
                      className={`ml-2 ${AddressOpen && "rotate-180"}`}
                    />
                  </div>
                  {AddressOpen && (
                    <div className="pl-4">
                      <Link
                        href="/admin/Address"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <FaAddressCard size={16} />
                        Address
                      </Link>
                      <Link
                        href="/admin/branchAddress"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <FaAddressCard size={16} />
                        Branch Address
                      </Link>
                    </div>
                  )}
                  <Link
                    href="/admin/LoanApplication"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <GiPiggyBank size={16} />
                    Loan Applications
                  </Link>
                  <Link
                    href="/admin/e-cards"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <GiPiggyBank size={16} />
                    E-Cards
                  </Link>
                  <Link
                    href="/admin/connector_onboarding"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <IoDocumentText size={16} />
                   Connector Onboarding
                  </Link>
                  <Link
                    href="/admin/qrCodes"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <BsQrCodeScan size={16} />
                    Qr Codes
                  </Link>

                  <Link
                    href="/admin/e-auction"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <RiAuctionFill size={16} />
                    E-auction
                  </Link>
                  <Link
                    href="/admin/Subscriptions"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <MdSubscriptions size={16} />
                    Subscriptions
                  </Link>
                  <div
                    onClick={() => setNachMandate((prev) => !prev)}
                    className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <FaUserGraduate size={16} />
                    Nach Mandate
                    <IoIosArrowDown
                      className={`ml-4 ${nachMandateOpen && "rotate-180"}`}
                    />
                  </div>
                  {nachMandateOpen && (
                    <div>
                      <Link
                        href="/admin/LoanDetails"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <CiBoxList size={16} />
                        Upload Loan Details
                      </Link>
                      <Link
                        href="/admin/NachMandate"
                        className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                          pathname.includes("calendar") &&
                          "bg-graydark dark:bg-meta-4"
                        }`}
                      >
                        <RiAuctionFill size={16} />
                        Nach Mandate Status
                      </Link>
                    </div>
                  )}

                  <Link
                    href="/admin/update-password"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <RiLockPasswordFill size={16} />
                    Update Password
                  </Link>
                </li>
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}
                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}

      {users?.role === "eauction_user" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3>

              <ul className="mb-6 flex flex-col gap-1.5">
                <li>
                  <Link
                    href="/admin/e-auction"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    E-auction
                  </Link>
                </li>
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}
                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}

      {users?.role === "mandate_user" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3>

              <ul className="mb-6 flex flex-col gap-1.5">
                <li>
                  {/* <Link
                    href="/admin/LoanDetails"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    
                    Loan Details
                  </Link> */}
                  <Link
                    href="/admin/NachMandate"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    {/* <RiAuctionFill size={16} /> */}
                    Nach Mandate
                  </Link>
                </li>
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}
                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}

      {users?.role === "career_user" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3>

              <ul className="mb-6 flex flex-col gap-1.5">
                <div
                  onClick={() => setCareerOpen((prev) => !prev)}
                  className={`group cursor-pointer relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                    pathname.includes("calendar") &&
                    "bg-graydark dark:bg-meta-4"
                  }`}
                >
                  <FaUserGraduate size={16} />
                  Careers
                  <IoIosArrowDown
                    className={`ml-4 ${CareerOpen && "rotate-180"}`}
                  />
                </div>
                {CareerOpen && (
                  <div className="pl-4">
                    <Link
                      href="/admin/resume"
                      className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname.includes("calendar") &&
                        "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <MdOutlineLocalPostOffice size={16} />
                      Resume
                    </Link>
                    <Link
                      href="/admin/adhocApplications"
                      className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname.includes("calendar") &&
                        "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <SiLibreoffice size={16} />
                      Adhoc Job Applications
                    </Link>

                    <Link
                      href="/admin/careers"
                      className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname.includes("calendar") &&
                        "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <BsPostcard size={16} />
                      Job Posting
                    </Link>
                    <Link
                      href="/admin/funAtWork"
                      className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname.includes("calendar") &&
                        "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <AiOutlineFundProjectionScreen size={16} />
                      Fun At Work
                    </Link>
                    <Link
                      href="/admin/perks"
                      className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname.includes("calendar") &&
                        "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <TbGiftCard size={16} />
                      Perks & Benefits
                    </Link>
                  </div>
                )}
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}

                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}


{users?.role === "qr_code_access" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3>

              <ul className="mb-6 flex flex-col gap-1.5">
                <li>
                <Link
                    href="/admin/qrCodes"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <BsQrCodeScan size={16} />
                    Qr Codes
                  </Link>
                </li>
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}
                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}





{users?.role === "loan_application_access" && (
        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          <nav className="mt-32 py-4 px-4 lg:mt-9 lg:px-6">
            <div>
              <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                MENU
              </h3>

              <ul className="mb-6 flex flex-col gap-1.5">
                <li>
                <Link
                    href="/admin/LoanApplication"
                    className={`group relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("calendar") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <GiPiggyBank size={16} />
                    Loan Applications
                  </Link>
                </li>
              </ul>
              <button
                onClick={() => {
                  localStorage.clear();
                  setLoginState({
                    isLogin: false,
                    token: "",
                  });
                  router.push("/admin")
                }}
                className="flex items-center gap-3.5 py-4 ml-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
              >
                <svg
                  className="fill-current"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.5375 0.618744H11.6531C10.7594 0.618744 10.0031 1.37499 10.0031 2.26874V4.64062C10.0031 5.05312 10.3469 5.39687 10.7594 5.39687C11.1719 5.39687 11.55 5.05312 11.55 4.64062V2.23437C11.55 2.16562 11.5844 2.13124 11.6531 2.13124H15.5375C16.3625 2.13124 17.0156 2.78437 17.0156 3.60937V18.3562C17.0156 19.1812 16.3625 19.8344 15.5375 19.8344H11.6531C11.5844 19.8344 11.55 19.8 11.55 19.7312V17.3594C11.55 16.9469 11.2062 16.6031 10.7594 16.6031C10.3125 16.6031 10.0031 16.9469 10.0031 17.3594V19.7312C10.0031 20.625 10.7594 21.3812 11.6531 21.3812H15.5375C17.2219 21.3812 18.5625 20.0062 18.5625 18.3562V3.64374C18.5625 1.95937 17.1875 0.618744 15.5375 0.618744Z"
                    fill=""
                  />
                  <path
                    d="M6.05001 11.7563H12.2031C12.6156 11.7563 12.9594 11.4125 12.9594 11C12.9594 10.5875 12.6156 10.2438 12.2031 10.2438H6.08439L8.21564 8.07813C8.52501 7.76875 8.52501 7.2875 8.21564 6.97812C7.90626 6.66875 7.42501 6.66875 7.11564 6.97812L3.67814 10.4844C3.36876 10.7938 3.36876 11.275 3.67814 11.5844L7.11564 15.0906C7.25314 15.2281 7.45939 15.3312 7.66564 15.3312C7.87189 15.3312 8.04376 15.2625 8.21564 15.125C8.52501 14.8156 8.52501 14.3344 8.21564 14.025L6.05001 11.7563Z"
                    fill=""
                  />
                </svg>
                Log Out
              </button>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      )}



    </aside>
  );
};

export default Sidebar;
