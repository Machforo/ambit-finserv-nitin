"use client";
import React, { useEffect, useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import SelectionInput from "@/src/components/SelectionInput";
import EnhancedDatePicker from "@/src/components/EnhancedDatePicker/EnhancedDatePicker";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import VyaparLoanApply from "@/src/assets/images/document-upload/secure-bussiness-loan-web.jpg";
import VyaparLoanApply2 from "@/src/assets/images/document-upload/vypar-mobile.png";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";

const trackClarityEvent = (eventName, additionalData = {}) => {
  if (typeof window !== 'undefined' && window.clarity) {
    window.clarity("event", eventName);
    // Add custom tags for better segmentation
    Object.entries(additionalData).forEach(([key, value]) => {
      if (value) {
        window.clarity("set", key, value);
      }
    });
  }
};

const Vyapar = ({ setNextClicked, prefilledData }) => {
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
    is_gst_registered: "",
    loan_type: "Vyapar Loan",
  });

  useEffect(() => {
    // Check if page has been reloaded by looking for URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const hasReloaded = urlParams.get('reloaded');
    
    if (!hasReloaded) {
      // Add reload parameter and reload the page
      const newUrl = new URL(window.location);
      newUrl.searchParams.set('reloaded', 'true');
      window.location.href = newUrl.toString();
    }
  }, []);

  useEffect(() => {
    if (prefilledData) {
      setFormData((prev) => ({
        ...prev,
        ...prefilledData, // Merge prefilled data into the formData state
      }));
    }
    
    // Track page load and form initialization
    if (typeof window !== 'undefined' && window.clarity) {
      trackClarityEvent("loanFormPageLoaded", {
        loanType: "secured-business-loan",
        hasPrefilledData: !!prefilledData
      });
    }
  }, [prefilledData]);

  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source") || " ";
  const medium = searchParams.get("utm_medium") || " ";
  const campaign = searchParams.get("utm_campaign") || " ";
  // const { postQuery, loading: addFormLoading } = usePostQuery();
  const { postQuery, loading, setLoading } = usePostQuery();
  const [otp, setOtp] = useState();
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [isOpenModal, setOpenModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Function to send data to Marketing Cloud via our API route
  const sendToMarketingCloud = async (formData) => {
    try {
      console.log("Starting Marketing Cloud API call...");
      console.log("Form data received:", formData);
      
      // Split first_name into firstName and lastName for Marketing Cloud API
      const nameParts = formData.first_name.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      // Add +91 prefix to mobile number for Marketing Cloud API
      const formattedMobile = `+91${formData.mobile_number}`;
      
      const payload = {
        formData: {
          ...formData,
          firstName,
          lastName,
          mobile_number: formattedMobile,
          otp: enteredOtp,
          eligibility: "No", // Default eligibility as requested
          utm_source: source,
          utm_medium: medium,
          utm_campaign: campaign,
        },
      };
      
      console.log("Marketing Cloud payload:", payload);
      
      const response = await fetch("/api/marketing-cloud", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("Marketing Cloud API response status:", response.status);
      console.log("Marketing Cloud API response headers:", response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Marketing Cloud API error response:", errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log("Marketing Cloud API success response:", result);
      return result;
    } catch (error) {
      console.error("Error sending data to Marketing Cloud:", error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      return { success: false, error: error.message };
    }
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
      width: "800px",
      height: "400px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

  const [selectedDate, setSelectedDate] = useState();
  const [ownershipOptions, setOwnershipOptions] = useState([]);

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
  });
  const [isSubmitClicked, setIsSubmitClicked] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);
  // Add state for checkboxes
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedComms, setAgreedComms] = useState(false);

  const InputValue = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    // Track form field interactions
    if (e.target.name === 'first_name' && e.target.value.length > 0) {
      trackClarityEvent("formFieldFilled", { fieldName: "name", loanType: "secured-business-loan" });
    }
    if (e.target.name === 'mobile_number' && e.target.value.length === 10) {
      trackClarityEvent("mobileNumberEntered", { loanType: "secured-business-loan" });
    }
    if (e.target.name === 'loan_amount' && e.target.value.length > 0) {
      trackClarityEvent("loanAmountEntered", { 
        loanType: "secured-business-loan",
        loanAmount: e.target.value 
      });
    }
  };

  const preventInput = (e) => {
    if (e.target.name === "first_name") {
      const newValue = e.target.value.replace(/\d/g, "");
      e.target.value = newValue;
    }
    if (e.target.name === "pin_code") {
      const newValue = e.target.value.slice(0, 6);
      e.target.value = newValue;
    }
    if (e.target.name === "loan_amount") {
      // Allow only numbers and decimal point, remove other characters
      const newValue = e.target.value.replace(/[^\d.]/g, "");
      // Ensure only one decimal point
      const parts = newValue.split(".");
      if (parts.length > 2) {
        e.target.value = parts[0] + "." + parts.slice(1).join("");
      } else {
        // Check if the amount exceeds 3 crore (30,000,000)
        const numValue = parseFloat(newValue);
        if (!isNaN(numValue) && numValue > 30000000) {
          // Limit to 3 crore
          e.target.value = "30000000";
        } else {
          e.target.value = newValue;
        }
      }
    }
  };
  const handleDateChange = (event) => {
    setFormData({ ...formData, dob: event.target.value });
    setSelectedDate(event.target.value);
  };
  const validate = () => {
    const errors = {};

    if (!formData.first_name.trim()) {
      errors.first_name = "Name is required";
    }

    if (!formData?.dob) {
      errors.dob = "Date of Birth is required";
    } else {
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
    }

    if (!formData.mobile_number.trim()) {
      errors.mobile_number = "Mobile Number is required";
    } else if (!isValidMobile(formData.mobile_number)) {
      errors.mobile_number = "Invalid Mobile Number";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      errors.email = "Invalid Email";
    }

    if (!formData.pin_code.trim()) {
      errors.pin_code = "Pin-Code is required";
    } else if (!isValidPin(formData.pin_code)) {
      errors.pin_code = "Invalid pin code";
    }

    if (!formData.city_name.trim()) {
      errors.city_name = "City is required";
    } else if (formData.city_name.trim().length < 2) {
      errors.city_name = "Complete City Name is required";
    }

    if (!formData.state_name.trim()) {
      errors.state_name = "State is required";
    }
    if (!formData.loan_amount.trim()) {
      errors.loan_amount = "Loan Amount is required";
    } else if (!isValidLoanAmount(formData.loan_amount)) {
      errors.loan_amount =
        "Loan amount should be between ₹2,00,000 and ₹3,00,00,000";
    }
    if (!formData.constitution.trim()) {
      errors.constitution = "Constitution is required";
    }
    if (!formData.ownership_proof.trim()) {
      errors.ownership_proof = "Ownership Proof is required";
    }
    if (!formData.number_of_years_in_business.trim()) {
      errors.number_of_years_in_business = "Years in Business is required";
    }
    if (!formData.business_annual_turnover.trim()) {
      errors.business_annual_turnover = "Business Annual Turnover is required";
    }
    if (!formData.is_gst_registered) {
      errors.is_gst_registered = "GST Registration is required";
    }

    setInputError(errors);
    return Object.keys(errors).length === 0;
  };
  const verify = () => {
    const errors = {};
    if (
      Number(formData.number_of_years_in_business) > 20 ||
      Number(formData.number_of_years_in_business) < 1
    ) {
      errors.number_of_years_in_business =
        "Number of years in business should be between 1 to 20";
    }

    setInputError(errors);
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

  const isValidLoanAmount = (amount) => {
    // Remove any non-digit characters except decimal point
    const cleanAmount = amount.toString().replace(/[^\d.]/g, "");
    const numAmount = parseFloat(cleanAmount);

    // Check if it's a valid number
    if (isNaN(numAmount)) {
      return false;
    }

    // Check minimum and maximum loan amounts (in rupees)
    const minAmount = 200000; // 2,00,000 rupees (2 lakh)
    const maxAmount = 30000000; // 3,00,00,000 rupees (3 crore)

    return numAmount >= minAmount && numAmount <= maxAmount;
  };
  const router = useRouter();

  const scrollToFirstError = () => {
    // Find the first field with an error
    const errorFields = Object.keys(inputError).filter(
      (key) => inputError[key]
    );
    if (errorFields.length > 0) {
      const firstErrorField = errorFields[0];
      const errorElement = document.querySelector(
        `[name="${firstErrorField}"]`
      );
      if (errorElement) {
        // Enhanced smooth scrolling with fallback
        try {
          errorElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
            inline: "nearest",
          });
        } catch (error) {
          // Fallback for browsers that don't support smooth scrolling
          errorElement.scrollIntoView();
        }

        // Add a small delay before focusing to ensure scroll completes
        setTimeout(() => {
          errorElement.focus();
        }, 300);
      }
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value;
    setEnteredOtp(value);

    // Auto-verify when 4 digits are entered
    if (value.length === 4) {
      if (value == otp) {
        setOtpVerification(true);
        toast.success("OTP Verified Successfully!");
        // Track successful OTP verification
        trackClarityEvent("otpVerified", { 
          loanType: "secured-business-loan",
          mobileNumber: formData.mobile_number 
        });
      } else {
        setOtpVerification(false);
        toast.error("Invalid OTP. Please try again.");
        // Track failed OTP verification
        trackClarityEvent("otpVerificationFailed", { 
          loanType: "secured-business-loan",
          mobileNumber: formData.mobile_number 
        });
      }
    } else {
      setOtpVerification(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitClicked(true);

    // Track form submission attempt
    trackClarityEvent("loanFormSubmissionAttempted", {
      loanType: "secured-business-loan",
      formStage: "initial-validation",
    });

    // Check if both checkboxes are checked
    if (!agreedTerms || !agreedComms) {
      toast.error(
        "Please agree to the Terms and Conditions and Communications."
      );
      // Track validation failure
      trackClarityEvent("formValidationFailed", {
        loanType: "secured-business-loan",
        failureReason: "terms-not-agreed"
      });
      return;
    }

    if (validate()) {
      if (otpVerification) {
        if (verify()) {
          setSubmitting(true); // Set submitting to true when submission starts
          const uniqueID = Math.floor(1000 + Math.random() * 9000).toString();

          // Set cookie manually (expires in 1 year)
          const expirationDate = new Date(
            Date.now() + 365 * 24 * 60 * 60 * 1000
          ).toUTCString();
          document.cookie = `uniqueID=${uniqueID}; expires=${expirationDate}; path=/`;

          postQuery({
            url: apiUrls?.loanApplications?.addLoanApplications,
            postData: {
              uniqueID,
              ...formData,
              utm_source: source,
              utm_medium: medium,
              utm_campaign: campaign,
            },
            onSuccess: async () => {
              localStorage.setItem("thankyou", "form");
              toast.success("Loan Application added successfully");

              // Track successful loan application submission
              trackClarityEvent("loanApplicationSubmitted", {
                loanType: "secured-business-loan",
                loanAmount: formData.loan_amount,
                businessType: formData.constitution,
                businessAge: formData.number_of_years_in_business,
                turnover: formData.business_annual_turnover,
                gstRegistered: formData.is_gst_registered,
                utmSource: source,
                utmMedium: medium,
                utmCampaign: campaign,
              });

              // Upgrade session for recording priority
              if (typeof window !== 'undefined' && window.clarity) {
                window.clarity("upgrade", "loan application submitted");
              }

              // Marketing Cloud API integration
              try {
                console.log("Starting Marketing Cloud API integration...");

                // Send data to Marketing Cloud via our API route
                const marketingCloudResponse = await sendToMarketingCloud(
                  formData
                );
                if (marketingCloudResponse && marketingCloudResponse.success) {
                  console.log(
                    "Data sent to Marketing Cloud successfully:",
                    marketingCloudResponse
                  );
                  toast.success("Data synced with Marketing Cloud");
                } else {
                  console.error(
                    "Marketing Cloud API failed:",
                    marketingCloudResponse?.error || "Unknown error"
                  );
                  toast.error(`Failed to sync with Marketing Cloud: ${marketingCloudResponse?.error || "Unknown error"}`);
                }
              } catch (error) {
                console.error("Error in Marketing Cloud integration:", error);
                toast.error(`Error syncing with Marketing Cloud: ${error.message}`);
              }
              // Facebook Conversion API call
              try {
                const eventData = [
                  {
                    event_name: "Lead",
                    event_time: Math.floor(Date.now() / 1000),
                    user_data: {
                      em: [formData.email ? formData.email.toLowerCase() : ""],
                      ph: [
                        formData.mobile_number ? formData.mobile_number : "",
                      ],
                      client_ip_address: "",
                      client_user_agent: navigator.userAgent,
                      fbc: "",
                      fbp: "",
                    },
                    custom_data: {
                      currency: "INR",
                      value: parseFloat(formData.loan_amount) || 0,
                      content_name: "Secured Business Loan Application",
                      content_category: "Business Loan",
                      content_type: "form_submit",
                    },
                    event_source_url: window.location.href,
                    action_source: "website",
                  },
                ];

                const formDataForFB = new FormData();
                formDataForFB.append("data", JSON.stringify(eventData));
                formDataForFB.append(
                  "access_token",
                  "EAAM3rU8tSXABPJZBLv0JysPizq53SACzdWQPgtasQkyXENZAEGD9NbUSNXpcCsGAzzJNRyPeKXyp8GV43TsKmJJ9P1K6x0Ax7SlcYeWHHGqH1vxFnNEi8WcGfZCOgLvjW1dxlDekXRCuyGbkPRzA1ixui2lZB8mSsWKl2x1Wspo6gBSfIbIzHybCFj7iep168wZDZD"
                );

                const fbResponse = await fetch(
                  "https://graph.facebook.com/v23.0/500942765698315/events",
                  {
                    method: "POST",
                    body: formDataForFB,
                  }
                );

                if (fbResponse.ok) {
                  console.log("Facebook Conversion API call successful");
                } else {
                  console.error(
                    "Facebook Conversion API call failed:",
                    await fbResponse.text()
                  );
                }
              } catch (error) {
                console.error("Error calling Facebook Conversion API:", error);
              }
              // toast.success("Request submitted successfully!", {
              //   position: "top-right",
              //   autoClose: 3000,
              //   hideProgressBar: false,
              //   closeOnClick: true,
              //   pauseOnHover: true,
              //   draggable: true,
              //   progress: undefined,
              //   style: { marginTop: "60px" },
              // });

              // Make the API call to send the WhatsApp message
              try {
                const response = await axios.post(
                  "/api/unified/v2/send",
                  {
                    mobile_number: formData.mobile_number,
                  },
                  {
                    headers: {
                      "Content-Type": "application/json",
                    },
                  }
                );

                if (response?.data?.success) {
                  // WhatsApp message sent successfully
                  // toast.success("WhatsApp message sent successfully!", { ... });
                } else {
                  console.error(
                    "Failed to send WhatsApp message:",
                    response?.data?.error || response.statusText
                  );
                  toast.error("Failed to send WhatsApp message.", {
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
              } catch (error) {
                console.error("Error sending WhatsApp message:", error);
                // toast.error(
                //   "Error sending WhatsApp message. Please try again.",
                //   {
                //     position: "top-right",
                //     autoClose: 3000,
                //     hideProgressBar: false,
                //     closeOnClick: true,
                //     pauseOnHover: true,
                //     draggable: true,
                //     progress: undefined,
                //     style: { marginTop: "60px" },
                //   }
                // );
              }

              // router.push("/apply/secured-business-loan/document-upload");
              router.push("/thank-you?type=secured-business-loan");
              // router.push(
              //   `/apply/secured-business-loan/document-upload?constitution=${formData.constitution}&ownershipProof=${formData.ownership_proof}`
              // );
            },
            onFail: (error) => {
              console.log(error, "seterrorlog");
              // router.push("/apply/loan-already-exists");

              // toast.error("Loan application already exists", {
              //   position: "top-right",
              //   autoClose: 3000,
              //   hideProgressBar: false,
              //   closeOnClick: true,
              //   pauseOnHover: true,
              //   draggable: true,
              //   progress: undefined,
              //   style: { marginTop: "60px" },
              // });
            },
          });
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
    } else {
      // Validation failed, scroll to first error
      setTimeout(() => {
        scrollToFirstError();
      }, 100);
      
      // Track form validation failure
      trackClarityEvent("formValidationFailed", {
        loanType: "secured-business-loan",
        failureReason: "field-validation",
        errorFields: Object.keys(inputError).filter(key => inputError[key])
      });
    }
    setSubmitting(false); // Reset submitting to false after submission
  };

  // Helper to check if all required fields are filled and valid, including OTP
  const isFormValid = () => {
    const requiredFields = [
      "first_name",
      "email",
      "dob",
      "mobile_number",
      "pin_code",
      "city_name",
      "state_name",
      "loan_amount",
      "constitution",
      "number_of_years_in_business",
      "business_annual_turnover",
      "ownership_proof",
      "is_gst_registered",
    ];
    for (const field of requiredFields) {
      if (!formData[field] || formData[field].toString().trim() === "") {
        return false;
      }
    }
    // OTP must be entered and verified
    if (
      !enteredOtp ||
      enteredOtp.toString().trim() === "" ||
      !otpVerification
    ) {
      return false;
    }
    // Both checkboxes must be checked
    if (!agreedTerms || !agreedComms) {
      return false;
    }
    // Check if there are any input errors
    if (Object.values(inputError).some((err) => err)) {
      return false;
    }
    return true;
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

  useEffect(() => {
    const sendOtp = async () => {
      if (
        isValidMobile(formData.mobile_number) &&
        !otpSent &&
        formData.mobile_number.length === 10
      ) {
        try {

          const generatedOtp = Math.floor(1000 + Math.random() * 9000);
          setOtp(generatedOtp);

          const url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${formData.mobile_number}&from=AMBITF&text=DO NOT SHARE! Your one time password to apply for business loan with Ambit Finvest is ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;

          try {
            const response = await axios.get(url);
            setOtpSent(true);
          } catch (error) {
            console.error("Error sending SMS:", error);
          } finally {
            setOtpSent(true); // Always enable OTP field regardless of SMS API success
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

          // postQuery({
          //   url: apiUrls?.loanApplications?.checkLoanApplications,
          //   postData: { mobile_number: formData.mobile_number },
          //   onSuccess: (response) => {
          //     const expirationDate = new Date(
          //       Date.now() + 365 * 24 * 60 * 60 * 1000
          //     ).toUTCString();
          //     document.cookie = `uniqueID=${response.data}; expires=${expirationDate}; path=/`;
          //     toast.success("Loan application already exists");
          //   },
          //   onFail: async (error) => {
          //     console.log(error, "seterrorlog");

          //     const generatedOtp = Math.floor(1000 + Math.random() * 9000);
          //     setOtp(generatedOtp);

          //     const url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${formData.mobile_number}&from=AMBITF&text=DO NOT SHARE! Your one time password to apply for business loan with Ambit Finvest is ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;

          //     try {
          //       const response = await axios.get(url);
          //       setOtpSent(true);
          //     } catch (error) {
          //       console.error("Error sending SMS:", error);
          //     } finally {
          //       setOtpSent(true); 
          //       toast.success("OTP Sent Successfully!", {
          //         position: "top-right",
          //         autoClose: 3000,
          //         hideProgressBar: false,
          //         closeOnClick: true,
          //         pauseOnHover: true,
          //         draggable: true,
          //         progress: undefined,
          //         style: { marginTop: "60px" },
          //       });
          //     }
          //   },
          // });
        } catch (error) {
          console.error("Error sending OTP:", error);
          toast.error("Error sending OTP. Please try again.", {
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
      }
    };

    sendOtp();
  }, [formData.mobile_number]); // Trigger when mobile number changes

  return (
    <>
      <Script
        id="clarity-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/n0hku8zp6e";
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "n0hku8zp6e");
            
            // Initialize Clarity with custom settings
            window.addEventListener('load', function() {
              if (typeof window.clarity !== 'undefined') {
                // Set custom tags for this page
                window.clarity("set", "pageType", "loan-application");
                window.clarity("set", "loanType", "secured-business-loan");
                window.clarity("set", "formType", "business-loan");
              }
            });
          `,
        }}
      />

      <Script
        id="hotjar-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:6481444,hjsv:6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `,
        }}
      />
      <div className="pt-[65px] md:pt-[75px] lg:pt-[85px] xl:pt-[65px] showHeader">
        <div className="xl:flex w-screen relative flex-col justify-end items-end">
          <div className="absolute top-0 left-0 w-full hidden xl:block h-full z-0 ">
            <img
              src={VyaparLoanApply.src}
              className="h-full object-cover hidden xl:block w-full object-left-bottom"
            />
          </div>
          <div className=" w-full xl:hidden block h-[280px] md:h-[500px] z-0 ">
            <img
              src={VyaparLoanApply2.src}
              className="h-full w-full object-contain object-left xl:hidden block"
            />
          </div>

          <div className="pt-8 md:pt-10 z-10 xl:max-w-[45%] xl:mr-10">
            <div className="">
              <div className="w-[100%] py-[10px] px-[25px] rounded-[20px] border-solid border-[#ccc] shadow-lg my-[20px] bg-white">
                <h1 className="uppercase text-md font-semibold text-center my-1">
                  Secured Business Loan (Vyapar Loan)
                </h1>
                <h2 className="uppercase text-sm font-normal text-[#000] mb-2 whitespace-nowrap text-center">
                  <span className="text-[#000] font-normal">
                    Loan Application Form
                  </span>
                </h2>

                <div className="">
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-center w-full px-4 py-4">
                      {/* <div className="flex items-center space-x-2 w-full max-w-[80%]">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-semibold">
                          1
                        </div>
                        <span className="text-red-500 font-medium whitespace-nowrap">
                          Personal Information
                        </span>
                      </div>

                      <div className="flex w-full h-0.5 bg-red-300"></div>

                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center font-semibold">
                          2
                        </div>
                        <span className="text-gray-700 font-medium whitespace-nowrap">
                          Upload Document
                        </span>
                      </div>
                    </div> */}
                    </div>
                    <div
                      className={`transition-all duration-300 ease-in-out 
                 max-h-[2000px] opacity-100
                     overflow-hidden`}
                    >
                      <div className="px-6">
                        <form
                          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-5"
                          onSubmit={handleSubmit}
                        >
                          <div className="relative">
                            <SimpleInput
                              label="Name"
                              type="text"
                              name="first_name"
                              placeholder="Name"
                              value={formData.first_name}
                              onChange={InputValue}
                              onInput={preventInput}
                            />
                            {isSubmitClicked && inputError.first_name && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.first_name}
                              </p>
                            )}
                          </div>
                          <div className="relative !w-full">
                            <EnhancedDatePicker
                              value={selectedDate}
                              onChange={handleDateChange}
                              placeholder="Date of Birth"
                              error={isSubmitClicked ? inputError.dob : ""}
                              minAge={21}
                              maxAge={60}
                              label=""
                              forceMobile={true}
                            />
                          </div>
                          <div className="relative">
                            <SimpleInput
                              label="Mobile"
                              type="tel"
                              name="mobile_number"
                              placeholder="Mobile Number"
                              value={formData.mobile_number}
                              onChange={InputValue}
                            />
                            {isSubmitClicked && inputError.mobile_number && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.mobile_number}
                              </p>
                            )}
                            <p className="absolute text-[8px]">
                              (OTP for verification will be sent to this mobile
                              number)
                            </p>
                          </div>

                          <div className="relative">
                            <SimpleInput
                              label="OTP"
                              type="text"
                              name="OTP"
                              placeholder={"Enter OTP"}
                              value={enteredOtp}
                              onChange={handleOtpChange}
                              disabled={
                                !formData.mobile_number ||
                                formData.mobile_number.length !== 10
                              }
                              maxLength={4}
                            />
                            {(!formData.mobile_number ||
                              formData.mobile_number.length !== 10) && (
                              <p className="absolute text-[8px]">
                                Enter 10-digit Mobile Number First to Receive
                                OTP
                              </p>
                            )}
                            {otpSent && enteredOtp.length === 4 && (
                              <>
                                {otpVerification ? (
                                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white text-xs px-3 py-1 rounded-md flex items-center gap-1">
                                    <svg
                                      className="w-4 h-4"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                    Verified
                                  </div>
                                ) : (
                                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red-600 text-white text-xs px-3 py-1 rounded-md flex items-center gap-1">
                                    <svg
                                      className="w-4 h-4"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                    Invalid
                                  </div>
                                )}
                              </>
                            )}
                          </div>

                          <div className="relative">
                            <SimpleInput
                              label="Email"
                              type="email"
                              name="email"
                              placeholder="Email"
                              value={formData.email}
                              onChange={InputValue}
                            />
                            {isSubmitClicked && inputError.email && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.email}
                              </p>
                            )}
                          </div>
                          <div className="relative ">
                            <SimpleInput
                              label="Pin Code"
                              type="tel"
                              name="pin_code"
                              placeholder="Pin Code"
                              value={formData.pin_code}
                              onChange={InputValue}
                              onInput={preventInput}
                            />
                            {isSubmitClicked && inputError.pin_code && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.pin_code}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SimpleInput
                              label="City"
                              type="text"
                              name="city_name"
                              placeholder="City Name"
                              value={formData.city_name}
                              onChange={InputValue}
                              onInput={(e) => {
                                // Allow only letters and spaces
                                e.target.value = e.target.value.replace(
                                  /[^a-zA-Z\s]/g,
                                  ""
                                );
                              }}
                            />
                            {isSubmitClicked && inputError.city_name && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.city_name}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="State"
                              type="text"
                              options={indianStates}
                              name="state_name"
                              placeholder="State Name"
                              value={formData.state_name}
                              onChange={InputValue}
                            />
                            {isSubmitClicked && inputError.state_name && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.state_name}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SimpleInput
                              label="Loan Amount"
                              type="tel"
                              name="loan_amount"
                              placeholder="Enter Loan Amount"
                              value={formData.loan_amount}
                              onChange={InputValue}
                              onInput={preventInput}
                            />
                            {isSubmitClicked && inputError.loan_amount && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.loan_amount}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="Select Constitution"
                              type="select"
                              name="constitution"
                              options={entityOptions}
                              placeholder="Select Constitution"
                              value={formData.constitution} // Pre-filled value
                              onChange={handleConstitutionChange}
                            />
                            {isSubmitClicked && inputError.constitution && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.constitution}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="Proof Of Business Ownership Proof"
                              type="select"
                              name="ownership_proof"
                              options={ownershipOptions}
                              placeholder="Select Ownership Proof"
                              value={formData.ownership_proof}
                              onChange={InputValue}
                            />
                            {isSubmitClicked && inputError.ownership_proof && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.ownership_proof}
                              </p>
                            )}
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="No of Years in Business"
                              type="number"
                              name="number_of_years_in_business"
                              options={numbers}
                              placeholder="No of Years in Business"
                              value={formData.number_of_years_in_business}
                              onChange={InputValue}
                            />
                            {isSubmitClicked &&
                              inputError.number_of_years_in_business && (
                                <p className="error absolute text-[9px] text-red-500 mt-1">
                                  {inputError.number_of_years_in_business}
                                </p>
                              )}
                          </div>
                          <div className="relative">
                            <SelectionInput
                              label="Business Annual Turnover"
                              type="number"
                              name="business_annual_turnover"
                              options={turnoverValue}
                              placeholder="Business Annual Turnover"
                              value={formData.business_annual_turnover}
                              onChange={InputValue}
                            />
                            {isSubmitClicked &&
                              inputError.business_annual_turnover && (
                                <p className="error absolute text-[9px] text-red-500 mt-1">
                                  {inputError.business_annual_turnover}
                                </p>
                              )}
                          </div>
                          <div className="relative col-span-1 md:col-span-2">
                            <label className="block font-medium text-sm md:mb-2 mb-6 mt-4">
                              Is Your Business Registered On the GST Portal?
                            </label>
                            <div className="flex items-center gap-x-8 border-b pb-2 border-gray-400 mt-4">
                              {gstPortal.map((option) => (
                                <label
                                  key={option.value}
                                  className="flex items-center space-x-2"
                                >
                                  <input
                                    type="radio"
                                    name="is_gst_registered"
                                    value={option.value}
                                    checked={
                                      formData.is_gst_registered ===
                                      option.value
                                    }
                                    onChange={(e) => InputValue(e)}
                                    className="form-radio text-[#2c3e50]"
                                  />
                                  <span>{option.label}</span>
                                </label>
                              ))}
                              {isSubmitClicked &&
                                inputError.is_gst_registered && (
                                  <p className="error text-[9px] text-red-500 mt-1">
                                    {inputError.is_gst_registered}
                                  </p>
                                )}
                            </div>

                            {/* Agreement Section */}
                            <div className="relative col-span-1 md:col-span-2">
                              <div className="flex items-start md:items-center mt-4 pt-1 md:mt-0 md:mb-2 mb-3">
                                <div className="flex items-start md:items-center cursor-pointer w-full">
                                  <input
                                    type="checkbox"
                                    required
                                    className="w-5 h-5 text-[#f30402] mt-1 cursor-pointer"
                                    checked={agreedTerms}
                                    onChange={(e) =>
                                      setAgreedTerms(e.target.checked)
                                    }
                                    id="terms-checkbox"
                                  />
                                  <label
                                    htmlFor="terms-checkbox"
                                    className="md:text-[0.65rem] text-base italic text-left ml-2 select-none cursor-pointer"
                                  >
                                    I agree to{" "}
                                    <span
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenModal(true);
                                        setAgreedTerms(true);
                                        // Track terms and conditions click
                                        trackClarityEvent("termsAndConditionsViewed", {
                                          loanType: "secured-business-loan"
                                        });
                                      }}
                                      className="text-red-500 cursor-pointer hover:text-red-600 underline"
                                    >
                                      Terms and Conditions
                                    </span>{" "}
                                    and authorize Ambit Finvest to contact me.
                                  </label>
                                </div>
                              </div>
                              <div className="flex items-start md:items-center">
                                <div className="flex items-start md:items-center cursor-pointer w-full">
                                  <input
                                    type="checkbox"
                                    required
                                    className="w-5 h-5 text-[#f30402] mt-1 cursor-pointer"
                                    checked={agreedComms}
                                    onChange={(e) =>
                                      setAgreedComms(e.target.checked)
                                    }
                                    id="comms-checkbox"
                                  />
                                  <label
                                    htmlFor="comms-checkbox"
                                    className="md:text-[0.65rem] text-base italic text-left ml-2 select-none cursor-pointer"
                                  >
                                    I agree to receive communications and
                                    authorize Ambit Finvest to contact me
                                    through SMS, Mail and Whatsapp.
                                  </label>
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-center py-4 w-full items-center col-span-1">
                              <button
                                id="submit-button-secured-business-loan"
                                type="submit"
                                className={`bg-[#f30402] text-white font-bold py-2 px-6 rounded-full transition-colors duration-200 ${
                                  loading
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-[#d40302]"
                                }`}
                                disabled={loading}
                              >
                                {loading ? (
                                  <div className="flex items-center">
                                    <svg
                                      className="animate-spin h-5 w-5 mr-2 text-white"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                    >
                                      <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                      ></circle>
                                      <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                      ></path>
                                    </svg>
                                    Submitting...
                                  </div>
                                ) : (
                                  "Submit"
                                )}
                              </button>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastContainer />

        {/* Simplify360 Widget Scripts
      <link rel="stylesheet" href="https://d2m39s2m8ekg0f.cloudfront.net/simplify360Style.css" />
      <Script
        src="https://d2m39s2m8ekg0f.cloudfront.net/Simplify360Chat.js"
        strategy="afterInteractive"
      />
      <Script id="simplify360-config" strategy="afterInteractive">
        {`
          window.getAppConfiguration = () => ({
            allowMicrophone: false,
            autoFullScreen: true,
            enableLoader: true,
            host: "cometd.simplify360.com",
            loghost: "data3.simplify360.com",
            token: "SkFDdlkxWkhNejM3QWdHc2d3TU9uQT09",
            configId: 3713,
            anonymous: true,
            timer: 4,
            timerPopUp: "We are here to help you",
            timerInterval: [1, 15, 30, 45, 120],
            timerMessages: ["", "", "", "How may I help you", "Do you need any help"],
            hideChatHis: true,
            notification: {
              isEnabled: false,
              audio: "notification.mp3",
            },
            configDetails: {
              welcomeMessage:
                "Hi there! Welcome to Chesterfield. <br> How can I help you today?",
              introductionMessage: "Ask Pragati?",
              brandIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/whatsapp/ask_pragati.png",
              brandName: "Ask Pragati",
              isHome: true,
              iconHeight: "100px",
              iconWidth: "100px",
              iconRadius: "21px",
              iconFontSize: 40,
              iconFontColor: "#fff",
              iconFont: "String",
              iconText: "String",
              defaultBotName: "Ask Pragati",
              header: "Hello!",
              headerMessage: " ",
              showPreviousSession: false,
              showAgents: true,
              showAgentInfo: true,
              startConversationMessage: "Start a Conversation",
              agentIndroductionMessage: "Our team typically replies in a few minutes",
              chatHistoryIntroductionMessage:
                "Want to take a peek at the chat history?",
              sessionCloseMessage:
                "Your conversation is closed. Thank you for contacting us!",
              sendChatTranscript: true,
              showForm: false,
              skipForm: true,
              startNewSession: true,
              A1iInColumn: true,
              allowManualSessionEnd: false,
              closeCoversationManually: false,
              inActiveDuration: 120,
              inActiveMessage:
                "You were inactive for more than 2 minutes now, so the session is closed. If there is still some problem existing please start a new conversation.",
              displayFooter: true,
              footerText: "Powered by",
              footerBrandText: "",
              footerLink: "https://www.simplify360.com/",
              footerIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/footer.png",
              brandMessage: "myDhan",
              brandWelcomeMessage: "",
              brandSubMessage:
                "Revolutionizing wealth management through unique assets like whiskey, rice, gold, and plane seats.",
              brandChannelSubMessage:
                "We help you get more Engagement on your YouTube video by promoting it to Relevant Audiences using Google Ads.",
              channelIntroText: "Talk to us on your favorite channel",
              contactFormIntroText: "This is contact form text",
              offline: false,
              offlineText: "We are currently offline!",
              offlineIntroText:
                "We are currently offline! Please contact us for more details",
              noconversation: "No Conversation Found",
              hideFAQ: true,
              isHome: true,
            },
            designDetails: {
              closeConversationButtonBackGround:
                "linear-gradient(124deg, rgb(0, 90, 255) 0%, rgb(18, 24, 164) 54%, rgb(14, 86, 197) 100%, rgb(0, 212, 255) 100%)",
              inputBorderColor: "rgb(201 208 251)",
              mainMenuButtonColor: "#FFF",
              mainMenuButtonBackground: "#3F51B7",
              mainMenubuttonBorderRadius: 20,
              loaderColor: "#3E50B5",
              dropDownFontColor: "#3F50B6",
              dropDownFontFamily: "Poppins",
              dropDownFontSize: "13px",
              dropDownFontWeight: 600,
              buttonHighlightTextColor: "#FFF",
              buttonBackgroundColor: "#FFF",
              buttonTextColor: "#3E59B5",
              buttonHighlightBackgroundColor: "#20295C",
              icon: "",
              iconHeight: 70,
              iconWidth: 75,
              iconRadius: 10,
              iconFont: "sans-serif;",
              iconFontSize: 40,
              iconFontColor: "#FFFFFF",
              messageFont: "sans-serif;",
              messageFontSize: 12,
              messageFontColor: "rgb(74, 111, 138)",
              senderMessageColor: "#FFF",
              recieverMessageColor: "#0066B3",
              ReceiverMessageFont: "poppins",
              ReceiverMessageFontSize: "13px",
              recieverMessageFontColor: "#fff",
              messageTimeFontSize: 10,
              messageTimeFontColor: "#3F51B7",
              senderMessageFontColor: "#20295C",
              senderFontWeight: 500,
              SenderMessageFont: "poppins",
              SenderMessageFontSize: "13px",
              headerColor:
                "linear-gradient(135deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
              headerTopColor:
                "linear-gradient(135deg, rgb(242, 245, 251) 0%, rgb(242, 245, 251) 100%)",
              headerBackgroundImage: "",
              headerHeight: 250,
              headerFont: "poppins",
              headerFontSize: 22,
              headerFontColor: "#1F175C",
              headerMessageFont: "poppins",
              headerMessageFontSize: 20,
              headerMessageFontColor: "#FFFFFF",
              selectionButtonColor:
                "linear-gradient(135deg, rgb(48, 71, 236) 0%, rgb(15, 34, 167) 100%)",
              selectionButtonTextColor: "rgb(74 111 138 / 75%)",
              selectionButtonFont: "poppins",
              selectionButtonFontSize: "13px",
              pageBackgroundColor: "#FFFFFF",
              selectionButtonsvgColor: "rgb(255, 255, 255)",
              selectionButtonsvgHeight: "50px",
              selectionButtonsvgWidth: "50px",
              selectionButtonBkgColor: "rgb(39 63 216)",
              selectionButtonTextBkgColor: "#FFFFFF",
              innerButtonSVGColor: "rgb(39 63 216)",
              convHeaderFontSize: 14,
              convHeaderFont: "poppins",
              footerFontColor: "#AAAAAA",
              footerFont: "sans-serif",
              footerFontSize: 12,
              brandHeight: 30,
              brandRadius: 10,
              brandWidth: 30,
              messageCloseTextFontColor: "#DC143C",
              formButtonText: "Submit",
              formButtonBackground: "rgb(31, 23, 92)",
              formButtonColor: "#fff",
              subHeaderFont: "poppins",
              subHeaderFontSize: 12,
              subHeaderFontColor: "rgba(74, 111, 138)",
              convHeaderMessageFontColor: "rgb(31, 23, 92)",
              listItemFontColor: "rgb(39 63 216)",
              paddingText: "7px 10px",
              launchIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/whatsapp/ask_pragati.png",
              launchIconHeight: "100px",
              launchIconWidth: "100px",
              contactFormButtonText: " ",
            },
            popupMessage: [
              {
                time: "00:00:05",
                text: "Hii All",
              },
              {
                time: "00:00:15",
                text: "Hello buddy",
              },
              {
                time: "00:01:00",
                text: "Welcom to chatbot",
              },
              {
                time: "00:01:05",
                text: "How may I help you",
              },
              {
                time: "00:01:15",
                text: "How may I help you",
              },
            ],
            form: [
              {
                selposition: 1,
                displayName: true,
                selmultiple: false,
                active: true,
                primaryField: true,
                updatedOn: "2025-07-14 07:05:17.0",
                label: "Phone Number",
                createdOn: "2025-07-14 07:05:17.0",
                required: false,
                webId: 501,
                seltype: "txtBox",
                id: 1388,
                validate: "None",
              },
              {
                selposition: 2,
                displayName: false,
                selmultiple: false,
                active: true,
                primaryField: true,
                updatedOn: "2025-07-14 07:05:17.0",
                label: "Name",
                createdOn: "2025-07-14 07:05:17.0",
                required: false,
                webId: 501,
                seltype: "txtBox",
                id: 1389,
                validate: "None",
              },
            ],
            showReset: false,
            newConversation: false,
            autoPopup: false,
            forceCloseButton: false,
            showGif: false,
            showLogo: true,
            hideAttachment: false,
            autoFullScreen: false,
            hideNewConversation: false,
            chatRetry: false,
            showFooter: true,
            showReset: true,
            isHome: true,
            chatWidth: 450,
            chatHeight: 550,
          });

          // Initialize when script is ready
          if (typeof Simplify360Chat !== 'undefined') {
            Simplify360Chat.init(getAppConfiguration());
          } else {
            window.addEventListener('load', function() {
              if (typeof Simplify360Chat !== 'undefined') {
                Simplify360Chat.init(getAppConfiguration());
              }
            });
          }
        `}
      </Script>
      <Script id="simplify360-device" strategy="afterInteractive">
        {`
          document.addEventListener("DOMContentLoaded", () => {
            const userAgent = navigator.userAgent.toLowerCase();
            let deviceType = "desktop";
            if (/mobi|android|iphone|ipad|tablet/.test(userAgent)) {
              deviceType = "mobile";
            }
            if (typeof Simplify360Chat !== 'undefined') {
              Simplify360Chat.setUser({ src: deviceType, isApp: true });
            }
          });
        `}
      </Script> */}

        {/* Terms and Conditions Modal */}
        <Modal
          isOpen={isOpenModal}
          onRequestClose={() => setOpenModal(false)}
          style={customStyles}
        >
          <button
            className="absolute top-1 right-0 w-[30px] h-[30px]"
            style={{ color: "black" }}
            onClick={() => setOpenModal(false)}
          >
            <RxCross2 size={24} />
          </button>
          <div className="text-sm flex flex-col space-y-2 p-4">
            <p>
              By proceeding, I/We hereby confirm that I/We have read,
              understood, accept and hereby agree to abide by all terms and
              conditions including the disclaimer pertaining to the
              aforementioned loan facility which is available in the website of
              the Company and I/We hereby voluntarily accord my Aadhaar consent
              and also hereby authorize the Company and its representatives to
              contact me/us through phone call, SMS, WhatsApp and/or any other
              mode (this shall override any registration by myself/us under
              DNC/NDNC) and also to make any enquires regarding my/our
              aforementioned application as they may consider necessary at their
              sole discretion. I/We also authorize the Company to make any
              enquiry(ies) with NSDL/Credit bureau and/ or any regulatory
              authority and/ or any such third party regarding my/our PAN,
              Credit history and/ or for any other verification(s).
            </p>
            <p>
              I/We have no insolvency proceedings initiated against me/any of
              us, nor have I/We ever been adjudicated as insolvent except for
              the legal proceedings, the particulars whereof are given herein
              below.
            </p>
            <p>
              I hereby confirm that I am not a Politically Exposed Person in
              terms of applicable regulations prescribed by Reserve Bank of
              India.
            </p>
            <p>
              I/We confirm that no amount of the Credit Facility shall be used
              for anti-social purposes or for money laundering activities or for
              any purpose other than the purpose for which the Credit Facility
              is sanctioned and that the Company has the right to recall the
              entire amount of the Credit Facility, if the Credit Facility is
              used for any purpose other than as declared by me/us.
            </p>
            <p>
              I/We hereby provide my consent and authorize the Company and/or
              its affiliated partners to download my &#39;Know Your
              Customer&#39; records/information from the Central KYC Registry. I
              am/We are aware that my/our KYC records/information would be
              downloaded from the Central KYC Registry, solely for performing
              customer due diligence on me/us in order to process my/ our loan
              application. I/We further declare that the data/ information on
              the Central KYC Registry is updated and has not been subjected to
              any change, as on the date of making the loan application.
            </p>
            <p>
              I/We hereby also confirm that all the documents submitted and also
              the information furnished to the Company to process my/our loan
              application are true, correct and complete and up to date in all
              respects and I/We have not suppressed and/ or withheld any
              information provided otherwise whether in writing or orally for
              the Credit Facility applied for.
            </p>
            <p>
              I/ We declare that I/ We have not made any payment in cash,
              bearer&#39;s cheques and/ or by any other mode along with or in
              connection with this Application Form to the person collecting
              my/our Application Form. I/ We shall not hold the Company&#39;s
              employees/ representatives/ authorized agents/ service providers
              liable for any such payment made by me/ us to the person
              collecting this Application Form.
            </p>
            <p>
              I/We acknowledge that the Company does not in any manner make any
              representation, promise, statement and/ or endorsement in respect
              of any other product or services, which may be provided by the
              Company and I/ we will not be responsible or liable in any manner
              whatsoever for the same. I/ We understand that the Company is a
              LENDER, registered with the RBI and would be lending in the
              required Credit Facility.
            </p>
            <p>
              I/We hereby also confirm that my/ our consent and declarations as
              provided herein will remain valid and abiding on me/ us even if
              any of the details mentioned herein above (including my/ our
              e-mail and/ or mobile number) changes, in which case, I/we shall
              forthwith inform the Company about such change.
            </p>
            <p>
              I/We have no objection to sharing of my name, mobile number,
              e-mail ID, PAN and /or such other information, with the Company
              and/ or its group companies and/ or its agents, representatives
              for providing me/us information on various products, offers and
              services provided by the Company and/ or its group companies
              through any mode (including but not limited to telephone calls,
              SMS/e-mails, letters etc.).
            </p>
            <p>
              I/ We understand that status of this Application Form will be
              known to me/ us within seven working days, on my e-mail ID and/or
              mobile number specified in this Application Form, from the date of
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

        {/* Camera Modal */}
        {showCamera && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-4 rounded-lg w-[90%] max-w-md">
              <div className="relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-lg"
                />
                <button
                  onClick={() => {
                    setShowCamera(false);
                    if (cameraStream) {
                      cameraStream.getTracks().forEach((track) => track.stop());
                    }
                    setCameraStream(null);
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="mt-4 flex justify-center">
                <button
                  onClick={handleCapturePhoto}
                  className="bg-[#f30402] text-white py-2 px-6 rounded-full hover:bg-[#d40302] transition-colors duration-200"
                >
                  Capture Photo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Vyapar;
