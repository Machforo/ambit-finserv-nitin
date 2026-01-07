"use client";
import { Bars3BottomRightIcon, XMarkIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import Modal from "react-modal";
import udayam from "../../assets/images/OfferIcons/Offers/udyamu.png";
import parivahan from "../../assets/images/OfferIcons/Offers/privhn-loan1.png";
import Logo from "../../assets/images/logoHF.png";
import Logo2 from "../../assets/images/main-ambit.png";
import Button from "../button";
import "./Navbar.css";
import { IoCallOutline } from "react-icons/io5";

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isOpenModal, setOpenModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const headerRef = useRef();

  useEffect(() => {
    const checkShowHeader = () => {
      const elements = document.getElementsByClassName("showHeader");
      if (elements.length > 0) {
        headerRef.current.style.display = "none";
      } else {
        headerRef.current.style.display = "flex";
      }
    };

    checkShowHeader(); // Initial check

    // Optional: Watch DOM changes if dynamic
    const observer = new MutationObserver(checkShowHeader);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  const router = useRouter();
  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  useEffect(() => {
    const handleClickOutsideMobile = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutsideMobile);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideMobile);
    };
  }, []);

  const onClickSubmit = () => {
    router.push("/apply");
  };
  const onClickSubmitEMI = () => {
    router.push("/payment-via-emi");
  };

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "500px",
      height: "300px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

  let Links = [
    { name: "About Us", link: "/about-us" },
    { name: "Investors", link: "/regulatory-information" },
    { name: "News and Media", link: "/news" },
    { name: "Free Cibil Score", link: "/cibil-score" },
    { name: "Blogs", link: "/blog" },
    { name: "Contact Us", link: "/contact-us" },
    { name: "Pay EMI", link: "/payment-via-emi" },
  ];
  const [selectedOption, setSelectedOption] = useState(null);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setShowDropdown(false);
  };
  const MoreOptions = [
    { name: "Partnerships", link: "/partnership" },
    // { name: "Connector Onboarding", link: "/connector_onboarding" },
    // { name: "Top-Up Loan", link: "/topup-loan" },
    { name: "Awards", link: "/awards" },
    { name: "FAQs", link: "/FAQ" },
    { name: "Career", link: "/career" },
    { name: "1 Min Eligibility Test", link: "/eligibility-calculator-form" },
    // { name: "Pay EMI using QR", link: "/payment-via-emi" },
  ];

  let [open, setOpen] = useState(false);

  return (
    <>
      <nav name="nav" className="w-full fixed z-[100]  ">
        <div className="flex items-center justify-between pt-2 pl-2  bg-white ">
          {/* Logo 2 for desktop only */}
          <a
            href={"/"}
            style={{ height: "", width: "" }}
            className=" cursor-pointer  "
          >
            <Image
              className="object-cover h-[70px] md:w-[260px] w-[200px]"
              src={Logo2}
              alt="logo"
            // style={{ height: "70px", width: "260px" }}
            />
          </a>

          <div className="flex mr-2 gap-3 items-center">
            {/* Free Cibil Score button for mobile */}
            <div className="md:hidden">
              <Button
                title="Free Cibil Score"
                onClick={() => router.push("/cibil-score")}
                classNames="px-4 py-2 text-sm sm:text-base font-semibold"
              />
            </div>

            {/* Menu icon for mobile */}
            <div
              onClick={() => setOpen(!open)}
              className="block md:hidden w-7 h-7 mr-4 ml-4"
            >
              {open ? <XMarkIcon /> : <Bars3BottomRightIcon />}
            </div>
          </div>
          {/* Link items for both desktop and mobile */}
          <ul
            ref={mobileMenuRef}
            style={{ marginLeft: "auto" }}
            className={`md:flex md:items-center justify-end absolute md:static bg-white md:z-auto left-0 w-full md:w-auto transition-all duration-500 ease-in z-[100] gap-2 lg:gap-5 xl:gap-7 px-10 md:px-0 ${open ? "top-28" : "top-[-490px]"
              }`}
          >
            {/* {open && (
              <XMarkIcon
                fill="black"
                className="h-7 w-7 absolute right-10 top-4"
                onClick={() => setOpen(false)}
              />
            )} */}
            {Links.map((link, index) => (
              <li
                key={index}
                className="md:my-0 my-7 font-semibold justify-end md:text-[1rem] lg:text-[1.1rem] whitespace-nowrap"
              >
                <Link
                  href={link.link}
                  style={{ fontSize: "90%", marginTop: "30px" }}
                  className="text-gray-800 hover:text-blue-400  duration-300"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {/* More dropdown - Desktop only */}
            <li ref={dropdownRef} className="md:my-0 my-7 relative hidden md:block">
              <div
                onClick={toggleDropdown}
                onBlur={() => setShowDropdown(false)}
                className={`text-gray-800 font-semibold  cursor-pointer hover:text-blue-400  duration-300 md:text-[1rem] lg:text-[1.1rem] whitespace-nowrap flex items-center space-x-2 
                `}
              >
                More{" "}
                <RiArrowDropDownLine
                  className={`h-8 w-8 transform transition-transform ${showDropdown ? "rotate-180" : ""
                    }`}
                />
              </div>
              {showDropdown && (
                <ul className="absolute z-10 md:w-[180px] mt-1 left-0 top-full bg-white border border-gray-300 py-2 px-2 rounded-md shadow-lg">
                  {MoreOptions.map((option) => (
                    <li
                      key={option.name}
                      onClick={() => handleOptionClick(option)}
                      className="cursor-pointer py-1 hover:text-blue-400"
                    >
                      <Link href={option.link} onClick={() => setOpen(false)}>
                        {option.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* More options - Mobile only (visible directly) */}
            {MoreOptions.map((option, index) => (
              <li
                key={`mobile-${index}`}
                className="md:hidden my-7 font-semibold justify-end text-[1rem] whitespace-nowrap"
              >
                <Link
                  href={option.link}
                  style={{ fontSize: "90%", marginTop: "30px" }}
                  className="text-gray-800 hover:text-blue-400  duration-300"
                  onClick={() => setOpen(false)}
                >
                  {option.name}
                </Link>
              </li>
            ))}
          </ul>
          {/* Logo 1 for both desktop and mobile */}
          <Link
            href="https://www.ambit.co."
            className="cursor-pointer hidden  md:block mr-8 ml-8"
          >
            <Image
              alt="image"
              src={Logo}
              className="h-[45px] w-[110px] object-cover "
            />
          </Link>
        </div>
      </nav>

      <div
        style={{ width: "100vw" }}
        className="bg-gray-600 px-2 md:px-10 py-2 md:py-1 fixed top-[75px] z-40   w-full flex items-center justify-center md:justify-end  text-white"
        ref={headerRef}
      >
        <div className="flex justify-center h-full items-center lg:mr-8 xl:mr-8">
          <div className="md:gap-x-6 md:ml-5 md:px-5 md:py-5 lg:py-2 flex flex-wrap md:flex-nowrap justify-center md:justify-start h-full items-center text-[10px] sm:text-sm md:text-lg sm:font-semibold space-x-2 sm:space-x-3 md:space-x-4 ">
            <div className="md:ml-2  md:mb-0 hover:scale-110  ">
              <Link href="/secured-business-loan">Secured Business Loan</Link>
            </div>
            <div className="sm:mr-2  md:mb-0 hover:scale-110 ">
              <Link href="/unsecured-business-loan">
                Unsecured Business Loan
              </Link>
            </div>
            <div className=" md:mb-0 hover:scale-110 ">
              <Link href="/used-commercial-vehicle-loan">
                Used Vehicle Loan{" "}
              </Link>
            </div>
            <div className="md:hidden md:mb-0 hover:scale-110">
              <Button
                title="Apply Now"
                onClick={() => router.push("/apply")}
                classNames="px-2 mt-0.5 text-sm"
              />
            </div>
          </div>
        </div>

        {/* <!-- Second Line --> */}
        <div
          style={{ display: "flex", justifyContent: "space-evenly" }}
          className="hidden md:flex items-center text-sm md:text-lg space-x-2 md:space-x-4 md:text-center md:ml-2"
        >
          {/* <Button
            title="Free Cibil Score"
            onClick={() => router.push("/cibil-score")}
            classNames="px-2 mt-0.5 text-sm hover:scale-110"
          /> */}
          <a
            className="hidden md:inline-flex"
            //className="hidden md:inline-flex text-[#1877F2] hover:scale-110 transition-all duration-150"
            target="_blank"
            href="https://www.facebook.com/ambitfinvest"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="bi bi-facebook h-6 w-6"
              viewBox="0 0 16 16"
            >
              <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
            </svg>
          </a>
          <a
            className="hidden md:inline-flex"
            //className="hidden md:inline-flex text-[#E4405F] hover:scale-110 transition-all duration-150"
            target="_blank"
            href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="bi bi-instagram h-6 w-6"
              viewBox="0 0 16 16"
            >
              <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
            </svg>
          </a>

          <a
            className="hidden md:inline-flex"
            //className="hidden md:inline-flex text-[#0A66C2] hover:scale-110 transition-all duration-150"
            target="_blank"
            href="https://www.linkedin.com/showcase/ambitfinvest/"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="bi bi-linkedin h-6 w-6"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401m-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4" />
            </svg>
          </a>

          <a
            className="hidden md:inline-flex"
            //className="hidden md:inline-flex text-[#FF0000] hover:scale-110 transition-all duration-150"
            target="_blank"
            href="https://www.youtube.com/@AmbitFinvest"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="bi bi-youtube h-6 w-6"
              viewBox="0 0 16 16"
            >
              <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z" />
            </svg>
          </a>

          {/* <Button
            onClick={onClickSubmitEMI}
            classNames="px-2 mt-0.5 text-sm hover:scale-110"
            title="Pay EMI"
          /> */}

          {/* <Button
            onClick={onClickSubmit}
            classNames="px-2 mt-0.5 text-sm hover:scale-110"
          /> */}
          <div className="hidden md:block">
            <Button
              title="Apply Now"
              onClick={() => router.push("/apply")}
              classNames="px-2 mt-0.5 text-sm hover:scale-110"
            />
          </div>
        </div>

        {/* </div> */}
      </div>

      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className="absolute top-1 z-50 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className="flex justify-center items-center space-x-16 w-full h-full">
          <Link
            onClick={() => setOpenModal(false)}
            href="/parivahan-loan/used-commercial-vehicle"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img
              src={udayam.src}
              style={{ filter: "invert(100%)" }}
              className="h-16 w-16 "
            />
            <div className="text-center">Used Commercial Vehicle Loan</div>
          </Link>
          <Link
            onClick={() => setOpenModal(false)}
            href="/parivahan-loan/used-car-loan"
            className="h-36 w-40 hover:scale-110 duration-300 hover:rounded-none cursor-pointer flex flex-col justify-center items-center bg-gradient-to-r to-[#f68c28] from-[#722e3e] !text-white rounded-md"
          >
            <img
              src={parivahan.src}
              style={{ filter: "invert(100%)" }}
              className="h-16 w-16 "
            />
            <div className="text-center">Used Car Loan</div>
          </Link>
        </div>
      </Modal>
    </>
  );
};

export default Navbar;
