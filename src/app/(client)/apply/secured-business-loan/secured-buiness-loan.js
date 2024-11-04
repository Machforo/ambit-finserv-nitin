"use client";
import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import SelectionInput from "@/src/components/SelectionInput";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import VyaparLoanApply from "@/src/assets/images/VyaparLoanApply.png";
import "./apply.css";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import axios from "axios";
import { numberToIndianFormat } from "@/src/utils/commaFormate";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import { useRouter, useSearchParams } from "next/navigation";
// Define validation schema with yup
const schemaStep1 = yup.object().shape({
  firstName: yup.string().required("First Name is required"),
  lastName: yup.string().required("Last Name is required"),
  Email: yup.string().email("Invalid Email").required("Email is required"),
  Mobile: yup
    .string()
    .matches(/^[0-9]{10}$/, "Invalid Mobile Number")
    .required("Mobile Number is required"),
  pin_code: yup
    .string()
    .matches(/^[0-9]{6}$/, "Invalid pin code")
    .required("Pin-Code is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  loanAmount: yup.string().required("Loan Amount is required"),
  loanDuration: yup.string().required("Loan Duration is required"),
});

const schemaStep2 = yup.object().shape({
  businessName: yup.string().required("Business Name is required"),
  sales: yup.number().required("Last 12 months sales is required"),
  businessPincode: yup
    .string()
    .matches(/^[0-9]{6}$/, "Invalid pin code")
    .required("Business Pincode is required"),
  constitution: yup.string().required("Select constitution is required"),
  YearsInBusiness: yup
    .string()
    .required("Number of Years in Business is required"),
});

const Vyapar = () => {
  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source");
  const medium = searchParams.get("utm_medium");
  const campaign = searchParams.get("utm_campaign");
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [otp, setOtp] = useState();
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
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

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    dob: "",
    mobile_number: "",
    pan_number: "",
    pin_code: "",
    city_name: "",
    state_name: "",
    loan_amount: "",
    loan_duration: "",

    business_name: "",
    business_pincode: "",
    last_twelve_month_sales: "",
    constitution: "",
    number_of_years_in_business: "",
    loan_type: "Vyapar Loan",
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
    middleName: "",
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
    // dob: "",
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
    middleName: "",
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
    // dob: "",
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
    if (e.target.name === "first_name" || e.target.name === "last_name") {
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

    if (age < 21 || age > 60) {
      errors.dob = "Age should be between 21 and 60";
    }

    if (!formData.first_name.trim()) {
      errors.firstName = "First Name is required";
    }
    if (formData.city_name.trim().length < 2) {
      errors.city = "Complete City Name is required";
    }
    if (!validatePanCard(formData.pan_number)) {
      errors.pan = "Enter valid pan number";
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
  const router = useRouter();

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

              toast.success("Thank you for submitting your details! Our representative will reach out shortly from 1409331009. Kindly save this number to recognize the call.");
              toast.success("Requst submitted successfully!", {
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
            onFail: (error) => {
              console.log(error,"seterrorlog");
              toast.error("A loan application with this mobile number already exists", {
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
    { value: "proprietary", label: "Proprietary" },
    { value: "trust", label: "Trust" },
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
    <div className="pt-[65px]">
      <div className="md:flex w-screen relative">
        <div className="md:w-[50%] py-4">
          <img src={VyaparLoanApply.src} className="h-full object-cover" />
        </div>
        <div className="md:w-[47%] md:pt-20 mr-10 md:mr-0">
          <div className="apply-container">
            <div className="form-container bg-white">
              {page === 1 && (
                <>
                  <h1 className="uppercase text-md font-semibold text-center my-1">
                    Secured Business Loan (Vyapar Loan)
                  </h1>
                  <h2 className="uppercase text-sm font-normal text-[#000] mb-2 whitespace-nowrap text-center">
                    <span className="text-[#000] font-normal">
                      Loan Application Form Personal <br />
                      Information (1/2)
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
                      <div className="relative ">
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
                      <div className="relative ">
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
                      <div className="relative ">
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
                      <div className="relative ">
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
                      <div className="relative ">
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
                      <div className="relative ">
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
                    </div>
                  </form>
                </>
              )}
              {page === 2 && (
                <>
                  <h1 className="uppercase text-2xl font-bold text-center my-4">
                    Secured Business Loan (Vyapar Loan)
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
                {page === 2 && (
                  <button
                    type="button"
                    onClick={() => setPage(1)}
                    className="bg-gray-500 text-white font-bold py-2 px-4 rounded mr-2"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="bg-[#f30402] text-white font-bold py-2 px-4 rounded"
                >
                  {page === 1 ? "Save & Continue" : "Submit"}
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

export default Vyapar;
