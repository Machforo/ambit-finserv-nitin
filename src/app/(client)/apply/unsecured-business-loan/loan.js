"use client";
import React, { useEffect, useState } from "react";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import SelectionInput from "@/src/components/SelectionInput";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
// import VyaparLoanApply from "@/src/assets/images/udyamLoanApply.jpg";
// import VyaparLoanApply from "@/src/assets/images/document-upload/newLeadBanner.webp";
// import VyaparLoanApply2 from "@/src/assets/images/document-upload/newDesign-mobile-view.webp";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import axios from "axios";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import { useRouter, useSearchParams } from "next/navigation";
import UnSecureBusinessLoanBanner from "@/src/components/Banner-affiliate/UnSecureBanner";
import UnSecureBusinessLoanBannerMob from "@/src/components/Banner-affiliate/UnSecureBannerMob";

const Udyam = () => {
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
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedComms, setAgreedComms] = useState(false);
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
    ownership_proof: "",
    is_gst_registered: "",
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
    ownership_proof: "",
    is_gst_registered: "",
    otp: "",
    terms: "",
    communications: "",
  });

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

    if (!formData.is_gst_registered) {
      errors.is_gst_registered = "GST Registration is required";
    }

    // Add OTP validation
    if (!enteredOtp || enteredOtp.toString().trim() === "") {
      errors.otp = "OTP is required";
    } else if (!otpVerification) {
      errors.otp = "OTP verification failed";
    }

    // Add checkbox validation
    if (!agreedTerms) {
      errors.terms = "Please agree to Terms and Conditions";
    }

    if (!agreedComms) {
      errors.communications = "Please agree to Communications";
    }

    setInputError(errors);

    // If there are errors, scroll to the first field with an error
    if (Object.keys(errors).length > 0) {
      scrollToFirstError(errors);
    }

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

    if (validate()) {
      if (otpVerification) {
        if (verify()) {
          // Generate lead_id (6-digit random number)
          const leadId = Math.floor(100000 + Math.random() * 900000).toString();
          
          postQuery({
            url: apiUrls?.loanApplications?.addLoanApplications,
            postData: {
              ...formData,
              lead_id: leadId, // Include lead_id in database
            },
            onSuccess: () => {
              localStorage.setItem("thankyou", "form");
              toast.success("Loan Application added successfully");
              // router.push("/thank-you");
              setTimeout(() => {
                router.push("/thank-you?type=unsecured-business-loan");
              }, 2000);
            },
            onFail: (error) => {
              console.log(error, "seterrorlog");
              toast.success("A loan application already exists", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                style: { marginTop: "60px" },
              });
              // setTimeout(() => {
              //   router.push(
              //     `/apply/unsecured-business-loan/document-upload?constitution=${formData.constitution}&ownershipProof=${formData.ownership_proof}`
              //   );
              // }, 3000);
            },
          });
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
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "4", label: "4" },
    { value: "5", label: "5" },
    { value: "6", label: "6" },
    { value: "7", label: "7" },
    { value: "8", label: "8" },
    { value: "9", label: "9" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
    { value: "13", label: "13" },
    { value: "14", label: "14" },
    { value: "15", label: "15" },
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
      if (isValidMobile(formData.mobile_number)) {
        const generatedOtp = Math.floor(1000 + Math.random() * 9000);
        setOtp(generatedOtp);

        const url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${formData.mobile_number}&from=AMBITF&text=DO NOT SHARE! Your one time password to apply for business loan with Ambit Finvest is ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;

        try {
          const response = await axios.get(url);
          console.log("OTP sent successfully:", response);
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
      }
    };

    sendOtp();
  }, [formData.mobile_number]);
  useEffect(() => {
    if (enteredOtp == otp) {
      setOtpVerification(true);
      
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
      <div className="lg:flex w-screen xl:h-[850px] relative flex-col justify-start items-end">
        <div className="absolute top-0 left-0 w-full hidden lg:block h-full z-0 ">
          <UnSecureBusinessLoanBanner />
        </div>
        <div className=" w-full lg:hidden block h-[300px] lg:h-[550px] md:h-[500px] z-0 ">
          <UnSecureBusinessLoanBannerMob />
        </div>
        <div className="pt-8 md:pt-10 z-10 w-full lg:max-w-[39%] lg:mr-6">
          <div className="">
            <div className="w-[100%] py-[10px] px-[25px] xl:mt-16 rounded-[20px] border-solid border-[#ccc] shadow-lg my-[20px] bg-white">
              {/* {page === 1 && ( */}
              <>
                <h1 className="uppercase text-md font-semibold text-center my-1">
                  Unsecured Business Loan (Udyam Loan)
                </h1>
                <h2 className="uppercase text-sm font-normal text-[#000] mb-2 whitespace-nowrap text-center">
                  <span className="text-[#000] font-normal">
                    {/* Loan Application Form Personal <br />
                      Information (1/2) */}
                    Loan Application Form <br />
                  </span>
                </h2>
                <form className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                  <div>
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.first_name}
                      </p>
                    )}
                  </div>
                  <div className="relative">
                    <SimpleInput
                      label=""
                      type="date"
                      name="dob"
                      placeholder="Date of Birth"
                      value={selectedDate}
                      onChange={handleDateChange}
                      placeholderStyle="text-gray-500"
                    />
                    {inputError.dob && (
                      <p className="error absolute text-[10px] text-red-500 mt-1">
                        {inputError.dob}
                      </p>
                    )}
                  </div>
                  <div className="">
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.mobile_number}
                      </p>
                    )}
                    <p className="absolute text-[8px]">
                      {otpVerification
                        ? "(Mobile number verified)"
                        : "(OTP for verification will be sent to this mobile number)"}
                    </p>
                  </div>
                  <div className="">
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
                    />
                    {inputError.otp && (
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.otp}
                      </p>
                    )}
                  </div>
                  <div>
                    <SimpleInput
                      label="Email"
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={InputValue}
                    />
                    {inputError.email && (
                      <p className="error absolute text-[10px] text-red-500">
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.pin_code}
                      </p>
                    )}
                  </div>
                  <div className="">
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.city_name}
                      </p>
                    )}
                  </div>
                  <div className="">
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.state_name}
                      </p>
                    )}
                  </div>
                  <div className="">
                    <SimpleInput
                      label="Loan Amount"
                      type="number"
                      name="loan_amount"
                      placeholder="Enter Loan Amount"
                      value={formData.loan_amount}
                      onChange={InputValue}
                    />
                    {inputError.loan_amount && (
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.loan_amount}
                      </p>
                    )}
                  </div>
                  <div className="">
                    <SelectionInput
                      label="Select Constitution"
                      type="select"
                      name="constitution"
                      options={entityOptions}
                      placeholder="Select Constitution"
                      value={formData.constitution}
                      onChange={handleConstitutionChange}
                    />
                    {inputError.constitution && (
                      <p className="error text-[10px] text-red-500">
                        {inputError.constitution}
                      </p>
                    )}
                  </div>
                  <div>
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
                      <p className="error absolute text-[10px] text-red-500">
                        {inputError.ownership_proof}
                      </p>
                    )}
                  </div>
                  <div className="">
                    <SelectionInput
                      label="No of Years in Yours Business"
                      type="number"
                      name="number_of_years_in_business"
                      options={numbers}
                      placeholder="No of Years in Yours Business"
                      value={formData.number_of_years_in_business}
                      onChange={InputValue}
                    />
                    {inputError.number_of_years_in_business && (
                      <p className="error text-[10px] text-red-500">
                        {inputError.number_of_years_in_business}
                      </p>
                    )}
                  </div>
                  {/* <div className="">
                    <SelectionInput
                      label="Is Your Business Registered On the GST Portal?"
                      type="text"
                      name="gst_portal"
                      options={gstPortal}
                      placeholder="Is Your Business Registered On the GST Portal?*"
                      value={formData.gst_portal}
                      onChange={InputValue}
                    />
                    <p className="error text-[10px]">{inputError.gstPortal}</p>
                  </div> */}
                  {/* <div className="">
                    <label className="block font-medium text-sm md:mb-2 mb-3 ">
                      Is Your Business Registered On the GST Portal?
                    </label>
                    <div className="flex items-center gap-x-3 border-b-2 pb-2 border-gray-300">
                      {gstPortal.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            name="gst_portal"
                            value={option.value}
                            checked={formData.gst_portal === option.value}
                            onChange={(e) => InputValue(e)}
                            className="form-radio text-[#2c3e50]"
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                    <p className="error text-[10px] mt-1 text-red-500">
                      {inputError.gstPortal}
                    </p>
                  </div> */}
                </form>
                <>
                  <div className=" pt-4">
                    <label className="block font-medium text-sm md:mb-2 mb-3 ">
                      Is Your Business Registered On the GST Portal?
                    </label>
                    <div className="flex items-center gap-x-3 border-b pb-2 border-gray-400">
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
                    </div>
                    <p className="error text-[10px] mt-1 text-red-500">
                      {inputError.is_gst_registered}
                    </p>
                  </div>
                  <label className="flex items-start md:items-center cursor-pointer mt-4 pt-1 md:mt-0 md:mb-2 mb-3 ">
                    <input
                      type="checkbox"
                      required
                      checked={agreedTerms}
                      onChange={(e) => {
                        setAgreedTerms(e.target.checked);
                        // Clear terms error when checkbox is checked
                        if (e.target.checked) {
                          setInputError(prev => ({ ...prev, terms: "" }));
                        }
                      }}
                    />
                    <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                      I agree to{" "}
                      <span
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent parent h1 click
                          setOpenModal(true);
                        }}
                        className="text-red-500 cursor-pointer"
                      >
                        Terms and Conditions
                      </span>{" "}
                      and authorize Ambit Finvest to contact me.
                    </h1>
                  </label>
                  {inputError.terms && (
                    <p className="error text-[10px] text-red-500 mb-2">
                      {inputError.terms}
                    </p>
                  )}
                  <div className="flex items-start md:items-center">
                    <label className="flex items-start cursor-pointer w-full">
                      <input
                        type="checkbox"
                        required
                        className="text-[#f30402] mt-1"
                        checked={agreedComms}
                        onChange={(e) => {
                          setAgreedComms(e.target.checked);
                          // Clear communications error when checkbox is checked
                          if (e.target.checked) {
                            setInputError(prev => ({ ...prev, communications: "" }));
                          }
                        }}
                      />
                      <span className="md:text-[0.65rem] text-base italic leading-5 ml-2 select-none">
                        I agree to receive communications and authorize Ambit
                        Finvest to contact me through SMS, Mail and Whatsapp.
                      </span>
                    </label>
                  </div>
                  {inputError.communications && (
                    <p className="error text-[10px] text-red-500 mt-1">
                      {inputError.communications}
                    </p>
                  )}
                </>
              </>
              {/* )} */}
              {/* {page === 2 && (
                <>
                  <h1 className="uppercase text-2xl font-bold text-center my-4">
                    Secured Business Loan (Udyam Loan)
                  </h1>
                  <h2 className="uppercase text-xl font-normal text-[#000] mb-5 whitespace-nowrap text-center my-2">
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
              )} */}
              {/* {page === 2 && (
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
              )} */}
              <div className="flex justify-center pt-1">
                {/* {page === 2 && (
                  <button
                    type="button"
                    onClick={() => setPage(1)}
                    className="bg-gray-500 text-white font-bold py-2 px-4 rounded mr-2"
                  >
                    Back
                  </button>
                )} */}
                {/* <button
                  type="submit"
                  onClick={handleSubmit}
                  className="bg-[#f30402] mt-4 md:mt-0 text-white font-bold py-2 px-4 rounded"
                >
                  {page === 1 ? "Save & Continue" : "Submit"}
                  Submit
                </button> */}
                <button
                  type="submit"
                  className={`bg-[#f30402] text-white font-bold py-2 px-8 rounded-full transition-colors duration-200 ${
                    loading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-[#d40302]"
                  }`}
                  disabled={loading}
                  onClick={handleSubmit}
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
          </div>
        </div>
      </div>
      <WhyChooseUs />
      <ToastContainer />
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
    </div>
  );
};

export default Udyam;
