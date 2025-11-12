"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import banner1 from "../../../assets/images/topup.png";
import bannerMobile from "../../../assets/images/topup-mobile.jpg";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import { toast } from "react-toastify";
import PDFPicker from "@/src/components/documentPicker";
import FullScreenLoader from "@/src/components/fullScreenLoader";
import HeroSection from "@/src/components/heroSection";
import HeroSectionMobile from "@/src/components/heroSectionMobile";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";

const schema = yup.object().shape({
  fullName: yup
    .string()
    .matches(/^[A-Za-z\s]+$/, "Full Name must contain only alphabets")
    .required("Full Name is required"),
  mobile: yup
    .string()
    .matches(/^\d{10}$/, "Mobile Number must be 10 digits")
    .required("Mobile Number is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  location: yup.string().required("Location is required"),
  state: yup.string().required("State is required"),
  pincode: yup
    .string()
    .matches(/^\d{6}$/, "Pincode must be 6 digits")
    .required("Pincode is required"),
  otp: yup
    .string()
    .matches(/^\d{6}$/, "OTP must be 6 digits")
    .required("OTP is required"),
  loan_account_number: yup
    .string()
    .matches(
      /^[A-Za-z0-9\s]+$/,
      "Loan account number must contain only alphabets and numbers"
    )
    .required("Loan account number is required"),
});

export default function TopupLoan() {
  const router = useRouter();
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpToken, setOtpToken] = useState(null);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [otpVerified, setOtpVerified] = useState(false);
  const [uploadedDocument, setUploadedDocument] = useState("");
  const [isOpenModal, setOpenModal] = useState(false);
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "800px",
      height: "400px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    getValues,
    setError,
    clearErrors,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { postQuery, loading } = usePostQuery();

  const requestOtp = useCallback(async () => {
    const mobile = getValues("mobile")?.trim();
    if (!mobile || !/^\d{10}$/.test(mobile)) {
      setError("mobile", {
        type: "manual",
        message: "Mobile Number must be 10 digits",
      });
      toast.error("Enter a valid 10 digit mobile number before requesting OTP");
      return;
    }
    if (otpCountdown > 0 || isSendingOtp) {
      return;
    }
    setIsSendingOtp(true);
    try {
      const response = await fetch("/api/otp/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          context: "topup_loan",
        }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "Failed to send OTP");
      }
      const payload = await response.json();
      setOtpToken(payload.token);
      setOtpCountdown(payload.cooldown ?? 60);
      setOtpVerified(false);
      setValue("otp", "");
      clearErrors("otp");
      toast.success("OTP sent successfully");
    } catch (error) {
      console.error("Error requesting OTP:", error);
      toast.error(error.message ?? "Failed to send OTP. Please try again.");
    } finally {
      setIsSendingOtp(false);
    }
  }, [
    clearErrors,
    getValues,
    isSendingOtp,
    otpCountdown,
    setError,
    setValue,
  ]);

  const verifyOtp = useCallback(async ({ quiet = false } = {}) => {
    const mobile = getValues("mobile")?.trim();
    const otp = getValues("otp")?.trim();

    if (!otpToken) {
      if (!quiet) {
        toast.error("Please request an OTP before verifying.");
      }
      return false;
    }

    if (!otp || !/^\d{6}$/.test(otp)) {
      setError("otp", {
        type: "manual",
        message: "OTP must be 6 digits",
      });
      if (!quiet) {
        toast.error("Enter the 6 digit OTP received on your mobile.");
      }
      return false;
    }

    setIsVerifyingOtp(true);
    try {
      const response = await fetch("/api/otp/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: otpToken,
          otp,
          mobile,
          context: "topup_loan",
        }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "OTP verification failed");
      }
      setOtpVerified(true);
      lastOtpAttemptRef.current = otp;
      if (!quiet) {
        toast.success("OTP verified successfully");
      }
      setVerifiedMobile(mobile);
      return true;
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setOtpVerified(false);
      setVerifiedMobile("");
      if (!quiet) {
        toast.error(error.message ?? "Failed to verify OTP");
      }
      return false;
    } finally {
      setIsVerifyingOtp(false);
    }
  }, [getValues, otpToken, setError]);

  const mobileValue = watch("mobile");
  const otpValue = watch("otp");
  const lastOtpAttemptRef = useRef(null);

  useEffect(() => {
    if (otpCountdown <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      setOtpCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearTimeout(timer);
  }, [otpCountdown]);

  useEffect(() => {
    setOtpVerified(false);
    setOtpToken(null);
    setOtpCountdown(0);
    setVerifiedMobile("");
  }, [mobileValue]);

  useEffect(() => {
    if (mobileValue && mobileValue.trim().length === 10) {
      requestOtp();
    }
  }, [mobileValue, requestOtp]);

  useEffect(() => {
    const trimmedOtp = otpValue?.trim();
    if (!trimmedOtp || trimmedOtp.length !== 6) {
      lastOtpAttemptRef.current = null;
      return;
    }
    if (otpVerified || isVerifyingOtp) {
      return;
    }
    if (lastOtpAttemptRef.current === trimmedOtp) {
      return;
    }
    lastOtpAttemptRef.current = trimmedOtp;
    verifyOtp();
  }, [otpValue, otpVerified, isVerifyingOtp, verifyOtp]);

  const onSubmit = async (data) => {
    const otpIsValid = otpVerified ? true : await verifyOtp({ quiet: true });
    const currentMobile = data.mobile?.trim();
    if (!otpIsValid || !currentMobile || currentMobile !== verifiedMobile) {
      toast.error("Please verify the OTP for this mobile number before submitting.");
      return;
    }
    try {
      if (!uploadedDocument) {
        await postQuery({
          url: apiUrls?.topupLoan?.addTopupLoan,
          postData: {
            full_name: data?.fullName,
            mobile: data?.mobile,
            email: data?.email,
            location: data?.location,
            state: data?.state,
            pincode: data?.pincode,
            loan_account_number: data.loan_account_number,
          },
          onSuccess: () => {
            toast.success("Your Details are submitted");
            reset();
            setOtpToken(null);
            setOtpVerified(false);
            setOtpCountdown(0);
            router.push("/thank-you");
          },
          onFail: (error) => {
            console.error("Submission failed:", error);
            toast.error(error.data.message);
          },
        });
      } else {
        await postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: {
            base64String: uploadedDocument,
          },
          onSuccess: async (result) => {
            await postQuery({
              url: apiUrls?.topupLoan?.addTopupLoan,
              postData: {
                full_name: data.fullName,
                mobile: data.mobile,
                email: data.email,
                location: data.location,
                state: data.state,
                pincode: data.pincode,
                twelve_month_bank_statement: result?.data,
                loan_account_number: data.loan_account_number,
              },
              onSuccess: () => {
                toast.success("Your Details are submitted");
                reset();
                setOtpToken(null);
                setOtpVerified(false);
                setOtpCountdown(0);
                router.push("/thank-you");
              },
              onFail: (error) => {
                console.error("Submission failed:", error);
                // alert("Failed to submit!");
                toast.error(error.data.message);
              },
            });
          },
          onFail: (error) => {
            console.error("Error uploading document:", error);
          },
        });
      }
    } catch (error) {
      console.error("Error in postQuery:", error);
    }
  };

  const handleUploadDocument = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadedDocument(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const indianStates = [
    { value: "Andhra Pradesh", label: "Andhra Pradesh" },
    { value: "Arunachal Pradesh", label: "Arunachal Pradesh" },
    { value: "Assam", label: "Assam" },
    { value: "Bihar", label: "Bihar" },
    { value: "Chhattisgarh", label: "Chhattisgarh" },
    { value: "Goa", label: "Goa" },
    { value: "Gujarat", label: "Gujarat" },
    { value: "Haryana", label: "Haryana" },
    { value: "Himachal Pradesh", label: "Himachal Pradesh" },
    { value: "Jharkhand", label: "Jharkhand" },
    { value: "Karnataka", label: "Karnataka" },
    { value: "Kerala", label: "Kerala" },
    { value: "Madhya Pradesh", label: "Madhya Pradesh" },
    { value: "Maharashtra", label: "Maharashtra" },
    { value: "Manipur", label: "Manipur" },
    { value: "Meghalaya", label: "Meghalaya" },
    { value: "Mizoram", label: "Mizoram" },
    { value: "Nagaland", label: "Nagaland" },
    { value: "Odisha", label: "Odisha" },
    { value: "Punjab", label: "Punjab" },
    { value: "Rajasthan", label: "Rajasthan" },
    { value: "Sikkim", label: "Sikkim" },
    { value: "Tamil Nadu", label: "Tamil Nadu" },
    { value: "Telangana", label: "Telangana" },
    { value: "Tripura", label: "Tripura" },
    { value: "Uttar Pradesh", label: "Uttar Pradesh" },
    { value: "Uttarakhand", label: "Uttarakhand" },
    { value: "West Bengal", label: "West Bengal" },
    {
      value: "Andaman and Nicobar Islands",
      label: "Andaman and Nicobar Islands",
    },
    { value: "Chandigarh", label: "Chandigarh" },
    {
      value: "Daman and Diu",
      label: "Daman and Diu",
    },
    { value: "Lakshadweep", label: "Lakshadweep" },
    { value: "Delhi", label: "Delhi" },
    { value: "Puducherry", label: "Puducherry" },
  ];

  const sliderImages = [
    {
      image: banner1,
      heading1: "TOP UP LOANS - GET",
      heading2: "MORE FUNDS FOR YOUR",
      heading3: "BUSINESS NEEDS",
    },
  ];

  const sliderImagesForMobile = [
    {
      image: bannerMobile,
      heading1: "TOP UP LOANS - GET MORE",
      heading2: "FUNDS FOR YOUR BUSINESS NEEDS",
      className: "mt-[220px]",
      showKeys: true,
    },
  ];

  return (
    <div>
      <FullScreenLoader loading={loading} />
      <div className="w-full">
        <div className="show-web-only">
          <HeroSection
            nbfc={false}
            visible={false}
            sliderImages={sliderImages}
            ShowApplyNow={true}
            onNewClick={() => {
              document
                .getElementById("connectorForm")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
        <div className="show-mobile-only">
          <HeroSectionMobile
            nbfc={false}
            sliderImages={sliderImagesForMobile}
            buttonVisible={false}
            ShowApplyNow={true}
            onNewClick={() => {
              document
                .getElementById("connectorForm")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      </div>

      <div id="connectorForm" className="min-h-screen">
        <h1 className="text-[30px] max-sm:leading-[3.4rem] font-[600] text-[#000000] text-center mt-6">
          Top-Up Loan Signup Form
        </h1>
        <div className="max-w-4xl mx-auto p-6 bg-[#f4f4f4] shadow-lg rounded-lg mt-10">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                    <label className="block text-sm font-medium">
                      Loan Account Number
                    </label>
                    <input
                      {...register("loan_account_number")}
                      className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                    />
                {errors.mobile && (
                      <p className="text-red-500 text-sm">
                        {errors.loan_account_number
                          ? errors.loan_account_number.message
                          : ""}
                      </p>
                    )}
              </div>
              <div>
                <label className="block text-sm font-medium">Full Name</label>
                <input
                  {...register("fullName")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

                  <div>
                    <label className="block text-sm font-medium">
                      Mobile Number
                    </label>
                    <input
                      {...register("mobile")}
                      className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]*"
                      placeholder="Enter 10 digit mobile number"
                      readOnly={otpVerified}
                    />
                    <p className="text-[11px] mt-1 text-gray-600">
                      OTP will be sent automatically once you enter a valid mobile number.
                    </p>
                    {errors.mobile && (
                      <p className="text-red-500 text-sm">{errors.mobile.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">OTP</label>
                    <input
                      {...register("otp", {
                        onChange: () => {
                          if (otpVerified) {
                            setOtpVerified(false);
                          }
                        },
                      })}
                      className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      pattern="[0-9]*"
                      placeholder="Enter 6 digit OTP"
                    />
                    {errors.otp && (
                      <p className="text-red-500 text-sm">{errors.otp.message}</p>
                    )}
                  </div>
                  <div>
                <label className="block text-sm font-medium">Email ID</label>
                    <input
                      {...register("email")}
                      className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                    />
                    {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                <label className="block text-sm font-medium">Location</label>
                    <input
                      {...register("location")}
                      className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm">
                        {errors.location.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">State</label>
                    <select
                      className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                      {...register("state")}
                    >
                      <option value="">Select State</option>
                      {indianStates?.map((option, index) => (
                        <option
                          key={index}
                          value={option.value}
                          className="bg-white"
                        >
                          {option.label}
                        </option>
                      ))}
                    </select>

                {/* <input
                  type="text"
                  {...register("state")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                /> */}
                    {errors.state && (
                  <p className="text-red-500 text-sm">{errors.state.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Pincode</label>
                    <input
                      {...register("pincode")}
                      className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                    />
                    {errors.pincode && (
                      <p className="text-red-500 text-sm">
                        {errors.pincode.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">
                      Upload 12 month bank statement (optional)
                    </label>
                    <PDFPicker
                      id={"fileUpload"}
                      containerStyle={{
                        margin: "0 auto",
                        marginTop: "10px",
                      }}
                      onSelect={handleUploadDocument}
                    />
                  </div>
            </div>
            <div className="flex items-start md:items-center mt-4 pt-1 md:mt-0 md:mb-2 mb-3 ">
              <input type="checkbox" required />
              <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                I agree to{" "}
                <span
                  onClick={() => setOpenModal(true)}
                  className="text-red-500 cursor-pointer"
                >
                  Terms and Conditions
                </span>{" "}
                and authorize Ambit Finvest to contact me.
              </h1>
            </div>

            <div className="flex items-start md:items-center">
              <input type="checkbox" required />

              <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                I agree to receive communications and authorize Ambit Finvest to
                contact me through SMS, Mail and Whatsapp.
              </h1>
            </div>

            <button
              type="submit"
              className="mt-8 bg-[#f30402] mx-auto text-white px-16 py-4 rounded  d-flex justify-center items-center self-center"
            >
              Apply Now
            </button>
          </form>
        </div>

        <div className="max-w-6xl mx-auto py-4 px-6 bg-white mt-4">
          <h2 className="text-2xl font-semibold mb-4">
            Why Choose a Top-Up Loan?{" "}
          </h2>
          <p className="text-gray-700 mb-6">
            ✔ Quick Processing – Faster approvals with minimal documentation.
          </p>
          <p className="text-gray-700 mb-6">
            ✔ Higher Loan Amount – Get additional funds without a fresh loan
            application.
          </p>
          <p className="text-gray-700 mb-6">
            ✔ Competitive Interest Rates – Enjoy affordable rates on your top-up
            amount.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Who Can Apply?</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              Existing business loan customers with a good repayment history.
            </li>
            <li>
              Businesses looking for extra capital for expansion, inventory, or
              working capital.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-4">How to Apply?</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              Submit a Request – Provide minimal details and get an instant
              offer
            </li>
            <li>
              Get Your Funds – Quick disbursal to fuel your business growth.
            </li>
            <li>Apply for Your Top-Up Loan Today!</li>
          </ul>
        </div>
      </div>
      <NewsLetter />
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className=" absolute top-1 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className=" text-sm flex flex-col space-y-2 p-4">
          <p>
            By proceeding, I/We hereby confirm that I/We have read, understood,
            accept and hereby agree to abide by all terms and conditions
            including the disclaimer pertaining to the aforementioned loan
            facility which is available in the website of the Company and I/We
            hereby voluntarily accord my Aadhaar consent and also hereby
            authorize the Company and its representatives to contact me/us
            through phone call, SMS, WhatsApp and/or any other mode (this shall
            override any registration by myself/us under DNC/NDNC) and also to
            make any enquires regarding my/our aforementioned application as
            they may consider necessary at their sole discretion. I/We also
            authorize the Company to make any enquiry(ies) with NSDL/Credit
            bureau and/ or any regulatory authority and/ or any such third party
            regarding my/our PAN, Credit history and/ or for any other
            verification(s).
          </p>
          <p>
            I/We have no insolvency proceedings initiated against me/any of us,
            nor have I/We ever been adjudicated as insolvent except for the
            legal proceedings, the particulars whereof are given herein below.
          </p>
          <p>
            I hereby confirm that I am not a Politically Exposed Person in terms
            of applicable regulations prescribed by Reserve Bank of India.
          </p>
          <p>
            I/We confirm that no amount of the Credit Facility shall be used for
            anti-social purposes or for money laundering activities or for any
            purpose other than the purpose for which the Credit Facility is
            sanctioned and that the Company has the right to recall the entire
            amount of the Credit Facility, if the Credit Facility is used for
            any purpose other than as declared by me/us.
          </p>
          <p>
            I/We hereby provide my consent and authorize the Company and/or its
            affiliated partners to download my &apos;Know Your Customer&apos;
            records/information from the Central KYC Registry. I am/We are aware
            that my/our KYC records/information would be downloaded from the
            Central KYC Registry, solely for performing customer due diligence
            on me/us in order to process my/ our loan application. I/We further
            declare that the data/ information on the Central KYC Registry is
            updated and has not been subjected to any change, as on the date of
            making the loan application.
          </p>
          <p>
            I/We hereby also confirm that all the documents submitted and also
            the information furnished to the Company to process my/our loan
            application are true, correct and complete and up to date in all
            respects and I/We have not suppressed and/ or withheld any
            information provided otherwise whether in writing or orally for the
            Credit Facility applied for.
          </p>
          <p>
            I/ We declare that I/ We have not made any payment in cash, bearer&apos;s
            cheques and/ or by any other mode along with or in connection with
            this Application Form to the person collecting my/our Application
            Form. I/ We shall not hold the Company&apos;s employees/ representatives/
            authorized agents/ service providers liable for any such payment
            made by me/ us to the person collecting this Application Form.
          </p>
          <p>
            I/We acknowledge that the Company does not in any manner make any
            representation, promise, statement and/ or endorsement in respect of
            any other product or services, which may be provided by the Company
            and I/ we will not be responsible or liable in any manner whatsoever
            for the same. I/ We understand that the Company is a LENDER,
            registered with the RBI and would be lending in the required Credit
            Facility.
          </p>
          <p>
            I/We hereby also confirm that my/ our consent and declarations as
            provided herein will remain valid and abiding on me/ us even if any
            of the details mentioned herein above (including my/ our e-mail and/
            or mobile number) changes, in which case, I/we shall forthwith
            inform the Company about such change.
          </p>
          <p>
            I/We have no objection to sharing of my name, mobile number, e-mail
            ID, PAN and /or such other information, with the Company and/ or its
            group companies and/ or its agents, representatives for providing
            me/us information on various products, offers and services provided
            by the Company and/ or its group companies through any mode
            (including but not limited to telephone calls, SMS/e-mails, letters
            etc.).
          </p>
          <p>
            I/ We understand that status of this Application Form will be known
            to me/ us within seven working days, on my e-mail ID and/or mobile
            number specified in this Application Form, from the date of
            submission of this Application Form along with all necessary
            documents desired by the Company duly signed by the applicant/
            co-applicant(s) and guarantor(s), as the case may be.
          </p>
          <p>
            I/We hereby agree that the rate of interest is in accordance with
            Interest Rate Policy of the Company.
          </p>
        </div>
      </Modal>
    </div>
  );
}
