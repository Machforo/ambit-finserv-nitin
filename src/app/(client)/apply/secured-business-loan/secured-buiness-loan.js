"use client";
import React, { useEffect, useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import SelectionInput from "@/src/components/SelectionInput";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
// import VyaparLoanApply from "@/src/assets/images/document-upload/newLeadBanner.webp";
// import VyaparLoanApply2 from "@/src/assets/images/document-upload/newDesign-mobile-view.webp";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import BusinessLoanBanner from "@/src/components/Banner-affiliate/SecureBanner";
import SecureBusinessLoanBannerMob from "@/src/components/Banner-affiliate/SecureBannerMob";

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
    if (prefilledData) {
      setFormData((prev) => ({
        ...prev,
        ...prefilledData, // Merge prefilled data into the formData state
      }));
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
  const [tick, setTick] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const customStyles = {
    content: {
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
    otp: "",
  });
  const [isSubmitClicked, setIsSubmitClicked] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  const InputValue = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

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
      } else if (name === "business_annual_turnover" && !value.trim()) {
        setInputError((prev) => ({
          ...prev,
          business_annual_turnover: "Business Annual Turnover is required",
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
      const newValue = e.target.value.replace(/\d/g, "");
      e.target.value = newValue;
    }
    if (e.target.name === "pin_code") {
      const newValue = e.target.value.slice(0, 6);
      e.target.value = newValue;
    }
  };

  const handleLoanAmountChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, loan_amount: value });

    // Live validation for loan amount
    if (value && Number(value) < 500000) {
      setInputError((prev) => ({
        ...prev,
        loan_amount: "Minimum loan amount should be ₹5,00,000",
      }));
    } else {
      setInputError((prev) => ({
        ...prev,
        loan_amount: "",
      }));
    }
  };
  const handleDateChange = (event) => {
    const dobValue = event.target.value;
    setFormData({ ...formData, dob: dobValue });
    setSelectedDate(dobValue);

    // Clear DOB error and validate age in real-time
    if (dobValue) {
      const dob = new Date(dobValue);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      const dayDiff = today.getDate() - dob.getDate();

      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
      }

      if (age < 21 || age > 60) {
        setInputError((prev) => ({
          ...prev,
          dob: "Age should be between 21 and 60",
        }));
      } else {
        setInputError((prev) => ({
          ...prev,
          dob: "",
        }));
      }
    } else {
      setInputError((prev) => ({
        ...prev,
        dob: "",
      }));
    }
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
    } else if (Number(formData.loan_amount) < 500000) {
      errors.loan_amount = "Minimum loan amount should be ₹5,00,000";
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

    // Add OTP validation
    if (!enteredOtp || enteredOtp.toString().trim() === "") {
      errors.otp = "OTP is required";
    } else if (!otpVerification) {
      errors.otp = "OTP verification failed";
    }

    setInputError(errors);

    // If there are errors, scroll to the first field with an error
    if (Object.keys(errors).length > 0) {
      scrollToFirstError(errors);
    }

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
      'business_annual_turnover',
      'is_gst_registered'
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
  const router = useRouter();

  const sendWhatsAppMessage = async (mobileNumber, firstName = "Customer") => {
    try {
      const body = {
        apiver: "1.0",
        whatsapp: {
          ver: "1.0",
          messages: [
            {
              id: "messageId1",
              addresses: [
                {
                  address_seq_id: "addressSeq1",
                  to: [
                    {
                      whatsappid: formData.mobile_number,
                      name: formData.first_name || "Customer",
                      seq: "optional-seq-id",
                    },
                  ],
                  personalization_data: {
                    name: formData.first_name || "Customer",
                  },
                },
              ],
              content: [
                {
                  type: "text",
                  value: `Dear ${formData.first_name}...`,
                },
              ],
              from: {
                whatsappid: "919115998000",
                name: "Ambit Finvest",
              },
              category: "Marketing Category",
            },
          ],
        },
      };

      const headers = {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJJbmZpbml0byIsImlhdCI6MTcyODAzMTEyOSwic3ViIjoiQW1iaXRGaW5faW5mYncxOWxpNTN3eGRuIn0.ulokvdamqaPmCFEeHENyF28vVOT9wt11RRkcNPIdTdw",
        "x-client-id": "AmbitFin_infbw19li53wxdn",
        "x-client-password": "qz933bfoi1t6et6ek2szsclhrdtexiey",
        "Content-Type": "application/json",
      };

      const response = await fetch("/api/unified/v2/send", {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });

    const result = await response.json(); // Always read and inspect response

    if (response.ok && result.status === "Success") {
      console.log("WhatsApp message sent successfully:", result);
      toast.success("WhatsApp message sent successfully!", {
        style: { marginTop: "60px" },
      });
    } else {
      console.error("Failed to send WhatsApp message:", result);
      // toast.error(
      //   `Failed to send WhatsApp message: ${result.statustext || "Unknown error"}`,
      //   {
      //     style: { marginTop: "60px" },
      //   }
      // );
    }

    } catch (error) {
      console.error("WhatsApp Error:", error);
      toast.error("Error sending WhatsApp message.", {
        style: { marginTop: "60px" },
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      if (otpVerification) {
        if (verify()) {
          setSubmitting(true); // Set submitting to true when submission starts

          // First check if loan application already exists
          try {
            postQuery({
              url: apiUrls?.loanApplications?.checkLoanApplications,
              postData: { mobile_number: formData.mobile_number },
              onSuccess: (response) => {
                const expirationDate = new Date(
                  Date.now() + 365 * 24 * 60 * 60 * 1000
                ).toUTCString();
                document.cookie = `uniqueID=${response.data}; expires=${expirationDate}; path=/`;
                toast.success("Loan application already exists");
                // setTimeout(() => {
                //   router.push(
                //     `/apply/secured-business-loan/document-upload?constitution=${formData.constitution}&ownershipProof=${formData.ownership_proof}`
                //   );
                // }, 3000);
                setSubmitting(false);
              },
              onFail: async (error) => {
                // No existing application found, create new one
                console.log(
                  error,
                  "No existing application found, creating new one"
                );

                const uniqueID = Math.floor(
                  1000 + Math.random() * 9000
                ).toString();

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

                    // Send WhatsApp Message
                    await sendWhatsAppMessage(
                      formData.mobile_number,
                      formData.first_name
                    );

                    // Make the API call to send the WhatsApp message
                    //                     try {
                    //                       const whatsappBody = {
                    //                         apiver: "1.0",
                    //                         whatsapp: {
                    //                           ver: "1.0",
                    //                           dlr: {
                    //                             url: "",
                    //                           },
                    //                           messages: [
                    //                             {
                    //                               id: "messageId1",
                    //                               addresses: [
                    //                                 {
                    //                                   address_seq_id: "addressSeq1",
                    //                                   to: [
                    //                                     {
                    //                                       whatsappid: formData.mobile_number,
                    //                                       name: formData.first_name || "Customer",
                    //                                       seq: "optional-seq-id",
                    //                                     },
                    //                                   ],
                    //                                   personalization_data: {
                    //                                     name: formData.first_name || "Customer",
                    //                                   },
                    //                                 },
                    //                               ],
                    //                               content: [
                    //                                 {
                    //                                   type: "text",
                    //                                   value: `Dear ${
                    //                                     formData.first_name || "Customer"
                    //                                   },

                    // Thank you for applying for a Secured Business Loan with Ambit Finvest Private Limited.

                    // Your loan application has been successfully submitted and is currently under review. Our team will contact you shortly with the next steps.

                    // For any queries, please contact us at +91 9115998000 or email customercare@ambit.co

                    // Best regards,
                    // Customer Service Team
                    // Ambit Finvest Private Limited`,
                    //                                 },
                    //                               ],
                    //                               from: {
                    //                                 whatsappid: "919115998000",
                    //                                 name: "Ambit Finvest",
                    //                               },
                    //                               category: "Marketing Category",
                    //                             },
                    //                           ],
                    //                         },
                    //                       };

                    //                       const whatsappHeaders = {
                    //                         Authorization:
                    //                           "Bearer eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJJbmZpbml0byIsImlhdCI6MTcyODAzMTEyOSwic3ViIjoiQW1iaXRGaW5faW5mYncxOWxpNTN3eGRuIn0.ulokvdamqaPmCFEeHENyF28vVOT9wt11RRkcNPIdTdw",
                    //                         "x-client-id": "AmbitFin_infbw19li53wxdn",
                    //                         "x-client-password": "qz933bfoi1t6et6ek2szsclhrdtexiey",
                    //                         "Content-Type": "application/json",
                    //                       };

                    //                       const response = await fetch("/api/unified/v2/send", {
                    //                         method: "POST",
                    //                         headers: whatsappHeaders,
                    //                         body: JSON.stringify(whatsappBody),
                    //                       });

                    //                       if (response.ok) {
                    //                         const result = await response.json();
                    //                         console.log(
                    //                           "WhatsApp message sent successfully:",
                    //                           result
                    //                         );
                    //                         // WhatsApp message sent successfully
                    //                       } else {
                    //                         console.error(
                    //                           "Failed to send WhatsApp message:",
                    //                           response.status,
                    //                           response.statusText
                    //                         );
                    //                         toast.error("Failed to send WhatsApp message.", {
                    //                           position: "top-right",
                    //                           autoClose: 3000,
                    //                           hideProgressBar: false,
                    //                           closeOnClick: true,
                    //                           pauseOnHover: true,
                    //                           draggable: true,
                    //                           progress: undefined,
                    //                           style: { marginTop: "60px" },
                    //                         });
                    //                       }
                    //                     } catch (error) {
                    //                       console.error("Error sending WhatsApp message:", error);
                    //                       toast.error(
                    //                         "Error sending WhatsApp message. Please try again.",
                    //                         {
                    //                           position: "top-right",
                    //                           autoClose: 3000,
                    //                           hideProgressBar: false,
                    //                           closeOnClick: true,
                    //                           pauseOnHover: true,
                    //                           draggable: true,
                    //                           progress: undefined,
                    //                           style: { marginTop: "60px" },
                    //                         }
                    //                       );
                    //                     }

                    setTimeout(() => {
                      router.push("/thank-you?type=secured-business-loan-lead");
                    }, 2000);
                    setSubmitting(false);
                  },
                  onFail: (error) => {
                    console.log(error, "Error adding loan application");
                    toast.error("Error submitting loan application", {
                      position: "top-right",
                      autoClose: 3000,
                      hideProgressBar: false,
                      closeOnClick: true,
                      pauseOnHover: true,
                      draggable: true,
                      progress: undefined,
                      style: { marginTop: "60px" },
                    });
                    setSubmitting(false);
                  },
                });
              },
            });
          } catch (error) {
            console.error("Error checking loan application:", error);
            setSubmitting(false);
          }
        }
      }
      if (!otpVerification) {
        // Scroll to OTP field when verification is required
        const otpElement = document.querySelector('input[name="OTP"]');
        if (otpElement) {
          otpElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
          });
          setTimeout(() => {
            otpElement.focus();
          }, 500);
        }
        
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
    }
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
    
    // Clear constitution error when value is selected
    if (value && value.trim() !== "") {
      setInputError((prev) => ({
        ...prev,
        constitution: "",
      }));
    }
  };
  const gstPortal = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  useEffect(() => {
    const sendOtp = async () => {
      if (isValidMobile(formData.mobile_number)) {
        try {
          const generatedOtp = Math.floor(1000 + Math.random() * 9000);
          setOtp(generatedOtp);

          const url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${formData.mobile_number}&from=AMBITF&text=DO NOT SHARE! Your one time password to apply for business loan with Ambit Finvest is ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;

          try {
            const response = await axios.get(url);
            setOtpSent(true);
          } catch (error) {
          } finally {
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
  }, [formData.mobile_number]);

  useEffect(() => {
    if (enteredOtp == otp) {
      setOtpVerification(true);
      setTick(true);
      
      // Clear OTP error when verification is successful
      setInputError((prev) => ({
        ...prev,
        otp: "",
      }));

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
    } else {
      setOtpVerification(false);
    }
  }, [enteredOtp]);

  return (
    <div className="pt-[65px] md:pt-[75px] lg:pt-[85px] xl:pt-[65px] showHeader">
      <div className="lg:flex w-screen relative flex-col justify-start items-end">
        <div className="absolute top-0 left-0 w-full hidden lg:block h-full z-0 ">
          <BusinessLoanBanner />
        </div>
        <div className=" w-full lg:hidden block h-[350px] md:h-[500px] z-0 ">
          <SecureBusinessLoanBannerMob />
        </div>

        <div className="pt-8 md:pt-10 z-10 lg:max-w-[42%] lg:mr-6">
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
                          {inputError.first_name && (
                            <p className="error absolute text-[9px] text-red-500 mt-1">
                              {inputError.first_name}
                            </p>
                          )}
                        </div>
                        <div className="relative !w-full">
                          <SimpleInput
                            label=""
                            type="date"
                            name="dob"
                            placeholder="DD/MM/YYYY"
                            value={selectedDate}
                            onChange={handleDateChange}
                            placeholderStyle="text-gray-500"
                          />
                          {inputError.dob && (
                            <p className="error absolute text-[9px] text-red-500 mt-1">
                              {inputError.dob}
                            </p>
                          )}
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Mobile"
                            type="number"
                            name="mobile_number"
                            placeholder="Mobile Number"
                            value={formData.mobile_number}
                            onChange={InputValue}
                            disabled={otpVerification}
                          />
                          {inputError.mobile_number && (
                            <p className="error absolute text-[9px] text-red-500 mt-3">
                              {inputError.mobile_number}
                            </p>
                          )}
                          <p className="absolute text-[8px]">
                            {otpVerification 
                              ? "(Mobile number verified)" 
                              : "(OTP for verification will be sent to this mobile number)"
                            }
                          </p>
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="One Time Password"
                            type="number"
                            name="OTP"
                            placeholder="OTP"
                            value={enteredOtp}
                            onChange={(e) => {
                              setEnteredOtp(e.target.value);
                              // Clear OTP error when user starts typing
                              if (e.target.value && e.target.value.trim() !== "") {
                                setInputError((prev) => ({
                                  ...prev,
                                  otp: "",
                                }));
                              }
                            }}
                            tick={tick}
                          />
                          {inputError.otp && (
                            <p className="error absolute text-[9px] text-red-500 mt-1">
                              {inputError.otp}
                            </p>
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
                          {inputError.email && (
                            <p className="error absolute text-[9px] text-red-500 mt-1">
                              {inputError.email}
                            </p>
                          )}
                        </div>
                        <div className="relative ">
                          <SimpleInput
                            label="Pin Code"
                            type="number"
                            name="pin_code"
                            placeholder="Pin Code"
                            value={formData.pin_code}
                            onChange={InputValue}
                            onInput={preventInput}
                          />
                          {inputError.pin_code && (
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
                          {inputError.city_name && (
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
                          {inputError.state_name && (
                            <p className="error absolute text-[9px] text-red-500 mt-1">
                              {inputError.state_name}
                            </p>
                          )}
                        </div>
                        <div className="relative">
                          <SimpleInput
                            label="Loan Amount"
                            type="number"
                            name="loan_amount"
                            placeholder="Enter Loan Amount"
                            value={formData.loan_amount}
                            onChange={handleLoanAmountChange}
                            min="500000"
                          />
                          {inputError.loan_amount && (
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
                          {inputError.constitution && (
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
                          {inputError.ownership_proof && (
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
                          {inputError.number_of_years_in_business && (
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
                          {inputError.business_annual_turnover && (
                              <p className="error absolute text-[9px] text-red-500 mt-1">
                                {inputError.business_annual_turnover}
                              </p>
                            )}
                        </div>
                        <div className="relative col-span-1 md:col-span-2">
                          <label className="block font-medium text-sm md:mb-2 mb-6 mt-4">
                            Is Your Business Registered On the GST Portal?
                          </label>
                          <div className="flex items-center gap-x-3 border-b pb-2 border-gray-400 mt-4">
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
                                    formData.is_gst_registered === option.value
                                  }
                                  onChange={(e) => InputValue(e)}
                                  className="form-radio text-[#2c3e50]"
                                />
                                <span>{option.label}</span>
                              </label>
                            ))}
                            {inputError.is_gst_registered && (
                                <p className="error text-[9px] text-red-500 mt-1">
                                  {inputError.is_gst_registered}
                                </p>
                              )}
                          </div>
                          <div className="flex justify-center py-4 w-full items-center col-span-1">
                            <button
                              type="submit"
                              className={`bg-[#f30402] text-white font-bold py-2 px-8 rounded-full transition-colors duration-200 ${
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
      <WhyChooseUs />
      <ToastContainer />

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
  );
};

export default Vyapar;
