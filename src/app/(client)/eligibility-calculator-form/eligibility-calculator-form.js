"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MaterialInput from "@/src/components/form-fields/MaterialInput";
import MaterialSelect from "@/src/components/form-fields/MaterialSelect";
import MaterialRadioGroup from "@/src/components/form-fields/MaterialRadioGroup";
import MaterialCheckbox from "@/src/components/form-fields/MaterialCheckbox";
import MaterialButton from "@/src/components/form-fields/MaterialButton";
import EnhancedDatePicker from "@/src/components/EnhancedDatePicker/EnhancedDatePicker";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import EligibilityCalculator from "@/src/components/EligibilityCalculator/EligibilityCalculator";
// import VyaparLoanApply from "@/src/assets/images/document-upload/sec-bus-loan.png";
// import VyaparLoanApply2 from "@/src/assets/images/document-upload/vypar-mobile.png";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import { apiBaseUrl } from "@/src/apis/urls";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import useSubmitButton from "@/src/hooks/useSubmitButton";

// Microsoft Clarity tracking functions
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

const EligibilityCalculatorForm = ({ setNextClicked, prefilledData }) => {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    phone_number: "",
    city: "",
    state: "",
    loan_type: "secured business loan",
  });

  // State to collect all calculator data
  const [calculatorData, setCalculatorData] = useState({
    // Common fields for both loan types
    dob: "",
    businessVintage: 0,
    annualTurnover: 0,
    natureOfBusiness: "",
    avgMonthlyBankBalance: 0,
    existingEmiObligations: 0,
    existingmonthlyEMIObligations: 0, // For VyaparEligibility component
    
    // Fields specific to secured loans (VyaparEligibility)
    propertyType: "",
    propertyValue: 0,
    
    // Calculated eligibility results
    eligibilityAmount: 0,
    eligibilityType: "", // "income-based" or "property-based"
    
    // Additional metadata
    calculationTimestamp: null,
    userAge: null,
  });

  useEffect(() => {
    // Screen reload functionality when component mounts (only once per session)
    const hasReloaded = sessionStorage.getItem('eligibility-calculator-reloaded');
    if (!hasReloaded) {
      sessionStorage.setItem('eligibility-calculator-reloaded', 'true');
      window.location.reload();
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
      trackClarityEvent("eligibilityCalculatorPageLoaded", {
        loanType: formData.loan_type,
        hasPrefilledData: !!prefilledData
      });
    }
  }, [prefilledData, formData.loan_type]);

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
  const [otp, setOtp] = useState();
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const lastOtpAttemptRef = useRef(null);
  const otpSessionRef = useRef({ mobile: "", requested: false, lastSentAt: 0 });
  const [isOpenModal, setOpenModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);


  // Function to send data to Marketing Cloud via our API route
  const sendToMarketingCloud = async (formData) => {
    try {
      // Split name into firstName and lastName for Marketing Cloud API
      const nameParts = formData.name.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      // Add +91 prefix to phone number for Marketing Cloud API
      const formattedMobile = `+91${formData.phone_number}`;
      
      const response = await fetch("/api/marketing-cloud", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData: {
            ...formData,
            firstName,
            lastName,
            phone_number: formattedMobile,
            otp: enteredOtp,
            agreedTerms,
            utm_source: source,
            utm_medium: medium,
            utm_campaign: campaign,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Marketing Cloud API Response:", data);
        return data;
      } else {
        const errorData = await response.json();
        console.error("Marketing Cloud API Error:", errorData);
        return null;
      }
    } catch (error) {
      console.error("Error sending data to Marketing Cloud:", error);
      return null;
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
    name: "",
    dob: "",
    phone_number: "",
    city: "",
    state: "",
    loan_type: "",
  });
  const [isSubmitClicked, setIsSubmitClicked] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  
  // Hook to prevent multiple form submissions
  const { isSubmitting, handleSubmit: wrapSubmit } = useSubmitButton();
  const [currentDocument, setCurrentDocument] = useState(null);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);
  // Add state for checkboxes
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [agreedComms, setAgreedComms] = useState(true);

  const InputValue = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    // Track form field interactions
    if (e.target.name === 'name' && e.target.value.length > 0) {
      trackClarityEvent("formFieldFilled", { fieldName: "name", loanType: formData.loan_type });
    }
    if (e.target.name === 'phone_number' && e.target.value.length === 10) {
      trackClarityEvent("mobileNumberEntered", { loanType: formData.loan_type });
    }
    if (e.target.name === 'loan_type' && e.target.value) {
      trackClarityEvent("loanTypeSelected", { 
        loanType: e.target.value
      });
    }
  };

  const preventInput = (e) => {
    if (e.target.name === "name") {
      const newValue = e.target.value.replace(/\d/g, "");
      e.target.value = newValue;
    }
  };
  const handleDateChange = (event) => {
    setFormData({ ...formData, dob: event.target.value });
    setSelectedDate(event.target.value);
  };

  // Function to handle calculator data updates
  const handleCalculatorDataUpdate = useCallback((data) => {
    // Only log if there are meaningful changes (not empty values)
    const hasMeaningfulData = Object.values(data).some(value => 
      value !== "" && value !== 0 && value !== null && value !== undefined
    );
    
    if (hasMeaningfulData) {
      console.log("Calculator data update received:", data);
    }
    
    setCalculatorData(prev => {
      const newData = {
        ...prev,
        ...data,
        calculationTimestamp: new Date().toISOString(),
      };
      
      if (hasMeaningfulData) {
        console.log("Updated calculator data:", newData);
      }
      
      return newData;
    });
    
    // Track calculator data updates
    trackClarityEvent("calculatorDataUpdated", {
      loanType: formData.loan_type,
      hasPropertyData: !!data.propertyType,
      annualTurnover: data.annualTurnover,
      eligibilityAmount: data.eligibilityAmount
    });
  }, [formData.loan_type]);

  // Function to handle eligibility calculation results
  const handleEligibilityResult = useCallback((result) => {
    setCalculatorData(prev => ({
      ...prev,
      eligibilityAmount: result.amount,
      eligibilityType: result.type,
      calculationTimestamp: new Date().toISOString(),
    }));
    
    // Track eligibility calculation
    trackClarityEvent("eligibilityCalculated", {
      loanType: formData.loan_type,
      eligibilityAmount: result.amount,
      eligibilityType: result.type
    });
  }, [formData.loan_type]);

  // Function to submit all data when user clicks "Check Eligibility"
  const handleEligibilitySubmission = async (latestCalculatorData = null) => {
    try {
      setLoading(true);
      
      // Get stored form data
      const storedFormData = JSON.parse(localStorage.getItem('eligibilityFormData') || '{}');
      console.log("Stored form data:", storedFormData);
      console.log("Current calculator data:", calculatorData);
      console.log("Latest calculator data from component:", latestCalculatorData);
      console.log("EMI Obligations - existingEmiObligations:", latestCalculatorData?.existingEmiObligations);
      console.log("EMI Obligations - existingmonthlyEMIObligations:", latestCalculatorData?.existingmonthlyEMIObligations);
      
      // Use latest data if provided, otherwise use state
      const finalCalculatorData = latestCalculatorData || calculatorData;
      
      // Combine all data
      const submissionData = {
        // Basic user information from first form
        ...storedFormData,
        
        // Calculator data - Business Information
        businessVintage: finalCalculatorData.businessVintage,
        annualTurnover: finalCalculatorData.annualTurnover,
        natureOfBusiness: finalCalculatorData.natureOfBusiness,
        avgMonthlyBankBalance: finalCalculatorData.avgMonthlyBankBalance,
        existingEmiObligations: finalCalculatorData.existingEmiObligations || finalCalculatorData.existingmonthlyEMIObligations,
        
        // Calculator data - Property Information (for secured loans)
        propertyType: finalCalculatorData.propertyType,
        propertyValue: finalCalculatorData.propertyValue,
        
        // Calculator data - Eligibility Results
        eligibilityAmount: finalCalculatorData.eligibilityAmount,
        eligibilityType: finalCalculatorData.eligibilityType,
        
        // Calculator data - Metadata
        calculationTimestamp: finalCalculatorData.calculationTimestamp,
        userAge: finalCalculatorData.userAge,
        
        // Additional metadata
        eligibilitySubmissionTimestamp: new Date().toISOString(),
      };

      // Submit to API
      postQuery({
        url: apiUrls?.eligibilityCalculator?.addEligibilityCalculator,
        postData: submissionData,
        onSuccess: async () => {
          localStorage.setItem("thankyou", "form");
          toast.success("Eligibility check completed successfully");
          
          // Track successful eligibility check submission
          trackClarityEvent("eligibilityCheckSubmitted", {
            loanType: storedFormData.loan_type,
            utmSource: storedFormData.utm_source,
            utmMedium: storedFormData.utm_medium,
            utmCampaign: storedFormData.utm_campaign,
            eligibilityAmount: calculatorData.eligibilityAmount
          });
          
          // Upgrade session for recording priority
          if (typeof window !== 'undefined' && window.clarity) {
            window.clarity("upgrade", "eligibility check submitted");
          }

          // Marketing Cloud API integration
          try {
            console.log("Starting Marketing Cloud API integration...");
            const marketingCloudResponse = await sendToMarketingCloud(storedFormData);
            if (marketingCloudResponse && marketingCloudResponse.success) {
              console.log("Data sent to Marketing Cloud successfully:", marketingCloudResponse);
            } else {
              console.error("Failed to send data to Marketing Cloud");
            }
          } catch (error) {
            console.error("Error in Marketing Cloud integration:", error);
          }

          // Facebook Conversion API call
          try {
            const eventData = [
              {
                event_name: "Lead",
                event_time: Math.floor(Date.now() / 1000),
                user_data: {
                  em: [""],
                  ph: [storedFormData.phone_number ? storedFormData.phone_number : ""],
                  client_ip_address: "",
                  client_user_agent: navigator.userAgent,
                  fbc: "",
                  fbp: "",
                },
                custom_data: {
                  currency: "INR",
                  value: calculatorData.eligibilityAmount || 0,
                  content_name: "Eligibility Calculator Form",
                  content_category: "Eligibility Check",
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
              console.error("Facebook Conversion API call failed:", await fbResponse.text());
            }
          } catch (error) {
            console.error("Error calling Facebook Conversion API:", error);
          }

          // WhatsApp message
          try {
            const response = await axios.post(
              "/api/unified/v2/send",
              {
                mobile_number: storedFormData.phone_number,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );

            if (!response?.data?.success) {
              console.error("Failed to send WhatsApp message:", response?.data?.error || response.statusText);
            }
          } catch (error) {
            console.error("Error sending WhatsApp message:", error);
          }

          // Clear stored data
          localStorage.removeItem('eligibilityFormData');
          
        },
        onFail: (error) => {
          if (error?.response?.data?.message?.includes("already exists") || 
              error?.response?.data?.message?.includes("duplicate")) {
            toast.error("Eligibility check already exists for this mobile number");
          } else {
            toast.error("You have already submitted the eligibility check.");
          }
        },
      });
      
    } catch (error) {
      console.error("Error in eligibility submission:", error);
      toast.error("You have already submitted the eligibility check.");
    } finally {
      setLoading(false);
    }
  };
  const validate = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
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

    if (!formData.phone_number.trim()) {
      errors.phone_number = "Phone Number is required";
    } else if (!isValidMobile(formData.phone_number)) {
      errors.phone_number = "Invalid Phone Number";
    }

    if (!formData.city.trim()) {
      errors.city = "City is required";
    } else if (formData.city.trim().length < 2) {
      errors.city = "Complete City Name is required";
    }

    if (!formData.state.trim()) {
      errors.state = "State is required";
    }

    if (!formData.loan_type.trim()) {
      errors.loan_type = "Loan Type is required";
    }

    setInputError(errors);
    return Object.keys(errors).length === 0;
  };
  const verify = () => {
    // No additional verification needed for simplified form
    return true;
  };

  const isValidMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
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
        // Calculate the position to scroll to (considering header height)
        const headerHeight = 120; // Adjust this value based on your header height (increased for better visibility)
        const elementPosition = errorElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerHeight;

        // Enhanced smooth scrolling with better positioning
        try {
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        } catch (error) {
          // Fallback for browsers that don't support smooth scrolling
          window.scrollTo(0, offsetPosition);
        }

        // Add a small delay before focusing to ensure scroll completes
        setTimeout(() => {
          errorElement.focus();
          // Add a visual highlight effect using CSS class
          errorElement.classList.add('error-highlight');
          setTimeout(() => {
            errorElement.classList.remove('error-highlight');
          }, 2000);
        }, 500);
      }
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setEnteredOtp(value);
  };

  const originalHandleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitClicked(true);

    // Track form submission attempt
    trackClarityEvent("eligibilityCalculatorSubmissionAttempted", {
      loanType: formData.loan_type,
      formStage: "initial-validation"
    });

    // Check if both checkboxes are checked
    if (!agreedTerms || !agreedComms) {
      toast.error(
        "Please agree to the Terms and Conditions and Communications."
      );
      // Track validation failure
      trackClarityEvent("formValidationFailed", {
        loanType: formData.loan_type,
        failureReason: "terms-not-agreed"
      });
      return;
    }

    if (validate()) {
      console.log("Validation passed, otpVerification:", otpVerification);
      if (otpVerification) {
        console.log("OTP verification passed, calling verify()");
        if (verify()) {
          console.log("Verify passed, setting currentStep to 2");
          // Just proceed to calculator without API call
          setCurrentStep(2);
          
          // Track form completion
          trackClarityEvent("eligibilityFormCompleted", {
            loanType: formData.loan_type,
            utmSource: source,
            utmMedium: medium,
            utmCampaign: campaign
          });
          
          // Set cookie manually (expires in 1 year)
          const uniqueID = Math.floor(1000 + Math.random() * 9000).toString();
          const expirationDate = new Date(
            Date.now() + 365 * 24 * 60 * 60 * 1000
          ).toUTCString();
          document.cookie = `uniqueID=${uniqueID}; expires=${expirationDate}; path=/`;
          
          // Store form data for later submission
          localStorage.setItem('eligibilityFormData', JSON.stringify({
            // Basic user information
            name: formData.name,
            dob: formData.dob,
            phone_number: formData.phone_number,
            otp: enteredOtp,
            city: formData.city,
            state: formData.state,
            loan_type: formData.loan_type,
            
            // UTM tracking data
            utm_source: source,
            utm_medium: medium,
            utm_campaign: campaign,
            
            // Additional metadata
            formSubmissionTimestamp: new Date().toISOString(),
            sessionId: uniqueID,
          }));
          
          toast.success("Proceeding to eligibility calculator...");
          setSubmitting(false); // Reset submitting state
          return;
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
        loanType: formData.loan_type,
        failureReason: "field-validation",
        errorFields: Object.keys(inputError).filter(key => inputError[key])
      });
    }
    setSubmitting(false); // Reset submitting to false after submission
  };

  // Wrap handleSubmit with submit button protection
  const handleSubmit = wrapSubmit(originalHandleSubmit);

  // Helper to check if all required fields are filled and valid, including OTP
  const isFormValid = () => {
    const requiredFields = [
      "name",
      "dob",
      "phone_number",
      "city",
      "state",
      "loan_type",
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
      enteredOtp.length !== 6 ||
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

  const loanTypeOptions = [
    { value: "secured business loan", label: "Secured Business Loan" },
    { value: "unsecured business loan", label: "Unsecured Business Loan" },
  ];
  const indianStates = [
    // Top deliverable states first
    { value: "Andhra Pradesh", label: "Andhra Pradesh" },
    { value: "Tamil Nadu", label: "Tamil Nadu" },
    { value: "Telangana", label: "Telangana" },
    { value: "Karnataka", label: "Karnataka" },
    { value: "Gujarat", label: "Gujarat" },
    { value: "Rajasthan", label: "Rajasthan" },
    { value: "Madhya Pradesh", label: "Madhya Pradesh" },
    { value: "Punjab", label: "Punjab" },
    { value: "Haryana", label: "Haryana" },
    { value: "Delhi", label: "Delhi NCR" },
    { value: "Maharashtra", label: "Maharashtra" },
    // Other states
    { value: "Arunachal Pradesh", label: "Arunachal Pradesh" },
    { value: "Assam", label: "Assam" },
    { value: "Bihar", label: "Bihar" },
    { value: "Chhattisgarh", label: "Chhattisgarh" },
    { value: "Goa", label: "Goa" },
    { value: "Himachal Pradesh", label: "Himachal Pradesh" },
    { value: "Jharkhand", label: "Jharkhand" },
    { value: "Kerala", label: "Kerala" },
    { value: "Manipur", label: "Manipur" },
    { value: "Meghalaya", label: "Meghalaya" },
    { value: "Mizoram", label: "Mizoram" },
    { value: "Nagaland", label: "Nagaland" },
    { value: "Odisha", label: "Odisha" },
    { value: "Sikkim", label: "Sikkim" },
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
    { value: "Puducherry", label: "Puducherry" },
  ];

  const handleRequestOtp = useCallback(
    async (rawMobile, { showValidation = true } = {}) => {
      const mobile = rawMobile?.trim() ?? "";

      if (!/^\d{10}$/.test(mobile)) {
        otpSessionRef.current = { mobile, requested: false, lastSentAt: 0 };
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
            context: "eligibility_calculator",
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
    const currentMobile = formData.phone_number?.trim() ?? "";

    if (!otpToken) {
      return false;
    }

    if (!/^\d{6}$/.test(trimmedOtp)) {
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
          context: "eligibility_calculator",
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "OTP verification failed");
      }

      setOtpVerification(true);
      setVerifiedMobile(currentMobile);
      lastOtpAttemptRef.current = trimmedOtp;
      trackClarityEvent("otpVerified", { 
        loanType: formData.loan_type,
        verificationMethod: "sms"
      });
      return true;
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setOtpVerification(false);
      setVerifiedMobile("");
      lastOtpAttemptRef.current = trimmedOtp;
      trackClarityEvent("otpVerificationFailed", { 
        phoneNumber: formData.phone_number,
        loanType: formData.loan_type 
      });
      return false;
    } finally {
      setIsVerifyingOtp(false);
    }
  }, [enteredOtp, otpToken, formData.phone_number, formData.loan_type]);

  useEffect(() => {
    const trimmed = formData.phone_number?.trim() ?? "";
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
  }, [formData.phone_number, handleRequestOtp, isSendingOtp]);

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

  const handleCapturePhoto = () => {
    // This function is referenced but not implemented
    // You can implement camera functionality here if needed
    console.log("Camera capture functionality not implemented");
  };

  const handleBackToForm = () => {
    setCurrentStep(1);
    // Reset form state if needed
    setOtpVerification(false);
    setOtpSent(false);
    setEnteredOtp("");
    setAgreedTerms(false);
    setAgreedComms(false);
  };

  const handleApplyNow = () => {
    // Redirect to application form
    router.push('/apply/secured-business-loan');
  };


  return (
    <>
      {/* Microsoft Clarity Script */}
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
                window.clarity("set", "pageType", "eligibility-calculator");
                window.clarity("set", "loanType", "secured business loan");
                window.clarity("set", "formType", "eligibility-check");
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-[80px] pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-12 mt-12">
            <h4 className="text-2xl md:text-2xl font-bold text-gray-900 mb-4">
              Check Your Business Loan
              <span className="block text-red-600">Eligibility</span>
            </h4>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Get instant results in minutes with our advanced eligibility calculator
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              {/* Step 1 */}
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg ${
                  currentStep >= 1 ? 'bg-red-600' : 'bg-gray-300'
                }`}>
                  1
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${currentStep >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>
                    Personal Information
                  </p>
                  <p className="text-xs text-gray-500">Basic details & verification</p>
                </div>
              </div>

              {/* Connector */}
              <div className={`w-16 h-1 mx-4 ${currentStep >= 2 ? 'bg-red-600' : 'bg-gray-300'}`}></div>

              {/* Step 2 */}
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg ${
                  currentStep >= 2 ? 'bg-red-600' : 'bg-gray-300'
                }`}>
                  2
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${currentStep >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>
                    Eligibility Calculator
                  </p>
                  <p className="text-xs text-gray-500">Calculate your loan amount</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {currentStep === 1 ? (
              /* Step 1: Personal Information Form */
              <div className="p-8 pb-24 md:pb-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
                  <p className="text-gray-600">Please provide your details to proceed with eligibility check</p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                      <MaterialInput
                        label="Full Name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={InputValue}
                        onInput={preventInput}
                        error={isSubmitClicked ? inputError.name : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="pt-3 pb-2">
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
                    </div>

                    <div className="space-y-2">
                      <MaterialInput
                        label="Phone Number"
                        type="tel"
                        name="phone_number"
                        placeholder="Enter 10-digit mobile number"
                        value={formData.phone_number}
                        onChange={InputValue}
                        error={isSubmitClicked ? inputError.phone_number : ""}
                      />
                      <p className="text-xs text-gray-500">
                        OTP will be sent to this number for verification
                      </p>
                    </div>

                    <div className="space-y-2">
                      <MaterialInput
                        label="OTP"
                        type="text"
                        name="OTP"
                        placeholder="Enter 6-digit OTP"
                        value={enteredOtp}
                        onChange={handleOtpChange}
                        disabled={!formData.phone_number || formData.phone_number.length !== 10}
                        maxLength={4}
                      />
                      {(!formData.phone_number || formData.phone_number.length !== 10) && (
                        <p className="text-xs text-gray-500">
                          Enter 10-digit phone number first to receive OTP
                        </p>
                      )}
                      {otpSent && enteredOtp.length === 6 && (
                        <div className="flex items-center space-x-2">
                          {otpVerification ? (
                            <div className="flex items-center text-green-600 text-sm">
                              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Verified
                            </div>
                          ) : (
                            <div className="flex items-center text-red-600 text-sm">
                              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                              Invalid OTP
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <MaterialInput
                        label="City"
                        type="text"
                        name="city"
                        placeholder="Enter your city"
                        value={formData.city}
                        onChange={InputValue}
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                        }}
                        error={isSubmitClicked ? inputError.city : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <MaterialSelect
                        label="State"
                        name="state"
                        options={indianStates}
                        value={formData.state}
                        onChange={InputValue}
                        error={isSubmitClicked ? inputError.state : ""}
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <MaterialSelect
                        label="Select Loan Type"
                        name="loan_type"
                        options={loanTypeOptions}
                        value={formData.loan_type}
                        onChange={InputValue}
                        error={isSubmitClicked ? inputError.loan_type : ""}
                      />
                    </div>
                  </div>

                  {/* Agreement Section */}
                  <div className="bg-gray-50 rounded-lg p-6 mb-8">
                    <div className="space-y-4">
                      <MaterialCheckbox
                        label={
                          <span className="text-sm text-gray-700">
                            I agree to{" "}
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenModal(true);
                                setAgreedTerms(true);
                                trackClarityEvent("termsAndConditionsViewed", {
                                  loanType: formData.loan_type
                                });
                              }}
                              className="text-red-600 cursor-pointer hover:text-red-700 underline font-medium"
                            >
                              Terms and Conditions
                            </span>{" "}
                            and authorize Ambit Finvest to contact me.
                          </span>
                        }
                        name="agreedTerms"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        
                      />
                      <MaterialCheckbox
                        label={
                          <span className="text-sm text-gray-700">
                            I agree to receive communications and authorize Ambit Finvest to contact me through SMS, Mail and WhatsApp.
                          </span>
                        }
                        name="agreedComms"
                        checked={agreedComms}
                        onChange={(e) => setAgreedComms(e.target.checked)}
                        
                      />
                    </div>
                  </div>

                  {/* Submit Button - Hidden on mobile */}
                  <div className="flex justify-center hidden md:flex">
                    <MaterialButton
                      type="submit"
                      loading={loading || isSubmitting}
                      disabled={loading || isSubmitting}
                      buttonVariant="large"
                      className="px-12 py-4 text-lg font-semibold"
                    >
                      {loading ? "Processing..." : "Proceed to Calculator"}
                    </MaterialButton>
                  </div>

                  {/* Sticky Mobile Button */}
                  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-50 shadow-lg">
                    <MaterialButton
                      type="submit"
                      loading={loading || isSubmitting}
                      disabled={loading || isSubmitting}
                      buttonVariant="large"
                      className="w-full py-4 text-lg font-semibold"
                    >
                      {loading ? "Processing..." : "Proceed to Calculator"}
                    </MaterialButton>
                  </div>
                </form>
              </div>
            ) : (
              /* Step 2: Eligibility Calculator */
              <div className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Eligibility Calculator</h2>
                  <p className="text-gray-600">Calculate your loan eligibility based on your financial profile</p>
                </div>

                <div className="w-full mx-auto">
                  <EligibilityCalculator
                    selectedItem={
                      formData.loan_type === "secured business loan" ? "Vyapar Loan" : 
                      formData.loan_type === "unsecured business loan" ? "Udyam Loan" : 
                      "Udyam Loan"
                    }
                    eligibilityHeading={`${formData.loan_type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} Eligibility Calculator`}
                    description={
                      formData.loan_type === "secured business loan" 
                        ? ""
                        : formData.loan_type === "unsecured business loan"
                        ? " "
                        : " "
                    }
                    eligibilitySubHeading=""
                    onDataUpdate={handleCalculatorDataUpdate}
                    onEligibilityResult={handleEligibilityResult}
                    prefilledDob={formData.dob}
                    onEligibilitySubmission={handleEligibilitySubmission}
                    loading={loading}
                    hideApplyNowButton={true}
                  />
                </div>

                {/* Back Button */}
                <div className="flex justify-center mt-8">
                  <button
                    onClick={handleBackToForm}
                    className="px-8 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
                  >
                    ← Back to Personal Information
                  </button>
                </div>
              </div>
            )}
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

export default EligibilityCalculatorForm;
