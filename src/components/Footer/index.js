"use client";
import React, { useEffect, useState } from "react";
import logo from "../../assets/images/logoHF.png";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import FooterItem from "./FooterItem";
import Link from "next/link";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import apiUrls from "@/src/apis/urls";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [isOpenModal, setOpenModal] = useState(false);
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "80%",
      maxWidth: "700px",
      height: "auto",
      maxHeight: "90%",
      zIndex: 50,
      borderRadius: "16px",
      overflow: "auto",
    },
    overlay: {
      zIndex: 50,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
  };
  return (
    <div className="relative pt-16 md:pt-24 md:max-h-screen  md:max-w-screen bg-[#fdf2de] flex flex-col justify-center items-center">
      <div className="h-full md:h-[80%] w-full m-auto space-y-4 md:space-y-0 md:flex justify-center p-5 pt-10 pb-4">
        <div className="space-y-10 md:mr-28 md:mt-0 text-center md:text-left">
          <Link aria-label="ambit-logo" href="https://www.ambit.co.">
            <Image
              alt="ambit-logo"
              className="w-48"
              src={logo}
              style={{ width: "" }}
            />
          </Link>

          <div className="flex md:justify-start space-x-5 md:pl-8">
            <a
              aria-label="facebook"
              target="_blank"
              href="https://www.facebook.com/ambitfinvest"
            >
              <FaFacebook
                size={30}
                className="text-[#1877F2] hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              aria-label="instagram"
              target="_blank"
              href="https://www.instagram.com/ambitfinvestofficial?igshid=MzRlODBiNWFlZA%3D%3D"
            >
              <FaInstagramSquare
                size={30}
                className="text-[#E4405F] hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              aria-label="linkedin"
              target="_blank"
              href="https://www.linkedin.com/showcase/ambitfinvest/"
            >
              <FaLinkedin
                size={30}
                className="text-[#0A66C2] hover:scale-110 transition-all duration-150 cursor-pointer"
              />
            </a>
            <a
              aria-label="youtube"
              target="_blank"
              href="https://www.youtube.com/@AmbitFinvest"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="w-[30px] h-[30px] text-[#FF0000] hover:scale-110 transition-all duration-150 cursor-pointer"
                viewBox="0 0 16 16"
              >
                <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.2.408L6.4 5.209z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row">
          <div className="flex space-x-10 sm:space-x-0">
            <div className="space-y-2 md:px-4 text-center md:text-left">
              <div className="text-2xl text-left">Quick Links</div>
              <div>
                <ul className="text-md ml-0 md:ml-5 space-y-2.5 md:list-disc">
                  <FooterItem
                    title={"About Us"}
                    link="/about-us"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"Investors"}
                    link="/regulatory-information"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"Leadership Team"}
                    link="/team"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"News"}
                    link="/news"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"Blogs"}
                    link="/blog"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"Careers"}
                    link="/career"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  {/* <FooterItem title={"Awards"} link="/awards" /> */}
                  <FooterItem
                    title={"E-auction"}
                    link="/e-auction"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />
                  <FooterItem
                    title={"Pay EMI"}
                    link="/payment-via-emi"
                    className="hover:text-[#F30402]"
                    disableUnderline
                  />

                  <li className=" w-52  ">
                    <div className="w-fit relative cursor-pointer">
                      <div
                        onClick={() => router.push("/nach-mandate")}
                        className="hover:text-[#F30402] transition-colors"
                      >
                        Nach Mandate
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="space-y-2 md:px-4 text-center md:text-left">
                <div className="text-2xl text-left">Our Products</div>
                <div>
                  <ul className="text-md ml-5 space-y-2 list-disc md:list-disc">
                    <FooterItem
                      title={"Secured Business Loan"}
                      link="/secured-business-loan"
                      className="hover:text-[#F30402]"
                      disableUnderline
                    />
                    <FooterItem
                      title={"Unsecured Business Loan"}
                      link="/unsecured-business-loan"
                      className="hover:text-[#F30402]"
                      disableUnderline
                    />
                    <FooterItem
                      title={"Used Vehicle Loan"}
                      link="/used-commercial-vehicle-loan"
                      className="hover:text-[#F30402]"
                      disableUnderline
                    />
                  </ul>
                </div>
              </div>
              <div className="block md:hidden space-y-2 md:px-4 text-center md:text-left mt-10">
                <div className="text-2xl text-left">Contact Us</div>
                <div className="">
                  <ul className="space-y-2 text-md">
                    <li className="flex items-center space-x-2">
                      <FaPhone fill="black" />
                      <a
                        href="tel:+919115998000"
                        className="hover:text-[#F30402] duration-600 cursor-pointer"
                      >
                        +91 9115998000
                      </a>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CiMail fill="black" />
                      <a
                        href="mailto:customercare@ambit.co"
                        className="hover:text-[#F30402] duration-600 cursor-pointer"
                      >
                        customercare@ambit.co
                      </a>
                    </li>
                    <li className="flex items-center space-x-2">
                      <IoLocationOutline fill="black" />
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Kanakia+Wall+Street+5th+floor+A+506-510+Andheri-Kurla+Road+Andheri+East+Mumbai+400093"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F30402] text-left duration-600 cursor-pointer"
                      >
                        Kanakia Wall Street - 5th floor, A <br />
                        506-510, Andheri-Kurla Road, Andheri <br />
                        East, Mumbai-400093
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block space-y-2 md:px-4 text-center md:text-left">
            <div className="text-2xl text-left">Contact Us</div>
            <div className="">
              <ul className="space-y-2 text-md">
                <li className="flex items-center space-x-2">
                  <FaPhone fill="black" />
                  <a
                    href="tel:+919115998000"
                    className="hover:text-[#F30402] duration-600 cursor-pointer"
                  >
                    +91 9115998000
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <CiMail fill="black" />
                  <a
                    href="mailto:customercare@ambit.co"
                    className="hover:text-[#F30402] duration-600 cursor-pointer"
                  >
                    customercare@ambit.co
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <IoLocationOutline fill="black" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kanakia+Wall+Street+5th+floor+A+506-510+Andheri-Kurla+Road+Andheri+East+Mumbai+400093"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F30402] text-left duration-600 cursor-pointer"
                  >
                    Kanakia Wall Street - 5th floor, A <br />
                    506-510, Andheri-Kurla Road, Andheri <br />
                    East, Mumbai-400093
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-b border-b-black">
        <div className="font-semibold ml-5 md:ml-44">
          In partnership with Daiwa, over 120 years of excellence.
        </div>
        <div className="text-gray-500 text-[12px] ml-5 md:ml-44">
          Corporate Identification Number (CIN): U65999MH2006PTC163257
        </div>
      </div>
      <div
        className="bg-[#fdf2de] text-black py-6 pl-5 md:text-center"
        style={{ width: "100vw" }}
      >
        <p className="relative">
          <b>&copy; Copyright 2025 by AmbitFinvest</b>
          <Link
            className="font-semibold absolute right-28 md:right-32"
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <div className="flex flex-col p-4 bg-white rounded-lg shadow-lg">
          <div className="relative flex justify-between items-center bg-[#722e3e] text-white p-4 rounded-t-lg">
            <h2 className="text-lg font-bold">
              Nach Mandate - Please fill in your Details
            </h2>
            <button
              className=" w-[30px] h-[30px] flex items-center justify-center"
              style={{ color: "white" }}
              onClick={() => setOpenModal(false)}
            >
              <RxCross2 size={24} />
            </button>
          </div>
          <NachComponent setOpenModal={setOpenModal} />
        </div>
      </Modal>
    </div>
  );
}

