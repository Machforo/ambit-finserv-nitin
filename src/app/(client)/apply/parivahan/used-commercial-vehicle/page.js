"use client";
import React, { useState } from "react";
import "./apply.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SimpleInput from "@/src/components/simpleInput";
import NewsLetter from "@/src/components/newsLetter";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import SelectionInput from "@/src/components/SelectionInput";
import Image from "next/image";
import First from "../../../../../assets/images/heroIcons/quickk.png";
import second from "../../../../../assets/images/heroIcons/minimum.png";
import third from "../../../../../assets/images/heroIcons/attRates.png";
import ParivahanLoanApply from "@/src/assets/images/ParivahanLoanApply.jpg";

const UsedCommercialVehicle = () => {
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
  });

  const InputValue = (e) => {
    setUserInput({ ...userInput, [e.target.name]: e.target.value });
  };
  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
    // You can perform any additional actions here based on the updated date
  };
  const validate = () => {
    const errors = {};

    if (!userInput.firstName.trim()) {
      errors.firstName = "First Name is required";
    }

    if (!userInput.lastName.trim()) {
      errors.lastName = "Last Name is required";
    }

    if (!userInput.Email.trim()) {
      errors.Email = "Email is required";
    } else if (!isValidEmail(userInput.Email)) {
      errors.Email = "Invalid Email";
    }

    if (!userInput.Mobile.trim()) {
      errors.Mobile = "Mobile Number is required";
    } else if (!isValidMobile(userInput.Mobile)) {
      errors.Mobile = "Invalid Mobile Number";
    }

    if (!userInput.city.trim()) {
      errors.city = "City is required";
    }

    if (!userInput.state.trim()) {
      errors.state = "State is required";
    }

    if (!userInput.pin_code.trim()) {
      errors.pin_code = "Pin-Code is required";
    } else if (!isValidPin(userInput.pin_code)) {
      errors.pin_code = "Invalid pin code";
    }

    setInputError(errors);
    console.log(Object.keys(errors));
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

    if (validate()) {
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
      if (page == 1) setPage(2);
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
  ];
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
          <img src={ParivahanLoanApply.src} className=" h-full" />
        </div>
        <div className="md:w-[47%] md:pt-20 mr-10 md:mr-0">
          <div className="apply-container ">
            <div className="form-container bg-white">
              {page == 1 && (
                <>
                  <h1 className="uppercase text-md font-semibold text-center my-1">
                    Parivahan Loans (Used Commercial Vehicle)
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
                        name="firstName"
                        placeholder="First Name*"
                        value={userInput.firstName}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.firstName}</p>
                      <SimpleInput
                        label="Last Name"
                        type="text"
                        name="lastName"
                        placeholder="Last Name*"
                        value={userInput.lastName}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.lastName}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Middle Name"
                        type="text"
                        name="middleName"
                        placeholder="Middle Name"
                        value={userInput.middleName}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.middleName}</p>

                      <SimpleInput
                        label="Email"
                        type="email"
                        name="Email"
                        placeholder="Email*"
                        value={userInput.Email}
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
                         value={userInput.Company}
                        onChange={InputValue}
                           />
                      <p className="error">{inputError.Address}</p> */}
                      <SimpleInput
                        label="Date Of Birth"
                        type="date"
                        name="Date Of Birth"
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
                        value={userInput.otp}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.otp}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Mobile"
                        type="number"
                        name="Mobile"
                        placeholder="Mobile number"
                        value={userInput.Mobile}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.Mobile}</p>
                      <SimpleInput
                        label="Personal PAN"
                        type="text"
                        name="PAN"
                        placeholder="PAN number"
                        value={userInput.pan}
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
                                value={userInput.dob}
                                onChange={InputValue}
                              />
                              <p className="error">{inputError.dob}</p> */}
                      <SimpleInput
                        label="Aadhar Number"
                        type="number"
                        name="Aadhar Number"
                        placeholder="Aadhar Number"
                        value={userInput.aadhar}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.aadhar}</p>

                      <SimpleInput
                        label="Pin.Code"
                        type="number"
                        name="pin_code"
                        placeholder="Pin code"
                        value={userInput.pin_code}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.pin_code}</p>
                    </div>
                    <div className="flex-item">
                      <SimpleInput
                        label="Driving License"
                        type="text"
                        name="Driving License"
                        placeholder="Driving License Number"
                        value={userInput.driving}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.driving}</p>

                      <SimpleInput
                        label="City"
                        type="text"
                        name="city"
                        placeholder="City name"
                        value={userInput.city}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.city}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="State"
                        type="text"
                        options={indianStates}
                        name="state"
                        placeholder="State name"
                        value={userInput.state}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.state}</p>
                      <SelectionInput
                        label="Loan Duration"
                        type="number"
                        name="Loan Duration"
                        options={numbers}
                        placeholder="Loan Duration"
                        value={userInput.loanDuration}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.loanDuration}</p>
                      {/* <SimpleInput
                          label="Personal PAN"
                          type="text"
                          name="PAN"
                          placeholder="Enter your PAN number"
                          value={userInput.pan}
                          onChange={InputValue}
                        />
                        <p className="error">{inputError.pan}</p> */}
                      {/* <SimpleInput
                          label="One Time Password"
                          type="number"
                          name="OTP"
                          placeholder="Enter your OTP"
                          value={userInput.otp}
                          onChange={InputValue}
                        />
                        <p className="error">{inputError.otp}</p> */}
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Loan Amount"
                        type="text"
                        name="Loan Amount"
                        placeholder="Loan Amount"
                        value={userInput.loanAmount}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.loanAmount}</p>
                      <SelectionInput
                        label="Resident Ownership"
                        type="text"
                        options={[
                          { value: "owned", label: "Owned" },
                          { value: "rent", label: "Rent" },
                        ]}
                        name="Resident Ownership"
                        placeholder="Resident Ownership"
                        value={userInput.residentOwnership}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.residentOwnership}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Customer Profile"
                        type="text"
                        name="Profile"
                        options={[
                          {
                            value: "Driver Cum Owner",
                            label: "Driver Cum Owner",
                          },
                          {
                            value: "Fleet Owner/Transpoter",
                            label: "Fleet Owner/Transpoter",
                          },
                        ]}
                        placeholder="Customer Profile"
                        value={userInput.profile}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.profile}</p>
                    </div>
                  </form>
                </>
              )}
              {page == 2 && (
                <>
                  <h1 className="uppercase text-2xl font-bold text-center my-4">
                    Parivahan Loans (Used Commercial Vehicle)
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
                        name="BusinessName"
                        placeholder="Business Name"
                        value={userInput.businessName}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.businessName}</p>

                      <SimpleInput
                        label="Last 12 months sales"
                        type="number"
                        name="sales"
                        placeholder="Enter Last 12 months sales"
                        value={userInput.sales}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.sales}</p>
                    </div>

                    <div className="flex-item">
                      <SimpleInput
                        label="Business Pincode"
                        type="number"
                        name="pincode"
                        placeholder="Business Pincode"
                        value={userInput.businessPincode}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.businessPincode}</p>

                      <SelectionInput
                        label="Select constitution"
                        type="select"
                        name="constitution"
                        options={entityOptions}
                        placeholder="Select constitution"
                        value={userInput.constitution}
                        onChange={InputValue}
                      />
                      <p className="error">{inputError.constitution}</p>
                    </div>
                    <div className="flex-item">
                      <SelectionInput
                        label="Number of Years in Business"
                        type="number"
                        name="YearsInBusiness"
                        options={numbers}
                        placeholder="Number of Years in Business"
                        value={userInput.YearsInBusiness}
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
                  Save & Continue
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
export default UsedCommercialVehicle;
