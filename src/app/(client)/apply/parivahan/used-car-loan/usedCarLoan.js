"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import "./apply.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import SelectionInput from "@/src/components/SelectionInput";
import ParivahanLoanApplyDesktop from "@/src/assets/images/newbanner/4.jpg";
import ParivahanLoanApplyMobile from "@/src/assets/images/mobile/4.png";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import apiUrls from "@/src/apis/urls";
import { apiBaseUrl } from "@/src/apis/urls";
import usePostQuery from "@/src/hooks/postQuery.hook";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";

const UsedCarLoan = () => {
  const router = useRouter();

  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source");
  const medium = searchParams.get("utm_medium");
  const campaign = searchParams.get("utm_campaign");
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [otpToken, setOtpToken] = useState(null);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [isOpenModal, setOpenModal] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const lastOtpAttemptRef = useRef(null);
  const otpSessionRef = useRef({ mobile: "", requested: false, lastSentAt: 0 });
  const getFormattedDate = (date) => {
    const year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    // Add leading zero if month or day is less than 10
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }

    return `${year}-${month}-${day}`;
  };
  const [page, setPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    dob: "",
    mobile_number: "",
    pan_number: "",
    aadhar_number: "",
    dl_number: "",
    pin_code: "",
    city_name: "",
    state_name: "",
    loan_amount: "",
    loan_duration: "",
    income: "",
    resident_ownership: "",
    customer_profile: "",
    business_name: "",
    business_pincode: "",
    last_twelve_month_sales: "",
    constitution: "",
    number_of_years_in_business: "",
    loan_type: "Used Car Loan",
    utm_source: source ? source : " ",
    utm_medium: medium ? medium : " ",
    utm_campaign: campaign ? campaign : " ",
  });
  useEffect(() => {
    console.log(formData, "used car");
  }, [formData]);
  const [userInput, setUserInput] = useState({
    firstName: "",
    lastName: "",
    Email: "",
    Mobile: "",
    Address: "",
    city: "",
    state: "",
    pin_code: "",
    pan: "",
    loanAmount: "",
    loanDuration: "",
    otp: "",
    aadhar: "",
    residentOwnership: "",
    profile: "",
    income: "",
    driving: "",
    dob: "",
    businessName: "",
    businessPincode: "",
    sales: "",
    constitution: "",
    YearsInBusiness: "",
    income: "",
  });

  const [inputError, setInputError] = useState({
    firstName: "",
    lastName: "",
    Email: "",
    Mobile: "",
    Address: "",
    city: "",
    state: "",
    pin_code: "",
    pan: "",
    loanAmount: "",
    loanDuration: "",
    otp: "",
    aadhar: "",
    residentOwnership: "",
    profile: "",
    income: "",
    driving: "",
    dob: "",
    businessName: "",
    businessPincode: "",
    sales: "",
    constitution: "",
    YearsInBusiness: "",
    income: "",
  });

  const InputValue = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const preventInput = (e) => {
    if (
      e.target.name === "first_name" ||
      e.target.name === "last_name" ||
      e.target.name === "middle_name"
    ) {
      const newValue = e.target.value.replace(/\d/g, ""); // Remove any numbers
      e.target.value = newValue;
    }
    if (e.target.name === "pin_code") {
      const newValue = e.target.value.slice(0, 6);
      e.target.value = newValue;
    }
  };
  const handleDateChange = (event) => {
    setFormData({ ...formData, dob: event.target.value });
    setSelectedDate(event.target.value);
    // You can perform any additional actions here based on the updated date
  };
  const validate = () => {
    const errors = {};

    const dob = new Date(formData.dob);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    const dayDiff = today.getDate() - dob.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    if (age < 18 || age > 60) {
      errors.dob = "Age should be between 18 and 60";
    }

    if (!formData.first_name.trim()) {
      errors.firstName = "First Name is required";
    }
    if (!validatePanCard(formData.pan_number)) {
      errors.pan = "Enter valid pan number";
    }
    if (formData.city_name.trim().length < 2) {
      errors.city = "Complete City Name is required";
    }

    if (!formData.last_name.trim()) {
      errors.lastName = "Last Name is required";
    }

    if (!formData.email.trim()) {
      errors.Email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      errors.Email = "Invalid Email";
    }

    if (!formData.mobile_number.trim()) {
      errors.Mobile = "Mobile Number is required";
    } else if (!isValidMobile(formData.mobile_number)) {
      errors.Mobile = "Invalid Mobile Number";
    }

    if (!formData.city_name.trim()) {
      errors.city = "City is required";
    }

    if (!formData.state_name.trim()) {
      errors.state = "State is required";
    }

    if (!formData.pin_code.trim()) {
      errors.pin_code = "Pin-Code is required";
    } else if (!isValidPin(formData.pin_code)) {
      errors.pin_code = "Invalid pin code";
    }

    setInputError(errors);
    console.log(Object.keys(errors), "error");
    return Object.keys(errors).length === 0;
  };
  const verify = () => {
    const errors = {};

    if (Number(formData.last_twelve_month_sales) < 100000) {
      errors.sales = "Last twelve month sales should be greater than 100000";
    }
    if (
      Number(formData.number_of_years_in_business) > 20 ||
      Number(formData.number_of_years_in_business) < 1
    ) {
      errors.YearsInBusiness =
        "Number of years in business should be between 1 to 20";
    }

    setInputError(errors);
    console.log(Object.keys(errors), "error");
    return Object.keys(errors).length === 0;
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  const isValidPin = (pin_code) => {
    const pinRegex = /^[0-9]{6}$/;
    return pinRegex.test(pin_code);
  };
  const validatePanCard = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate() && otpVerification) {
      if (page == 1) {
        setPage(2);
      } else {
        if (verify()) {
          postQuery({
            url: apiUrls?.loanApplications?.addLoanApplications,
            postData: formData,
            onSuccess: () => {
              localStorage.setItem("thankyou", "form");

              // toast.success("Loan Application added successfully");
              toast.success(
                "Thank you for submitting your details. Our sales representative will get in touch with you soon.",
                {
                  position: "top-right",
                  autoClose: 3000,
                  hideProgressBar: false,
                  closeOnClick: true,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                  style: { marginTop: "60px" },
                }
              );
              router.push("/thank-you");
            },
            onFail: () => {
              toast.error(
                "A loan application with this mobile number already exists",
                {
                  position: "top-right",
                  autoClose: 3000,
                  hideProgressBar: false,
                  closeOnClick: true,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                  style: { marginTop: "60px" },
                }
              );
            },
          });
        }
      }
    }
    if (!otpVerification) {
      toast.error("OTP Verification is Required", {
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
  const entityOptions = [
    {
      value: "artificial_judicial_person",
      label: "Artificial Judicial Person",
    },
    { value: "association_of_person", label: "Association of Person" },
    { value: "body_of_individuals", label: "Body of Individuals" },
    {
      value: "company_public_private_limited",
      label: "Company (Public/Private Limited)",
    },
    { value: "government_agency", label: "Government Agency" },
    { value: "hindu_undivided_family", label: "Hindu Undivided Family" },
    { value: "local_authority", label: "Local Authority" },
    {
      value: "partnership_firm_llp",
      label: "Partnership Firm/Limited Liability Partner",
    },
    { value: "Proprietorship Firm", label: "Proprietorship Firm" },
    { value: "trust", label: "Trust" },
  ];
  const incomeOptions = [
    { value: "upto_3_lakhs", label: "Up to 3 lakhs" },
    { value: "upto_3_5_lakhs", label: "Up to 3-5 lakhs" },
    { value: "upto_5_10_lakhs", label: "Up to 5-10 lakhs" },
    { value: "more_than_10_lakhs", label: "More than 10 lakhs" },
  ];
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
  const numbers = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "4", label: "4" },
    { value: "5", label: "5" },
  ];
  const ownershipOptions = [
    { value: "self_owned", label: "Self Owned" },
    { value: "rent", label: "Rent" },
    { value: "parental_owned", label: "Parental Owned" },
  ];
  const employmentOptions = [
    { value: "salaried", label: "Salaried" },
    { value: "self_employed", label: "Self Employed" },
    { value: "agricultural_activity", label: "Agricultural Activity" },
  ];

  const handleRequestOtp = useCallback(
    async (rawMobile, { showValidation = true } = {}) => {
      const mobile = rawMobile?.trim() ?? "";

      if (!/^\d{10}$/.test(mobile)) {
        otpSessionRef.current = { mobile, requested: false, lastSentAt: 0 };
        if (showValidation) {
          setInputError((prev) => ({
            ...prev,
            mobile_number: "Invalid Mobile Number",
          }));
          toast.error("Enter a valid 10 digit mobile number before requesting OTP", {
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
        return;
      }

      if (otpSessionRef.current.mobile !== mobile) {
        otpSessionRef.current = { mobile, requested: false, lastSentAt: 0 };
      }

      if (otpSessionRef.current.requested || isSendingOtp) {
        return;
      }

      setIsSendingOtp(true);
      const now = Date.now();
      try {
        const { encryptData } = await import("@/src/utils/otpEncryption");
        const encryptedPhone = await encryptData({ phone: mobile });
        
        const response = await fetch(`${apiBaseUrl}/api/v1/otp/request`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            encryptedPhone,
            context: "used_car_loan",
          }),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload?.message ?? "Failed to send OTP");
        }

        const payload = await response.json();
        setOtpToken(payload.token);
        setOtpCountdown(payload.cooldown ?? 60);
        setOtpVerification(false);
        setEnteredOtp("");
        setInputError((prev) => ({
          ...prev,
          otp: "",
        }));
        otpSessionRef.current = { mobile, requested: true, lastSentAt: now };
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
      } catch (error) {
        console.error("Error requesting OTP:", error);
        otpSessionRef.current = { mobile, requested: false, lastSentAt: 0 };
        if (showValidation) {
          toast.error(error.message ?? "Failed to send OTP. Please try again.", {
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
      } finally {
        setIsSendingOtp(false);
      }
    },
    [isSendingOtp]
  );

  const handleVerifyOtp = useCallback(async ({ quiet = false } = {}) => {
    const trimmedOtp = enteredOtp.trim();
    const currentMobile = formData.mobile_number?.trim() ?? "";

    if (!otpToken) {
      if (!quiet) {
        toast.error("Please request an OTP before verifying.", {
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
      return false;
    }

    if (!/^\d{6}$/.test(trimmedOtp)) {
      setInputError((prev) => ({
        ...prev,
        otp: "OTP must be 6 digits",
      }));
      if (!quiet) {
        toast.error("Enter the 6 digit OTP received on your mobile.", {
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
      return false;
    }

    setIsVerifyingOtp(true);
    try {
      const { encryptData } = await import("@/src/utils/otpEncryption");
      const encryptedOtp = await encryptData({ otp: trimmedOtp });
      const encryptedPhone = await encryptData({ phone: currentMobile });
      
      const response = await fetch(`${apiBaseUrl}/api/v1/otp/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          encryptedToken: otpToken,
          encryptedOtp,
          encryptedPhone,
          context: "used_car_loan",
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "OTP verification failed");
      }

      setOtpVerification(true);
      setVerifiedMobile(currentMobile);
      lastOtpAttemptRef.current = trimmedOtp;
      setInputError((prev) => ({
        ...prev,
        otp: "",
      }));
      if (!quiet) {
        toast.success("OTP Verified Successfully!", {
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
      return true;
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setOtpVerification(false);
      setVerifiedMobile("");
      lastOtpAttemptRef.current = trimmedOtp;
      setInputError((prev) => ({
        ...prev,
        otp: error.message ?? "Invalid OTP",
      }));
      if (!quiet) {
        toast.error(error.message ?? "Failed to verify OTP", {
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
      return false;
    } finally {
      setIsVerifyingOtp(false);
    }
  }, [enteredOtp, otpToken, formData.mobile_number]);

  useEffect(() => {
    const trimmed = formData.mobile_number?.trim() ?? "";
    if (trimmed.length !== 10) {
      otpSessionRef.current = { mobile: trimmed, requested: false, lastSentAt: 0 };
      return;
    }
    if (otpSessionRef.current.mobile === trimmed && otpSessionRef.current.requested) {
      return;
    }
    if (isSendingOtp) {
      return;
    }
    handleRequestOtp(trimmed, { showValidation: false });
  }, [formData.mobile_number, handleRequestOtp, isSendingOtp]);

  useEffect(() => {
    const trimmedOtp = enteredOtp.trim();
    
    if (!trimmedOtp || trimmedOtp.length !== 6) {
      if (trimmedOtp.length === 0) {
        lastOtpAttemptRef.current = null;
      }
      return;
    }
    
    if (!otpToken) {
      return;
    }
    
    if (otpVerification || isVerifyingOtp) {
      return;
    }
    
    if (lastOtpAttemptRef.current === trimmedOtp) {
      return;
    }
    
    lastOtpAttemptRef.current = trimmedOtp;
    handleVerifyOtp({ quiet: false });
  }, [enteredOtp, otpToken, otpVerification, isVerifyingOtp, handleVerifyOtp]);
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
  return (
    <div className="pt-[65px]">
      {/* Mobile Layout */}
      <div className="block md:hidden">
        {/* Mobile Banner - Top */}
        <div className="w-full relative pt-12">
          <img 
            src={ParivahanLoanApplyMobile.src} 
            className="w-full h-auto object-contain" 
            alt="Parivahan Loan Banner Mobile"
          />
          {/* Text positioned on top of banner - mobile */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-start px-4 pt-12">
            <div className="text-white text-left">
              <p className="text-sm md:text-base font-medium mb-2">
                Ambit Finvest is a RBI registered NBFC
              </p>
              <p className="text-xl md:text-2xl font-extrabold">
                Get a Vehicle<br />
                <span className="whitespace-nowrap">Loan upto 25 lakh</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Mobile Form - In Between */}
        <div className="px-4 py-6">
          <div className="form-container bg-white rounded-lg p-4">
              {page == 1 && (
                <>
                  <h1 className="uppercase text-md font-semibold text-center my-1">
                    Parivahan Loans (Used Car Loan)
                  </h1>
                  <h2 className="uppercase text-sm font-normal text-[#000] mb-2  whitespace-nowrap text-center">
                    <span className="text-[#000] font-normal">
                      Loan Application Form - Personal <br /> Information (1/2)
                    </span>
                  </h2>
                  <form className="flex-container">
                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SimpleInput
                          label="First Name"
                          type="text"
                          name="first_name"
                          placeholder="First Name*"
                          value={formData.first_name}
                          onChange={InputValue}
                          onInput={preventInput}
                        />
                        <p className="error absolute text-[10px]">{inputError.firstName}</p>
                      </div>
                      <div className="relative">
                        <SimpleInput
                          label="Email"
                          type="email"
                          name="email"
                          placeholder="Email*"
                          value={formData.email}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.Email}</p>
                      </div>

                    </div>

                    <div className="flex-item">
                    <div className="relative mb-7">
                        <SimpleInput
                          label="Last Name"
                          type="text"
                          name="last_name"
                          placeholder="Last Name*"
                          value={formData.last_name}
                          onChange={InputValue}
                          onInput={preventInput}
                        />
                        <p className="error absolute text-[10px]">{inputError.lastName}</p>
                      </div>

                      <div className="relative">
                        <SimpleInput
                          label="Date Of Birth"
                          type="date"
                          name="dob"
                          placeholder="DD/MM/YYYY"
                          value={selectedDate}
                          onChange={handleDateChange}
                        />
                        <p className="error absolute text-[10px]">{inputError.dob}</p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SimpleInput
                          label="Mobile"
                          type="number"
                          name="mobile_number"
                          placeholder="Mobile Number*"
                          value={formData.mobile_number}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.Mobile}</p>
                      </div>
                      <div className="relative">
                        <SimpleInput
                          label="Personal PAN"
                          type="password"
                          name="pan_number"
                          placeholder="PAN number*"
                          value={formData.pan_number}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.pan}</p>
                      </div>

                    </div>

                    <div className="flex-item">
                    <div className="relative mb-7">
                        <SimpleInput
                          label="One Time Password"
                          type="number"
                          name="OTP"
                          placeholder="OTP*"
                          value={enteredOtp}
                          onChange={(e) => setEnteredOtp(e.target.value)}
                        />
                        <p className="error absolute text-[10px]"></p>
                      </div>

                      <div className="relative">
                        <SimpleInput
                          label="Aadhar Number"
                          type="password"
                          name="aadhar_number"
                          placeholder="Aadhar Number*"
                          value={formData.aadhar_number}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.aadhar}</p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SimpleInput
                          label="Pin Code"
                          type="number"
                          name="pin_code"
                          placeholder="Pin Code*"
                          value={formData.pin_code}
                          onChange={InputValue}
                          onInput={preventInput}
                        />
                        <p className="error absolute text-[10px]">{inputError.pin_code}</p>
                      </div>
                      <div className="relative">
                        <SimpleInput
                          label="Driving License"
                          type="text"
                          name="dl_number"
                          placeholder="Driving License Number*"
                          value={formData.dl_number}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.driving}</p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SimpleInput
                          label="City"
                          type="text"
                          name="city_name"
                          placeholder="City Name*"
                          value={formData.city_name}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.city}</p>
                      </div>
                      <div className="relative">
                        <SelectionInput
                          label="State"
                          type="text"
                          options={indianStates}
                          name="state_name"
                          placeholder="State name*"
                          value={formData.state_name}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.state}</p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SelectionInput
                          label="Loan Duration"
                          type="number"
                          name="loan_duration"
                          options={numbers}
                          placeholder="Enter Loan Duration*"
                          value={formData.loan_duration}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">
                          {inputError.loanDuration}
                        </p>
                      </div>
                      <div className="relative">
                        <SimpleInput
                          label="Loan Amount"
                          type="text"
                          name="loan_amount"
                          placeholder="Enter Loan Amount*"
                          value={formData.loan_amount}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">
                          {inputError.loanAmount}
                        </p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SelectionInput
                          label="Resident Ownership"
                          type="text"
                          name="resident_ownership"
                          options={ownershipOptions}
                          placeholder="Resident Ownership*"
                          value={formData.resident_ownership}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">
                          {inputError.residentOwnership}
                        </p>
                      </div>
                      <div className="relative">
                        <SelectionInput
                          label="Customer Profile"
                          type="text"
                          name="customer_profile"
                          options={employmentOptions}
                          placeholder="Customer Profile*"
                          value={formData.customer_profile}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.profile}</p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7">
                        <SelectionInput
                          label="Income"
                          type="number"
                          name="income"
                          options={incomeOptions}
                          placeholder="Income*"
                          value={formData.income}
                          onChange={InputValue}
                        />
                        <p className="error absolute text-[10px]">{inputError.income}</p>
                      </div>
                    </div>
                  </form>
                </>
              )}
              {page == 2 && (
                <>
                  <h1 className="uppercase text-2xl font-bold text-center my-4">
                    Parivahan Loans (Used Car Loan)
                  </h1>
                  <h2 className="uppercase text-xl font-normal text-[#000] mb-5  whitespace-nowrap text-center my-2">
                    <span className="text-[#000] font-normal">
                      Loan Application Form - Personal Information (2/2)
                    </span>
                  </h2>
                  <form className="flex-container">
                    <div className="flex-item">
                      <SimpleInput
                        label="Business Name"
                        type="text"
                        name="business_name"
                        placeholder="Business Name*"
                        value={formData.business_name}
                        onChange={InputValue}
                      />
                      <p className="error text-[10px]">{inputError.businessName}</p>

                      <SimpleInput
                        label="Last 12 months sales"
                        type="number"
                        name="last_twelve_month_sales"
                        placeholder="Enter Last 12 months sales*"
                        value={formData.last_twelve_month_sales}
                        onChange={InputValue}
                      />
                      <p className="error text-[10px]">{inputError.sales}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Business Pincode"
                        type="number"
                        name="business_pincode"
                        placeholder="Business Pincode*"
                        value={formData.business_pincode}
                        onChange={InputValue}
                      />
                      <p className="error text-[10px]">{inputError.businessPincode}</p>

                      <SelectionInput
                        label="Select constitution"
                        type="select"
                        name="constitution"
                        options={entityOptions}
                        placeholder="Select constitution*"
                        value={formData.constitution}
                        onChange={InputValue}
                      />
                      <p className="error text-[10px]">{inputError.constitution}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Number of Years in Business"
                        type="number"
                        name="number_of_years_in_business"
                        options={numbers}
                        placeholder="Number of Years in Business*"
                        value={formData.number_of_years_in_business}
                        onChange={InputValue}
                      />
                      <p className="error text-[10px]">{inputError.YearsInBusiness}</p>
                    </div>
                  </form>
                </>
              )}

              {page === 2 && (
                <>
                  <div className="flex mb-2">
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

                  <div className="flex">
                    <input type="checkbox" required />

                    <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                      I agree to receive communications and authorize Ambit
                      Finvest to contact me through SMS, Mail and Whatsapp.
                    </h1>
                  </div>
                </>
              )}

              <div className="flex justify-center">
                <div className="submit" onClick={handleSubmit}>
                  {page === 1 ? "Save & Continue" : "Submit"}
                </div>
                {page == 2 && (
                  <div className="submit" onClick={() => setPage(1)}>
                    Back
                  </div>
                )}
              </div>
              <ToastContainer />
            </div>
          </div>
        </div>
        
        {/* Desktop Layout */}
        <div className="hidden md:block">
          {/* Full width banner */}
          <div className="w-full relative pt-12 min-h-[600px]">
            <img 
              src={ParivahanLoanApplyDesktop.src} 
              className="w-full h-auto object-contain" 
              alt="Parivahan Loan Banner Desktop"
            />
            {/* Text positioned on top of banner - left side */}
            <div className="absolute top-0 left-0 w-[47%] h-full flex items-start justify-start pl-8 pt-56">
              <div className="text-white">
                <p className="text-lg md:text-xl font-medium mb-3">
                  Ambit Finvest is a RBI registered NBFC
                </p>
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold">
                  Get a Vehicle<br />
                  <span className="whitespace-nowrap">Loan upto 25 lakh</span>
                </p>
              </div>
            </div>
            {/* Form positioned on top of banner - right side */}
            <div className="absolute top-0 right-0 w-[47%] h-full flex items-start justify-end pr-4 pt-16">
              <div className="form-container bg-white rounded-lg p-4">
                {page == 1 && (
                  <>
                    <h1 className="uppercase text-md font-semibold text-center my-1">
                      Parivahan Loans (Used Car Loan)
                    </h1>
                    <h2 className="uppercase text-sm font-normal text-[#000] mb-2  whitespace-nowrap text-center">
                      <span className="text-[#000] font-normal">
                        Loan Application Form - Personal <br /> Information (1/2)
                      </span>
                    </h2>
                    <form className="flex-container">
                      <div className="flex-item">
                        <div className="relative mb-7">
                          <SimpleInput
                            label="First Name"
                            type="text"
                            name="first_name"
                            placeholder="First Name*"
                            value={formData.first_name}
                            onChange={InputValue}
                            onInput={preventInput}
                          />
                          <p className="error absolute text-[10px]">{inputError.firstName}</p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Email"
                            type="email"
                            name="email"
                            placeholder="Email*"
                            value={formData.email}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.Email}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7">
                          <SimpleInput
                            label="Last Name"
                            type="text"
                            name="last_name"
                            placeholder="Last Name*"
                            value={formData.last_name}
                            onChange={InputValue}
                            onInput={preventInput}
                          />
                          <p className="error absolute text-[10px]">{inputError.lastName}</p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Date Of Birth"
                            type="date"
                            name="dob"
                            placeholder="DD/MM/YYYY"
                            value={selectedDate}
                            onChange={handleDateChange}
                          />
                          <p className="error absolute text-[10px]">{inputError.dob}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SimpleInput
                            label="Mobile"
                            type="number"
                            name="mobile_number"
                            placeholder="Mobile Number*"
                            value={formData.mobile_number}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.Mobile}</p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Personal PAN"
                            type="password"
                            name="pan_number"
                            placeholder="PAN number*"
                            value={formData.pan_number}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.pan}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SimpleInput
                            label="One Time Password"
                            type="number"
                            name="OTP"
                            placeholder="OTP*"
                            value={enteredOtp}
                            onChange={(e) => setEnteredOtp(e.target.value)}
                          />
                          <p className="error absolute text-[10px]"></p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Aadhar Number"
                            type="password"
                            name="aadhar_number"
                            placeholder="Aadhar Number*"
                            value={formData.aadhar_number}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.aadhar}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SimpleInput
                            label="Pin Code"
                            type="number"
                            name="pin_code"
                            placeholder="Pin Code*"
                            value={formData.pin_code}
                            onChange={InputValue}
                            onInput={preventInput}
                          />
                          <p className="error absolute text-[10px]">{inputError.pin_code}</p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Driving License"
                            type="text"
                            name="dl_number"
                            placeholder="Driving License Number*"
                            value={formData.dl_number}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.driving}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SimpleInput
                            label="City"
                            type="text"
                            name="city_name"
                            placeholder="City Name*"
                            value={formData.city_name}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.city}</p>
                        </div>
                        <div className="relative">
                          <SelectionInput
                            label="State"
                            type="text"
                            options={indianStates}
                            name="state_name"
                            placeholder="State name*"
                            value={formData.state_name}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.state}</p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SelectionInput
                            label="Loan Duration"
                            type="number"
                            name="loan_duration"
                            options={numbers}
                            placeholder="Enter Loan Duration*"
                            value={formData.loan_duration}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">
                            {inputError.loanDuration}
                          </p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Loan Amount"
                            type="text"
                            name="loan_amount"
                            placeholder="Enter Loan Amount*"
                            value={formData.loan_amount}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">
                            {inputError.loanAmount}
                          </p>
                        </div>
                      </div>

                      <div className="flex-item">
                        <div className="relative mb-7 mt-4">
                          <SelectionInput
                            label="Resident Ownership"
                            type="text"
                            name="resident_ownership"
                            options={ownershipOptions}
                            placeholder="Resident Ownership*"
                            value={formData.resident_ownership}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">
                            {inputError.residentOwnership}
                          </p>
                        </div>
                        <div className="relative">
                          <SelectionInput
                            label="Customer Profile"
                            type="text"
                            name="customer_profile"
                            options={employmentOptions}
                            placeholder="Customer Profile*"
                            value={formData.customer_profile}
                            onChange={InputValue}
                          />
                          <p className="error absolute text-[10px]">{inputError.profile}</p>
                        </div>
                      </div>
                    </form>
                  </>
                )}
                {page == 2 && (
                  <>
                    <h1 className="uppercase text-2xl font-bold text-center my-4">
                      Parivahan Loans (Used Car Loan)
                    </h1>
                    <h2 className="uppercase text-xl font-normal text-[#000] mb-5  whitespace-nowrap text-center my-2">
                      <span className="text-[#000] font-normal">
                        Loan Application Form - Personal Information (2/2)
                      </span>
                    </h2>
                    <form className="flex-container">
                      <div className="flex-item">
                        <SimpleInput
                          label="Business Name"
                          type="text"
                          name="business_name"
                          placeholder="Business Name*"
                          value={formData.business_name}
                          onChange={InputValue}
                        />
                        <p className="error text-[10px]">{inputError.businessName}</p>

                        <SimpleInput
                          label="Last 12 months sales"
                          type="number"
                          name="last_twelve_month_sales"
                          placeholder="Enter Last 12 months sales*"
                          value={formData.last_twelve_month_sales}
                          onChange={InputValue}
                        />
                        <p className="error text-[10px]">{inputError.sales}</p>
                      </div>

                      <div className="flex-item">
                        <SimpleInput
                          label="Business Pincode"
                          type="number"
                          name="business_pincode"
                          placeholder="Business Pincode*"
                          value={formData.business_pincode}
                          onChange={InputValue}
                        />
                        <p className="error text-[10px]">{inputError.businessPincode}</p>

                        <SelectionInput
                          label="Select constitution"
                          type="select"
                          name="constitution"
                          options={entityOptions}
                          placeholder="Select constitution*"
                          value={formData.constitution}
                          onChange={InputValue}
                        />
                        <p className="error text-[10px]">{inputError.constitution}</p>
                      </div>
                      <div className="flex-item">
                        <SelectionInput
                          label="Number of Years in Business"
                          type="number"
                          name="number_of_years_in_business"
                          options={numbers}
                          placeholder="Number of Years in Business*"
                          value={formData.number_of_years_in_business}
                          onChange={InputValue}
                        />
                        <p className="error text-[10px]">{inputError.YearsInBusiness}</p>
                      </div>
                    </form>
                  </>
                )}
                {page === 2 && (
                  <>
                    <div className="flex mb-2">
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

                    <div className="flex">
                      <input type="checkbox" required />
                      <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                        I agree to receive communications and authorize Ambit
                        Finvest to contact me through SMS, Mail and Whatsapp.
                      </h1>
                    </div>
                  </>
                )}

                <div className="flex justify-center">
                  <div className="submit" onClick={handleSubmit}>
                    {page === 1 ? "Save & Continue" : "Submit"}
                  </div>
                  {page == 2 && (
                    <div className="submit" onClick={() => setPage(1)}>
                      Back
                    </div>
                  )}
                </div>
                <ToastContainer />
              </div>
            </div>
          </div>
        </div>
        
        {/* <Footer /> */}
        
        {/* <WhyChooseUs /> */}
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
            affiliated partners to download my ‘Know Your Customer’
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
            I/ We declare that I/ We have not made any payment in cash, bearer’s
            cheques and/ or by any other mode along with or in connection with
            this Application Form to the person collecting my/our Application
            Form. I/ We shall not hold the Company’s employees/ representatives/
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
      {/* <NewsLetter /> */}
    </div>
  );
};
export default UsedCarLoan;