const NachComponent = ({ setOpenModal }) => {
  const [error, setError] = useState(false);
  const [nachMandate, setNachMandate] = useState("cancel");
  const [loanAccountNumber, setLoanAccountNumber] = useState("");
  const [verified, setVerified] = useState(false);
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [otpToken, setOtpToken] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [mobile, setMobile] = useState("");
  const [userDetail, setUserDetail] = useState(null);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleRadioChange = (e) => {
    setNachMandate(e.target.value);
  };

  const handleInputChange = (e) => {
    setVerified(false);
    setError(false);
    setLoanAccountNumber(e.target.value);
  };

  // Backend handles ALL OTP logic - request, generation, SMS dispatch, rate limiting
  const sendOtp = async () => {
    try {
      setOtpLoading(true);
      setOtpSent(false);

      // Call backend OTP request - backend will handle:
      // 1. OTP generation (6-digit)
      // 2. Encryption with token
      // 3. Rate limiting (3 requests per hour)
      // 4. SMS gateway dispatch
      const { requestOtp } = await import("../../services/otpService");
      const result = await requestOtp(mobile, "nach-mandate");

      setOtpToken(result.token);
      setOtpSent(true);

      toast.success("OTP Sent Successfully! Check your SMS.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      });
    } catch (error) {
      console.error("OTP Request Error:", error);
      toast.error(error.message || "Failed to send OTP. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      });
    } finally {
      setOtpLoading(false);
    }
  };
  const verifyHandler = () => {
    postQuery({
      url: apiUrls?.loandetails.validate,
      postData: { loan_account_number: loanAccountNumber },
      onSuccess: () => {
        setVerified(true);
      },
      onFail: () => {
        setError(true);
      },
    });
  };
  const ViewDetails = async () => {
    postQuery({
      url: apiUrls?.loandetails.validate,
      postData: {
        loan_account_number: loanAccountNumber,
        registered_mobile: mobile,
      },
      onSuccess: (data) => {
        console.log(data, "dataNach");
        setUserDetail(data?.data);
      },
      onFail: () => {},
    });
  };

  // Backend handles OTP verification with rate limiting and attempt tracking
  const submit = async () => {
    try {
      setOtpLoading(true);

      if (!otpToken) {
        toast.error("Please request OTP first", {
          position: "top-right",
          autoClose: 3000,
          style: { marginTop: "60px" },
        });
        return;
      }

      if (!enteredOtp || enteredOtp.length !== 6) {
        toast.error("Please enter a valid 6-digit OTP", {
          position: "top-right",
          autoClose: 3000,
          style: { marginTop: "60px" },
        });
        return;
      }

      // Call backend OTP verification - backend will handle:
      // 1. OTP hash verification
      // 2. Wrong attempt counting
      // 3. 10-minute block after 5 wrong attempts
      // 4. Expiration checking (5 minutes)
      const { verifyOtp } = await import("../../services/otpService");
      const result = await verifyOtp(
        otpToken,
        enteredOtp,
        mobile,
        "nach-mandate"
      );

      if (result.verified || result.success) {
        // OTP verified successfully - now submit the NACH mandate request to backend
        postQuery({
          url: apiUrls?.nachMandate.addNachMandate,
          postData: {
            type_of_request: nachMandate,
            loan_account_number: loanAccountNumber,
            registered_mobile: mobile,
            verification_token: result.verificationToken, // Send verification token from backend
          },
          onSuccess: () => {
            setOpenModal(false);
            setOtpSent(false);
            setEnteredOtp("");
            setOtpToken(null);
            toast.success("Request submitted successfully", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              style: { marginTop: "60px" },
            });
          },
          onFail: (error) => {
            toast.error("Failed to submit request. Please try again.", {
              position: "top-right",
              autoClose: 3000,
              style: { marginTop: "60px" },
            });
          },
        });
      }
    } catch (error) {
      console.error("OTP Verification Error:", error);
      const errorMessage = error.message || "OTP verification failed";

      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      });
    } finally {
      setOtpLoading(false);
    }
  };
  const verifyAccount = async () => {
    await sendOtp();
  };

  return (
    <div className="flex flex-col">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="nach_mandate"
              value="cancel"
              onChange={handleRadioChange}
              checked={nachMandate === "cancel"}
            />
            <span>Cancel NACH Mandate</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="nach_mandate"
              value="stop"
              onChange={handleRadioChange}
              checked={nachMandate === "stop"}
            />
            <span>Stop NACH Mandate</span>
          </label>
        </div>
        <div className="flex items-center mx-auto space-x-4 w-full max-w-md">
          <input
            type="text"
            placeholder="Your Loan Account Number (LAN)"
            className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
            value={loanAccountNumber}
            onChange={handleInputChange}
          />
          <button
            onClick={verifyHandler}
            className="bg-[#F00402] text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200"
          >
            Validate
          </button>
        </div>
        {error && (
          <p className="text-red-500 text-sm">
            The LAN entered by you doesn&#39;t exist in the database of valid
            mandate, request you to reenter the correct LAN no or you may reach
            out to your local branch manager or contact us at:
            customercare@ambit.co
          </p>
        )}
        {verified && !error && (
          <>
            <div className="flex items-center mx-auto space-x-4 w-full max-w-md">
              <input
                type="text"
                placeholder="Mobile Number"
                className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
              <button
                onClick={ViewDetails}
                className="bg-[#F00402] text-white w-[180px] py-2 rounded-md hover:bg-red-700 transition duration-200"
              >
                Display Details
              </button>
            </div>
            <div className="ml-20">
              {otpSent && (
                <input
                  type="text"
                  placeholder="Enter OTP"
                  className="flex-1 p-3 ml-4  border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                />
              )}
            </div>
          </>
        )}
        {userDetail && (
          <div>
            <p>Name : {userDetail?.customer_name}</p>
            <p>Installment Amount : {userDetail?.installment_amount}</p>
            <p>Sanction Amount : {userDetail?.sanction_amount}</p>
            <p>UMRN : {userDetail?.umrn}</p>
          </div>
        )}
      </div>
      <div className="p-4 mt-4 flex justify-center">
        <button
          disabled={!verified}
          onClick={otpSent ? submit : verifyAccount}
          className="bg-[#F00402] disabled:cursor-not-allowed disabled:bg-gray-500 text-white w-[200px] py-2 rounded-md hover:bg-red-700 transition duration-200"
        >
          {otpSent ? "Submit" : "Proceed with verification"}
        </button>
      </div>
    </div>
  );
};
