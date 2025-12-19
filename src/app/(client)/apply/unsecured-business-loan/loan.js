"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import SelectionInput from "@/src/components/SelectionInput";
import EnhancedDatePicker from "@/src/components/EnhancedDatePicker/EnhancedDatePicker";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import VyaparLoanApply from "@/src/assets/images/newbanner/2.jpg";
import VyaparLoanApply2 from "@/src/assets/images/mobile/2.png";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import { apiBaseUrl } from "@/src/apis/urls";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import Script from "next/script";

const Udyam = () => {
  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source") || " ";
  const medium = searchParams.get("utm_medium") || " ";
  const campaign = searchParams.get("utm_campaign") || " ";
  // const { postQuery, loading: addFormLoading } = usePostQuery();
  const { postQuery, loading, setLoading } = usePostQuery();
  const [otpToken, setOtpToken] = useState(null);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const lastOtpAttemptRef = useRef(null);
  const otpSessionRef = useRef({ mobile: "", requested: false, lastSentAt: 0 });
  const updateEnteredOtp = (value) => {
    const sanitized = value.replace(/\D/g, "").slice(0, 6);
    setEnteredOtp(sanitized);
  };
  const [isOpenModal, setOpenModal] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [agreedComms, setAgreedComms] = useState(true);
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
  const [page, setPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState();
  const [ownershipOptions, setOwnershipOptions] = useState([]);
  const [formData, setFormData] = useState({
    first_name: "",
    email: "",
    dob: "",
    mobile_number: "",
    pin_code: "",
    city_name: "",
    state_name: "",
    loan_amount: "",
    constitution: "",
    number_of_years_in_business: "",
    business_annual_turnover: "",
    ownership_proof: "",
    is_gst_registered: "No",
    terms_and_conditions: true,
    privacy_policy: true,
    loan_type: "Udyam Loan",
    utm_source: source ? source : " ",
    utm_medium: medium ? medium : " ",
    utm_campaign: campaign ? campaign : " ",
  });
  useEffect(() => {
    console.log(formData, "used car");
  }, [formData]);
  const [inputError, setInputError] = useState({
    first_name: "",
    email: "",
    dob: "",
    mobile_number: "",
    pin_code: "",
    city_name: "",
    state_name: "",
    loan_amount: "",
    constitution: "",
    number_of_years_in_business: "",
    business_annual_turnover: "",
    ownership_proof: "",
    is_gst_registered: "",
    otp: "",
    terms: "",
    communications: "",
  });

  const InputValue = (e) => {
    const { name, value } = e.target;

    // Update form data
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Meta Pixel tracking for form interactions
    if (typeof window !== "undefined" && window.fbq) {
      if (name === "first_name" && value.length > 0) {
        window.fbq("trackCustom", "FormFieldFilled", {
          field_name: "name",
          loan_type: "unsecured-business-loan",
        });
      }
      if (name === "mobile_number" && value.length === 10) {
        window.fbq("trackCustom", "MobileNumberEntered", {
          loan_type: "unsecured-business-loan",
        });
      }
      if (name === "loan_amount" && value.length > 0) {
        window.fbq("trackCustom", "LoanAmountEntered", {
          loan_type: "unsecured-business-loan",
          loan_amount: value,
        });
      }
      if (name === "email" && value.length > 0) {
        window.fbq("trackCustom", "EmailEntered", {
          loan_type: "unsecured-business-loan",
        });
      }
    }

    // Real-time validation for all fields
    if (value && value.trim() !== "") {
      // Clear error for the current field
      setInputError((prev) => ({
        ...prev,
        [name]: "",
      }));

      // Additional validation for specific fields
      if (name === "email" && !isValidEmail(value)) {
        setInputError((prev) => ({
          ...prev,
          email: "Invalid Email",
        }));
      } else if (name === "mobile_number" && !isValidMobile(value)) {
        setInputError((prev) => ({
          ...prev,
          mobile_number: "Invalid Mobile Number",
        }));
      } else if (name === "pin_code" && !isValidPin(value)) {
        setInputError((prev) => ({
          ...prev,
          pin_code: "Invalid pin code",
        }));
      } else if (name === "city_name" && value.trim().length < 2) {
        setInputError((prev) => ({
          ...prev,
          city_name: "Complete City Name is required",
        }));
      } else if (name === "first_name" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          first_name: "Name is required",
        }));
      } else if (name === "state_name" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          state_name: "State is required",
        }));
      } else if (name === "loan_amount" && Number(value) < 500000) {
        setInputError((prev) => ({
          ...prev,
          loan_amount: "Minimum loan amount should be ₹5,00,000",
        }));
      } else if (name === "constitution" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          constitution: "Constitution is required",
        }));
      } else if (name === "ownership_proof" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          ownership_proof: "Ownership Proof is required",
        }));
      } else if (name === "number_of_years_in_business" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          number_of_years_in_business: "Years in Business is required",
        }));
      } else if (name === "is_gst_registered" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          is_gst_registered: "GST Registration is required",
        }));
      }
    }
  };

  const preventInput = (e) => {
    if (e.target.name === "first_name") {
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
    // You can perform any additional actions here based on the updated date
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

    if (age < 21 || age > 60) {
      errors.dob = "Age should be between 21 and 60";
    }

    if (!formData.first_name.trim()) {
      errors.first_name = "Name is required";
    }

    if (formData.city_name.trim().length < 2) {
      errors.city_name = "Complete City Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      errors.email = "Invalid Email";
    }

    if (!formData.mobile_number.trim()) {
      errors.mobile_number = "Mobile Number is required";
    } else if (!isValidMobile(formData.mobile_number)) {
      errors.mobile_number = "Invalid Mobile Number";
    }

    if (!formData.city_name.trim()) {
      errors.city_name = "City is required";
    }

    if (!formData.state_name.trim()) {
      errors.state_name = "State is required";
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

  // Helper function to scroll to the first field with an error
  const scrollToFirstError = (errors) => {
    // Define the order of fields as they appear in the form
    const fieldOrder = [
      'first_name',
      'dob', 
      'mobile_number',
      'otp',
      'email',
      'pin_code',
      'city_name',
      'state_name',
      'loan_amount',
      'constitution',
      'ownership_proof',
      'number_of_years_in_business',
      'is_gst_registered',
      'terms',
      'communications'
    ];

    // Find the first field with an error
    const firstErrorField = fieldOrder.find(field => errors[field]);

    if (firstErrorField) {
      // Create a selector based on the field name
      let selector;
      if (firstErrorField === 'is_gst_registered') {
        // For radio buttons, scroll to the label
        selector = 'input[name="is_gst_registered"]';
      } else if (firstErrorField === 'otp') {
        // For OTP field
        selector = 'input[name="OTP"]';
      } else if (firstErrorField === 'terms') {
        // For terms checkbox
        selector = 'input[type="checkbox"]:first-of-type';
      } else if (firstErrorField === 'communications') {
        // For communications checkbox
        selector = 'input[type="checkbox"]:last-of-type';
      } else {
        // For other inputs, use name attribute
        selector = `input[name="${firstErrorField}"], select[name="${firstErrorField}"]`;
      }

      const element = document.querySelector(selector);
      if (element) {
        // Scroll to the element with some offset for better visibility
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        });
        
        // Optional: Focus the element after scrolling
        setTimeout(() => {
          element.focus();
        }, 500);
      }
    }
  };
  const verify = () => {
    const errors = {};

    // if (Number(formData.last_twelve_month_sales) < 100000) {
    //   errors.sales = "Last twelve month sales should be greater than 100000";
    // }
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
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate() && otpVerification) {
      if (page == 1) {
        setPage(2);
      } else {
      if (verify()) {
          // Clarity tracking for form submission
          try {
            if (typeof window !== "undefined" && window.clarity && typeof window.clarity === "function") {
              window.clarity("event", "unsecured-business-loan-form-submitted");
            }
          } catch (error) {
            console.log("Clarity tracking error:", error);
          }

          // Facebook Conversion API tracking
          if (typeof window !== "undefined" && window.fbq) {
            window.fbq("track", "Lead", {
              content_name: "Unsecured Business Loan Application",
              content_category: "Loan Application",
              value: formData.loan_amount || 0,
              currency: "INR",
            });
          }

        // Remove terms_and_conditions and privacy_policy from API payload
        const { terms_and_conditions, privacy_policy, ...apiData } = formData;
        
        postQuery({
          url: apiUrls?.loanApplications?.addLoanApplications,
          postData: apiData,
          onSuccess: () => {
            localStorage.setItem("thankyou", "form");

              // Marketing Cloud integration
            //   const sendToMarketingCloud = async () => {
            //     try {
            //       const nameParts = formData.first_name.trim().split(' ');
            //       const firstName = nameParts[0] || '';
            //       const lastName = nameParts.slice(1).join(' ') || '';
                  
            //       const payload = {
            //         formData: {
            //   ...formData,
            //           firstName,
            //           lastName,
            //           mobile_number: `+91${formData.mobile_number}`,
            //   utm_source: source,
            //   utm_medium: medium,
            //   utm_campaign: campaign,
            // },
            //       };
                  
            //       await fetch("/api/marketing-cloud", {
            //         method: "POST",
            //         headers: {
            //           "Content-Type": "application/json",
            //         },
            //         body: JSON.stringify(payload),
            //       });
            //     } catch (error) {
            //       console.error("Marketing Cloud error:", error);
            //     }
            //   };

            //   sendToMarketingCloud();

              // WhatsApp integration
              const whatsappMessage = `Hi! I'm interested in Unsecured Business Loan. Name: ${formData.first_name}, Mobile: ${formData.mobile_number}, Email: ${formData.email}, Loan Amount: ${formData.loan_amount}`;
              const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;

            toast.success("Loan Application added successfully");
              toast.success("Form submitted successfully!", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              style: { marginTop: "60px" },
            });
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
    { value: "proprietorship_firm", label: "Proprietorship Firm" },
    {
      value: "partnership_firm_llp",
      label: "Partnership Firm/Limited Liability Partnership Firm",
    },
    { value: "trust", label: "Trust" },

    {
      value: "company",
      label: "Company",
    },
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
    { value: "upto 1 year", label: "Up to 1 year" },
    { value: "1-3 year", label: "1-3 year" },
    { value: "3-5 year", label: "3-5 year" },
    { value: "5 year and Above", label: "5 years and above" },
  ];
  const turnoverValue = [
    { value: "less than 20lakh", label: "Less than 20 Lakh" },
    { value: "20lakh - 50lakh", label: "20 Lakh to 50 Lakh" },
    { value: "50lakh - 1cr", label: "50 Lakh to 1 Cr" },
    { value: "1-5 cr", label: "1 Cr to 5 Cr" },
    { value: "5 cr and above", label: "5 Cr and Above" },
  ];
  const optionsMap = {
    proprietorship_firm: [
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By The Govt. Authorities",
      },
      {
        value: "Sales And Income Tax Returns",
        label: "Sales And Income Tax Returns",
      },
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
    ],
    trust: [
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
      { value: "Trust Deed", label: "Trust Deed" },
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By The Govt. Authorities",
      },
    ],
    partnership_firm_llp: [
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By Govt. Authorities",
      },
      { value: "Partnership Deed", label: "Partnership Deed" },
      {
        value: "Sales And Income Tax Returns",
        label: "Sales And Income Tax Returns",
      },
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
    ],
    company: [
      {
        value: "Certificate Of Incorporation",
        label: "Certificate Of Incorporation",
      },
      {
        value: "Memorandum & Articles Of Association",
        label: "Memorandum & Articles Of Association",
      },
      { value: "Business Pan Card", label: "Business Pan Card" },
    ],
  };
  const handleConstitutionChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      constitution: value,
      ownership_proof: "",
    }));
    setOwnershipOptions(optionsMap[value] || []);
  };
  const gstPortal = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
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
        const { requestOtp } = await import("@/src/services/otpService");
        const payload = await requestOtp(mobile, "unsecured_business_loan");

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
      const { verifyOtp } = await import("@/src/services/otpService");
      const result = await verifyOtp(otpToken, trimmedOtp, currentMobile, "unsecured_business_loan");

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

  return (
      <div className="pt-[65px]">
        {/* Mobile Layout */}
        <div className="block md:hidden">
          {/* Mobile Banner - Top */}
          <div className="w-full relative pt-12">
          <img
            src={VyaparLoanApply2.src}
              className="w-full h-auto object-contain" 
              alt="Unsecured Business Loan Banner Mobile"
          />
            {/* Text positioned on top of banner - mobile */}
            <div className="absolute top-36 left-0 w-[47%] h-full flex items-start justify-start pl-8 pt-0">
              <div className="text-white text-left">
                <p className="text-sm md:text-base font-medium mb-2">
                  Ambit Finvest is a RBI registered NBFC
                </p>
                <p className="text-xl md:text-2xl font-extrabold">
                  Get a Business<br />
                  <span className="whitespace-nowrap">loan upto 50 lakh</span>
                </p>
              </div>
            </div>
        </div>

          {/* Mobile Form - In Between */}
          <div className="px-4 py-6">
            <div className="form-container bg-white rounded-lg p-4 mt-8">
              {page == 1 && (
              <>
                <h1 className="uppercase text-md font-semibold text-center my-1">
                  Unsecured Business Loan (Udyam Loan)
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
                      label="Name"
                      type="text"
                      name="first_name"
                          placeholder="Name*"
                      value={formData.first_name}
                      onChange={InputValue}
                      onInput={preventInput}
                    />
                        <p className="error absolute text-[10px]">{inputError.first_name}</p>
                  </div>
                  <div className="relative">
                    <SimpleInput
                      label="Mobile"
                      type="number"
                      name="mobile_number"
                          placeholder="Mobile Number*"
                      value={formData.mobile_number}
                      onChange={InputValue}
                    />
                        <p className="error absolute text-[10px]">{inputError.mobile_number}</p>
                  </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative">
                        <EnhancedDatePicker
                          name="dob"
                          placeholder="DD/MM/YYYY"
                          value={formData.dob}
                          onChange={handleDateChange}
                          label=""
                        />
                        <p className="error absolute text-[10px]">{inputError.dob}</p>
                      </div>
                      <div className="relative mt-4">
                    <SimpleInput
                      label="One Time Password"
                      type="text"
                      name="OTP"
                          placeholder="Enter 6-digit OTP*"
                      value={enteredOtp}
                      onChange={(e) => updateEnteredOtp(e.target.value)}
                      maxLength={6}
                    />
                    <p className="error absolute text-[10px]"></p>
                  </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7 mt-4">
                    <SimpleInput
                      label="Email"
                      type="email"
                      name="email"
                          placeholder="Email*"
                      value={formData.email}
                      onChange={InputValue}
                    />
                        <p className="error absolute text-[10px]">{inputError.email}</p>
                  </div>
                      <div className="relative">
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
                        <p className="error absolute text-[10px]">{inputError.city_name}</p>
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
                        <p className="error absolute text-[10px]">{inputError.state_name}</p>
                  </div>
          </div>

                    <div className="flex-item">
                      <div className="relative mb-7 mt-4">
                    <SimpleInput
                      label="Loan Amount"
                          type="text"
                      name="loan_amount"
                          placeholder="Enter Loan Amount*"
                      value={formData.loan_amount}
                      onChange={InputValue}
                    />
                    <p className="error absolute text-[10px]">
                      {inputError.loan_amount}
                    </p>
                  </div>
                      <div className="relative">
                    <SelectionInput
                      label="Proof Of Business Ownership Proof"
                          type="text"
                      options={ownershipOptions}
                          name="ownership_proof"
                          placeholder="Ownership Proof*"
                      value={formData.ownership_proof}
                      onChange={InputValue}
                    />
                    <p className="error absolute text-[10px]">
                      {inputError.ownership_proof}
                    </p>
                  </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7 mt-4">
                    <SelectionInput
                          label="Select Constitution"
                          type="text"
                          options={entityOptions}
                          name="constitution"
                          placeholder="Select Constitution*"
                          value={formData.constitution}
                          onChange={handleConstitutionChange}
                        />
                        <p className="error absolute text-[10px]">{inputError.constitution}</p>
                      </div>
                      <div className="relative">
                        <SelectionInput
                          label="No of Years in Business"
                      type="number"
                      name="number_of_years_in_business"
                      options={numbers}
                          placeholder="Years in Business*"
                      value={formData.number_of_years_in_business}
                      onChange={InputValue}
                    />
                        <p className="error absolute text-[10px]">{inputError.number_of_years_in_business}</p>
                  </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7 mt-4">
                    <SelectionInput
                          label="Business Annual Turnover"
                          type="number"
                          name="business_annual_turnover"
                          options={turnoverValue}
                          placeholder="Business Annual Turnover*"
                          value={formData.business_annual_turnover}
                      onChange={InputValue}
                    />
                        <p className="error absolute text-[10px]">
                          {inputError.business_annual_turnover}
                        </p>
                      </div>
                    </div>

                    <div className="flex-item">
                      <div className="relative mb-7 mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Is Your Business Registered On the GST Portal?*
                    </label>
                        <div className="flex gap-4">
                          <label className="flex items-center">
                          <input
                            type="radio"
                              name="is_gst_registered"
                              value="Yes"
                              checked={formData.is_gst_registered === "Yes"}
                              onChange={InputValue}
                              className="mr-2"
                            />
                            Yes
                        </label>
                          <label className="flex items-center">
                          <input
                            type="radio"
                            name="is_gst_registered"
                              value="No"
                              checked={formData.is_gst_registered === "No"}
                              onChange={InputValue}
                              className="mr-2"
                            />
                            No
                        </label>
                    </div>
                        <p className="error absolute text-[10px]">{inputError.is_gst_registered}</p>
                  </div>
                    </div>
                  </form>
                </>
              )}
              {page == 2 && (
                <>
                  <h1 className="uppercase text-2xl font-bold text-center my-4">
                  Unsecured Business Loan (Udyam Loan)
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
              <>
                <div className="flex items-start gap-2 mb-3">
                  <input
                    type="checkbox"
                    id="terms1-mobile"
                    checked={formData.terms_and_conditions}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        terms_and_conditions: e.target.checked,
                      })
                    }
                    className="mt-1"
                  />
                  <label htmlFor="terms1-mobile" className="text-sm text-gray-700">
                    I agree to{" "}
                    <span
                      className="text-red-600 cursor-pointer underline"
                      onClick={() => setOpenModal(true)}
                    >
                      Terms and Conditions
                    </span>{" "}
                    and authorize Ambit Finvest to contact me.
                  </label>
                </div>
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms2-mobile"
                    checked={formData.privacy_policy}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        privacy_policy: e.target.checked,
                      })
                    }
                    className="mt-1"
                  />
                  <label htmlFor="terms2-mobile" className="text-sm text-gray-700">
                    I agree to receive communications and authorize Ambit Finvest to contact me through SMS, Mail and Whatsapp.
                  </label>
                </div>
              </>

              <div className="flex justify-center">
                <div className="submit" onClick={handleSubmit}>
                  Submit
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
                src={VyaparLoanApply.src} 
                className="w-full h-auto object-contain" 
                alt="Unsecured Business Loan Banner Desktop"
              />
              {/* Text positioned on top of banner - left side */}
              <div className="absolute top-0 left-0 w-[47%] h-full flex items-start justify-start pl-8 pt-56">
                <div className="text-white">
                  <p className="text-lg md:text-xl font-medium mb-3">
                    Ambit Finvest is a RBI registered NBFC
                  </p>
                  <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold">
                    Get a Business<br />
                    <span className="whitespace-nowrap">loan upto 50 lakh</span>
                  </p>
                </div>
              </div>
              {/* Form positioned on top of banner - right side */}
              <div className="absolute top-0 right-0 w-[47%] h-full flex items-start justify-end pr-4 pt-12">
                <div className="form-container bg-white rounded-lg p-4">
                  {page == 1 && (
                    <>
                      <h1 className="uppercase text-md font-semibold text-center my-1">
                        Unsecured Business Loan (Udyam Loan)
                      </h1>
                      <form className="flex-container">
                        <div className="flex-item">
                          <div className="relative mb-7">
                            <SimpleInput
                              label="Name"
                              type="text"
                              name="first_name"
                              placeholder="Name*"
                              value={formData.first_name}
                              onChange={InputValue}
                              onInput={preventInput}
                            />
                            <p className="error absolute text-[10px]">{inputError.first_name}</p>
                          </div>
                          <div className="relative">
                            <SimpleInput
                              label="Mobile"
                              type="number"
                              name="mobile_number"
                              placeholder="Mobile Number*"
                              value={formData.mobile_number}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">{inputError.mobile_number}</p>
                          </div>
                          </div>

                        <div className="flex-item">
                          <div className="relative">
                        <EnhancedDatePicker
                          name="dob"
                          placeholder="DD/MM/YYYY"
                          value={formData.dob}
                          onChange={handleDateChange}
                          label=""
                        />
                            <p className="error absolute text-[10px]">{inputError.dob}</p>
                          </div>
                          <div className="relative mt-10">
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
                          </div>

                        <div className="flex-item">
                          <div className="relative mb-7 mt-4">
                            <SimpleInput
                              label="Email"
                              type="email"
                              name="email"
                              placeholder="Email*"
                              value={formData.email}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">{inputError.email}</p>
                          </div>
                          <div className="relative">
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
                            <p className="error absolute text-[10px]">{inputError.city_name}</p>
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
                            <p className="error absolute text-[10px]">{inputError.state_name}</p>
                          </div>
                        </div>

                        <div className="flex-item">
                          <div className="relative mb-7 mt-4">
                            <SimpleInput
                              label="Loan Amount"
                              type="text"
                              name="loan_amount"
                              placeholder="Enter Loan Amount*"
                              value={formData.loan_amount}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">
                              {inputError.loan_amount}
                            </p>
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="Proof Of Business Ownership Proof"
                              type="text"
                              options={ownershipOptions}
                              name="ownership_proof"
                              placeholder="Ownership Proof*"
                              value={formData.ownership_proof}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">
                              {inputError.ownership_proof}
                            </p>
                          </div>
                        </div>

                        <div className="flex-item">
                          <div className="relative mb-7 mt-4">
                            <SelectionInput
                              label="Select Constitution"
                              type="text"
                              options={entityOptions}
                              name="constitution"
                              placeholder="Select Constitution*"
                              value={formData.constitution}
                              onChange={handleConstitutionChange}
                            />
                            <p className="error absolute text-[10px]">{inputError.constitution}</p>
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="No of Years in Business"
                              type="number"
                              name="number_of_years_in_business"
                              options={numbers}
                              placeholder="Years in Business*"
                              value={formData.number_of_years_in_business}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">{inputError.number_of_years_in_business}</p>
                          </div>
                        </div>

                        <div className="flex-item">
                          <div className="relative mb-7 mt-4">
                            <SelectionInput
                              label="Business Annual Turnover"
                              type="number"
                              name="business_annual_turnover"
                              options={turnoverValue}
                              placeholder="Business Annual Turnover*"
                              value={formData.business_annual_turnover}
                              onChange={InputValue}
                            />
                            <p className="error absolute text-[10px]">
                              {inputError.business_annual_turnover}
                            </p>
                          </div>
                        </div>

                        <div className="flex-item">
                          <div className="relative mb-7 mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Is Your Business Registered On the GST Portal?*
                            </label>
                            <div className="flex gap-4">
                              <label className="flex items-center">
                                <input
                                  type="radio"
                                  name="is_gst_registered"
                                  value="Yes"
                                  checked={formData.is_gst_registered === "Yes"}
                                  onChange={InputValue}
                                  className="mr-2"
                                />
                                Yes
                              </label>
                              <label className="flex items-center">
                                <input
                                  type="radio"
                                  name="is_gst_registered"
                                  value="No"
                                  checked={formData.is_gst_registered === "No"}
                                  onChange={InputValue}
                                  className="mr-2"
                                />
                                No
                              </label>
                            </div>
                            <p className="error absolute text-[10px]">{inputError.is_gst_registered}</p>
                          </div>
                        </div>
                      </form>
                    </>
                  )}
                  {page == 2 && (
                    <>
                      <h1 className="uppercase text-2xl font-bold text-center my-4">
                        Unsecured Business Loan (Udyam Loan)
                      </h1>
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
                  {/* Terms and Conditions - Desktop */}
                  <div className="mt-4">
                    <div className="flex items-start gap-2 mb-3">
                      <input
                        type="checkbox"
                        id="terms1-desktop"
                        checked={formData.terms_and_conditions}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            terms_and_conditions: e.target.checked,
                          })
                        }
                        className="mt-1"
                      />
                      <label htmlFor="terms1-desktop" className="text-sm text-gray-700">
                        I agree to{" "}
                        <span
                          className="text-red-600 cursor-pointer underline"
                          onClick={() => setOpenModal(true)}
                        >
                          Terms and Conditions
                        </span>{" "}
                        and authorize Ambit Finvest to contact me.
                      </label>
                    </div>
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="terms2-desktop"
                        checked={formData.privacy_policy}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            privacy_policy: e.target.checked,
                          })
                        }
                        className="mt-1"
                      />
                      <label htmlFor="terms2-desktop" className="text-sm text-gray-700">
                        I agree to receive communications and authorize Ambit Finvest to contact me through SMS, Mail and Whatsapp.
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="submit" onClick={handleSubmit}>
                  Submit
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
            affiliated partners to download my &#39;Know Your Customer&#39;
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
            I/ We declare that I/ We have not made any payment in cash, bearer&#39;s
            cheques and/ or by any other mode along with or in connection with
            this Application Form to the person collecting my/our Application
            Form. I/ We shall not hold the Company&#39;s employees/ representatives/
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

      {/* Tracking Scripts */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `,
        }}
      />
      
      <Script
        id="clarity"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "YOUR_CLARITY_ID");
          `,
        }}
        onLoad={() => {
          // Ensure clarity is available after script loads
          if (typeof window !== "undefined" && window.clarity) {
            console.log("Clarity loaded successfully");
          }
        }}
      />
      
    </div>
  );
};

export default Udyam;
