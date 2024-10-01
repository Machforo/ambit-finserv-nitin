"use client";
import React, { useState, useEffect } from "react";
import banner from "@/src/assets/images/faq.png";

import HeroSection from "@/src/components/heroSection";
import BackToTop from "@/src/components/BackToTop";
import FAQComponent from "@/src/components/FAQComponent";
import NewsLetter from "@/src/components/newsLetter";
import useGetQuery from "@/src/hooks/getQuery.hook";
import apiUrls from "@/src/apis/urls";
import Link from "next/link";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { toast } from "react-toastify";
import axios from "axios";
import { RxCross2 } from "react-icons/rx";

import Modal from "react-modal";
import { useRouter } from "next/navigation";

export default function FAQ() {
  const router = useRouter()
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

  const FAQ = [
    {
      title:
        "What are the concepts of Overdue date, SMA and NPA classification?",
      description: (
        <Link
          className="text-red-500"
          href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/FAQs+related+to+your+loan+account.pdf"
        >
          FAQ&#39;s related to your loan account
        </Link>
      ),
    },
    {
      title: "How can I reach out to Ambit Finvest?",
      description: (
        <ul>
          <li>Call us on: +91 22 68410001</li>
          <li>Loan Enquiry: 9015790157</li>
          <li>Email us at: info.retail@ambit.co</li>
          <li> Our Branch network: <a aria-label="contact-us" target="_blank" className="text-red-500" href="https://finvest.ambit.co/contact-us">https://finvest.ambit.co/contact-us</a></li>
        </ul>
      ),
    },
    {
      title:
        "What documentation would you need to process my loan application?",
      description: (
        <ul className="list-disc">
          <li>KYC Documents</li>
          <li>Statement of Bank Accounts</li>
          <li>Proof of Business Vintage</li>
          <li>Additional relevant documents required for credit assessment</li>
        </ul>
      ),
    },
    {
      title: "Do you charge a processing fee? If yes, how much?",
      description: (
        <p>
          We charge processing fees of a minimum of up to 2% of loan amount +
          applicable taxes for processing an application.
        </p>
      ),
    },

    {
      title: "What is the eligibility criteria for a business loan",
      description: (
        <ul className="list-disc">
          <li>Applicants must be between 25 to 55 years old.</li>
          <li>
            Applicant must be a self-employed professional / non-professional,
            like proprietors, retailers, traders and others.
          </li>
          <li>
            The applicant must have spent a minimum of three years in the same
            line of business.
          </li>
          <li>
            Loan eligibility is derived basis the customer business model, cash
            flow and internal policy of AFPL.
          </li>
        </ul>
      ),
    },
    {
      title: "What are the purposes for which Ambit provides loans to SMEs",
      description: (
        <>
          <ul className="list-disc pl-5">
            <li>Expansion of Business.</li>
            <li>Requirement of Working capital.</li>
            <li>Purchase of Capital equipment (CAPEX).</li>
            <li>Replacement of Assets.</li>
          </ul>
          <>
            Note: End use of loans for personal purposes and/or speculation is
            not allowed
          </>
        </>
      ),
    },
    {
      title: "What is the maximum loan amount I can apply for?",
      description: (
        <>
          <ul className="list-disc">
            <li>
              For Udyam Loans (Unsecured Business Loan): You can avail loan
              amount up to Rs.25 Lakhs*
            </li>
            <li>
              For Vyapar Loans (Secured Business Loan): You can avail loan
              amount up to Rs.3 Crore*
            </li>
          </ul>
          <>* Terms and Conditions apply</>
        </>
      ),
    },
    {
      title: "What is the maximum loan tenure available?",
      description: (
        <ul className="list-disc">
          <li>For Udyam Loans (Unsecured Business Loan) : Upto 36 months</li>
          <li> For Vyapar Loans (Secured Business Loan): Upto 180 months</li>
        </ul>
      ),
    },
    {
      title: "Are there any charges applicable if I pre-pay the loan?",
      description: (
        <p>
          Yes, the pre-payment charges are applicable. The charges are mentioned
          under the Schedule of Charges accompanying your loan document and are
          updated periodically.
        </p>
      ),
    },
    {
      title: "What is Emergency Credit Line Guarantee Scheme (ECLGS)?",
      description: (
        <div>
          <div>
            {" "}
            Refer attachment for details,{" "}
            <Link
              href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/ECLGS_Document.pdf"
              className="text-red-500"
            >
              ECLGS Document
            </Link>
          </div>
          <div>
            For further details, Kindly refer:
            <Link className="text-red-500" href="https://www.eclgs.com/">
              https://www.eclgs.com/
            </Link>
          </div>
        </div>
      ),
    },
    {
      title: "What is the process for Udyam Registration?",
      description: (
        <div>
          <div>
            You can refer to the following documents for Udyam Registration:
          </div>
          <Link
            href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/MSME_FAQ.pdf"
            className="text-red-500"
          >
            MSME FAQ
          </Link>
          <br />
          <Link
            href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/MSME_Registration_and_process.pdf"
            className="text-red-500"
          >
            MSME Registration and process
          </Link>
          <br />
          <Link
            href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/process_msme_regisration_new_pan_Yes.pdf"
            className="text-red-500"
          >
            Udyam Registration Form
          </Link>
          <br />
          <div>
            For further details visit:{" "}
            <a 
              aria-label="udyogaadhaar"
              className="text-red-500"
              href="https://www.udyogaadhaar.gov.in/Government-India/Ministry-MSME-registration.htm"
              target="_blank"
            >
              https://www.udyogaadhaar.gov.in/Government-India/Ministry-MSME-registration.htm
            </a>
          </div>
        </div>
      ),
    },
    {
      title:
        "How do I Stop /Cancel the NACH mandate against the loan facility availed with Ambit Finvest Private Limited?",
      description: (
        <p onClick={() => router.push("/nach-mandate")}>
          Please{" "}
          <span
            style={{
              color: "#f30802",
              cursor: "pointer",
            }}
          >
            click
          </span>{" "}
          here to request to cancel/stop NACH Mandate.
        </p>
      ),
    },
    {
      title: "What are Ambit Finvest Private Limited’s Schedule of Charges",
      description: (
        <Link
          href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/Schedule+of+Charges-+29+July+2024+(1).pdf"
          className="text-red-500"
        >
          Schedule Of Charges
        </Link>
      ),
    },
  ];

  const [faqData, setFaqData] = useState([]);
  const { getQuery, loading } = useGetQuery();

  useEffect(() => {
    getQuery({
      url: apiUrls?.faq?.getFaq,
      onSuccess: (result) => {
        setFaqData(result?.data);
        console.log(result?.data, "clientFaq");
      },
    });
  }, []);

  const text =
    "Have a question? Check out our FAQ. If you still can't find the answer you're looking for, feel free to contact our supportteam.";

  const sliderImages = [
    {
      image: banner,
      alt: "Hand arranging wooden blocks with letters FAQ, representing frequently asked questions related to loans answered for customers on Ambit Finevest.",
      heading1: "Quick Answers for Your ",
      heading2: "Loan Queries",
      text1: "Fast",
      text2: "Reliable",
      text3: "Hassle-Free",
    },
  ];

  return (
    <div style={{ backgroundColor: "rgba(255,244,220)" }}>
      {/* */}
      <BackToTop />
      <HeroSection sliderImages={sliderImages} buttonVisible={false} />
      <div className="my-10">
        <div className="w-full max-w-3xl mx-auto px-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{text}</p>
            </div>
            <div className="space-y-4">
              {FAQ?.map((Faq, index) => (
                <FAQComponent
                  key={index}
                  idx={index}
                  question={Faq?.title}
                  answer={Faq.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <NewsLetter />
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
  const [otp, setOtp] = useState();
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [mobile, setMobile] = useState("");
  const [userDetail, setUserDetail] = useState(null);
  const handleRadioChange = (e) => {
    setNachMandate(e.target.value);
  };

  const handleInputChange = (e) => {
    setVerified(false);
    setError(false);
    setLoanAccountNumber(e.target.value);
  };
  const sendOtp = async () => {
    const generatedOtp = Math.floor(1000 + Math.random() * 9000);
    setOtp(generatedOtp);
    let url;
    if (nachMandate === "cancel") {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password for Cancelling NACH Mandate with Ambit Finvest is : ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    } else {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password for Stopping NACH Mandate with Ambit Finvest is :  ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    }

    try {
      const response = await axios.get(url);
      console.log("OTP sent successfully:", response);
    } catch (error) {
      console.log(error, "nachotp");
    } finally {
      setOtpSent(true);

      toast.success("OTP Sent Successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      });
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
  const submit = () => {
    if (enteredOtp == otp) {
      try {
        postQuery({
          url: apiUrls?.nachMandate.addNachMandate,
          postData: {
            type_of_request: nachMandate,
            loan_account_number: loanAccountNumber,
            registered_mobile: mobile,
          },
          onSuccess: () => {
            setOpenModal(false);
            toast.success("Requested submitted successfully", {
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
        });
      } catch (error) {
        console.log(error);
      }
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
            The LAN entered by you doesn’t exist in the database of valid
            mandate, request you to reenter the correct LAN no or you may reach
            out to your local branch manager or contact us at:
            info.retail@ambit.co
          </p>
        )}
        {verified && !error  && (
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
            <div className="ml-16">
              {otpSent && (
                <input
                  type="text"
                  placeholder="Enter OTP"
                  className="flex-1 p-3  border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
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
          onClick={otpSent ? submit : verifyAccount}
          className="bg-[#F00402] text-white w-[200px] py-2 rounded-md hover:bg-red-700 transition duration-200"
        >
          {otpSent ? "Submit" : "Proceed with verification"}
        </button>
      </div>
    </div>
  );
};
