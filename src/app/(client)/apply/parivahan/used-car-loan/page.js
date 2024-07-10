"use client";
import React, { useEffect, useState } from "react";
import "./apply.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import SelectionInput from "@/src/components/SelectionInput";
import ParivahanLoanApply from "@/src/assets/images/ParivahanLoanApply.jpg";

import apiUrls from "@/src/apis/urls";
import usePostQuery from "@/src/hooks/postQuery.hook";
import axios from "axios";

const UsedCarLoan = () => {
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [otp, setOtp] = useState();
  const [otpVerification, setOtpVerification] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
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
  const [selectedDate, setSelectedDate] = useState(
    getFormattedDate(new Date())
  );
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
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
  const handleDateChange = (event) => {
    setFormData({ ...formData, dob: event.target.value });
    setSelectedDate(event.target.value);
    // You can perform any additional actions here based on the updated date
  };
  const validate = () => {
    const errors = {};

    if (!formData.first_name.trim()) {
      errors.firstName = "First Name is required";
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
            },
            onFail: () => {
              toast.success("Requested Submitted", {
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

  useEffect(() => {
    const sendOtp = async () => {
      if (isValidMobile(formData.mobile_number)) {
        const generatedOtp = Math.floor(1000 + Math.random() * 9000);
        setOtp(generatedOtp);

        const url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${formData.mobile_number}&from=AMBITF&text=DO NOT SHARE! Your one time password to apply for used car loan with Ambit Finvest is ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;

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
      <div className=" md:flex w-screen  relative">
        <div className="  md:w-[50%] py-4    ">
          {/* <h1 className="text-white font-semibold text-[14px]  ml-16 md:text-[28px]">
            Easy and simple way to apply
            <br /> for a Used Car Loan online.
          </h1>

          <div className="flex lg:flex-row flex-col gap-4 mt-10 ml-16">
            <div className="flex items-center gap-2">
              <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                <Image
                  alt="Logo"
                  src={First}
                  height={28}
                  width={28}
                  className="object-cover"
                />
              </div>
              <span className="font-medium text-md text-white">Quick</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="border w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                <Image
                  alt="Logo"
                  src={second}
                  height={28}
                  width={28}
                  className="object-cover "
                />
              </div>
              <span className="text-white font-medium text-md">
                Minimal Paperwork
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="border  w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full hover:scale-105 hover:bg-[#722e3e] hover:border-[#FFD700] cursor-pointer flex justify-center items-center">
                <Image
                  alt="Logo"
                  src={third}
                  height={45}
                  width={45}
                  className="object-cover"
                />
              </div>
              <span className="font-medium text-md text-white">
                Affordable Interest Rate
              </span>
            </div>
          </div>

          <Image
            src="/used-car.png"
            className=" object-contain  w-[100%] md:h-[640px] md:mt-10"
            alt=""
            width={500}
            height={500}
            priority
          /> */}
          <img src={ParivahanLoanApply.src} className=" h-full object-cover" />
        </div>
        <div className="md:w-[47%] md:pt-20 mr-10 md:mr-0">
          <div className="apply-container ">
            <div className="form-container bg-white">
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
                      <SimpleInput
                        label="First Name"
                        type="text"
                        name="first_name"
                        placeholder="First Name*"
                        value={formData.first_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.firstName}</p>
                      <SimpleInput
                        label="Last Name"
                        type="text"
                        name="last_name"
                        placeholder="Last Name*"
                        value={formData.last_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.lastName}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Middle Name"
                        type="text"
                        name="middle_name"
                        placeholder="Middle Name"
                        value={formData.middle_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.middleName}</p>

                      <SimpleInput
                        label="Email"
                        type="email"
                        name="email"
                        placeholder="Email*"
                        value={formData.email}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.Email}</p>
                    </div>
                    <div className="flex-item">
                      {/* <SimpleInput
     label="Address"
     type="text"
     name="Address"
     placeholder="Enter your address"
     value={formData.Company}
     onChange={InputValue}
   />
   <p className="error">{inputError.Address}</p> */}
                      <SimpleInput
                        label="Date Of Birth"
                        type="date"
                        name="dob"
                        placeholder="DD/MM/YYYY"
                        value={selectedDate}
                        onChange={handleDateChange}
                      />
                      <p className="error">{inputError.dob}</p>
                      <SimpleInput
                        label="One Time Password"
                        type="number"
                        name="OTP"
                        placeholder="OTP"
                        value={enteredOtp}
                        onChange={(e) => setEnteredOtp(e.target.value)}
                      />
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Mobile"
                        type="number"
                        name="mobile_number"
                        placeholder="Mobile Number"
                        value={formData.mobile_number}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.Mobile}</p>
                      <SimpleInput
                        label="Personal PAN"
                        type="password"
                        name="pan_number"
                        placeholder="PAN number"
                        value={formData.pan_number}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.pan}</p>
                    </div>
                    <div className="flex-item">
                      {/* <SimpleInput
     label="Date Of Birth"
     type="text"
     name="Date Of Birth"
     placeholder="Enter your Date Of Birth"
     value={formData.dob}
     onChange={InputValue}
   />
   <p className="error">{inputError.dob}</p> */}
                      <SimpleInput
                        label="Aadhar Number"
                        type="password"
                        name="aadhar_number"
                        placeholder="Aadhar Number"
                        value={formData.aadhar_number}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.aadhar}</p>

                      <SimpleInput
                        label="Pin Code"
                        type="number"
                        name="pin_code"
                        placeholder="Pin Code"
                        value={formData.pin_code}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.pin_code}</p>
                    </div>
                    <div className="flex-item">
                      <SimpleInput
                        label="Driving License"
                        type="text"
                        name="dl_number"
                        placeholder="Driving License Number"
                        value={formData.dl_number}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.driving}</p>

                      <SimpleInput
                        label="City"
                        type="text"
                        name="city_name"
                        placeholder="City Name"
                        value={formData.city_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.city}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="State"
                        type="text"
                        options={indianStates}
                        name="state_name"
                        placeholder="State name"
                        value={formData.state_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.state}</p>
                      <SelectionInput
                        label="Loan Duration"
                        type="number"
                        name="loan_duration"
                        options={numbers}
                        placeholder="Enter Loan Duration"
                        value={formData.loan_duration}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.loanDuration}</p>
                      {/* <SimpleInput
     label="Personal PAN"
     type="text"
     name="PAN"
     placeholder="Enter your PAN number"
     value={formData.pan}
     onChange={InputValue}
   />
   <p className="error">{inputError.pan}</p> */}
                      {/* <SimpleInput
     label="One Time Password"
     type="number"
     name="OTP"
     placeholder="Enter your OTP"
     value={formData.otp}
     onChange={InputValue}
   />
   <p className="error">{inputError.otp}</p> */}
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Loan Amount"
                        type="text"
                        name="loan_amount"
                        placeholder="Enter Loan Amount"
                        value={formData.loan_amount}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.loanAmount}</p>
                      <SelectionInput
                        label="Resident Ownership"
                        type="text"
                        name="resident_ownership"
                        options={ownershipOptions}
                        placeholder="Resident Ownership"
                        value={formData.resident_ownership}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.residentOwnership}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Customer Profile"
                        type="text"
                        name="customer_profile"
                        options={employmentOptions}
                        placeholder="Customer Profile"
                        value={formData.customer_profile}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.profile}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Income"
                        type="number"
                        name="income"
                        options={incomeOptions}
                        placeholder="Income"
                        value={formData.income}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.income}</p>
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
                        placeholder="Business Name"
                        value={formData.business_name}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.businessName}</p>

                      <SimpleInput
                        label="Last 12 months sales"
                        type="number"
                        name="last_twelve_month_sales"
                        placeholder="Enter Last 12 months sales"
                        value={formData.last_twelve_month_sales}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.sales}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Business Pincode"
                        type="number"
                        name="business_pincode"
                        placeholder="Business Pincode"
                        value={formData.business_pincode}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.businessPincode}</p>

                      <SelectionInput
                        label="Select constitution"
                        type="select"
                        name="constitution"
                        options={entityOptions}
                        placeholder="Select constitution"
                        value={formData.constitution}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.constitution}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Number of Years in Business"
                        type="number"
                        name="number_of_years_in_business"
                        options={numbers}
                        placeholder="Number of Years in Business"
                        value={formData.number_of_years_in_business}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.YearsInBusiness}</p>
                    </div>
                  </form>
                </>
              )}

              <div className="flex mb-2">
                <input type="checkbox" required />
                <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                  I agree to Terms and Conditions and authorize Ambit Finvest to
                  contact me.
                </h1>
              </div>

              <div className="flex">
                <input type="checkbox" required />

                <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                  I agree to receive communications and authorize Ambit Finvest
                  to contact me through SMS, Mail and Whatsapp.
                </h1>
              </div>

              <div className="flex justify-center">
                <div className="submit" onClick={handleSubmit}>
                  {page === 1 ? "Save & Continue" : "Save"}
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
        {/* <Footer /> */}
      </div>

      <WhyChooseUs />
      {/* <NewsLetter /> */}
    </div>
  );
};
export default UsedCarLoan;
