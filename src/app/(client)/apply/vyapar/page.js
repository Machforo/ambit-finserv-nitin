"use client";
import React, { useState } from "react";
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
  YearsInBusiness: yup.string().required("Number of Years in Business is required"),
});

const Vyapar = () => {
  const [page, setPage] = useState(1);

  const methods = useForm({
    resolver: yupResolver(page === 1 ? schemaStep1 : schemaStep2),
    mode: "onBlur",
  });

  const { handleSubmit, errors } = methods;

  const onSubmit = (data) => {
    console.log("Form data on submit:", data);  // Log the form data
    if (page === 1) {
      setPage(2);
    } else {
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
      // Final submission logic
      console.log("Final form data:", data);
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

  return (
    <div className="pt-[65px]">
      <div className="md:flex w-screen relative">
        <div className="md:w-[50%] py-4">
          <img src={VyaparLoanApply.src} className="h-full" />
        </div>
        <div className="md:w-[47%] md:pt-20 mr-10 md:mr-0">
          <div className="apply-container">
            <div className="form-container bg-white">
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                  {page === 1 && (
                    <>
                      <h1 className="uppercase text-md font-semibold text-center my-1">
                        Vyapar Loans (Secured Business Loans)
                      </h1>
                      <h2 className="uppercase text-sm font-normal text-[#000] mb-2 whitespace-nowrap text-center">
                        <span className="text-[#000] font-normal">
                          Loan Application Form Personal <br />
                          Information (1/2)
                        </span>
                      </h2>
                      <div className="flex-container">
                        <div className="flex-item">
                          <SimpleInput
                            label="First Name"
                            type="text"
                            name="firstName"
                            placeholder="First Name*"
                          />
                          <p className="error">{errors?.firstName?.message}</p>

                          <SimpleInput
                            label="Email"
                            type="email"
                            name="Email"
                            placeholder="Email*"
                          />
                          <p className="error">{errors?.Email?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SimpleInput
                            label="Last Name"
                            type="text"
                            name="lastName"
                            placeholder="Last Name*"
                          />
                          <p className="error">{errors?.lastName?.message}</p>

                          <SimpleInput
                            label="Date Of Birth"
                            type="date"
                            name="Date Of Birth"
                            placeholder="DD/MM/YYYY"
                          />
                          <p className="error">{errors?.dob?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SimpleInput
                            label="Mobile"
                            type="number"
                            name="Mobile"
                            placeholder="Mobile Number"
                          />
                          <p className="error">{errors?.Mobile?.message}</p>

                          <SimpleInput
                            label="Personal PAN"
                            type="text"
                            name="PAN"
                            placeholder="PAN number"
                          />
                          <p className="error">{errors?.pan?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SimpleInput
                            label="One Time Password"
                            type="number"
                            name="OTP"
                            placeholder="OTP"
                          />
                          <p className="error">{errors?.otp?.message}</p>

                          <SimpleInput
                            label="Pin.Code"
                            type="number"
                            name="pin_code"
                            placeholder="Pin Code"
                          />
                          <p className="error">{errors?.pin_code?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SimpleInput
                            label="City"
                            type="text"
                            name="city"
                            placeholder="City Name"
                          />
                          <p className="error">{errors?.city?.message}</p>

                          <SimpleInput
                            label="Loan Amount"
                            type="text"
                            name="loanAmount"
                            placeholder="Enter Loan Amount"
                          />
                          <p className="error">{errors?.loanAmount?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SelectionInput
                            label="State"
                            type="text"
                            name="state"
                            options={indianStates}
                            placeholder="State"
                          />
                          <p className="error">{errors?.state?.message}</p>

                          <SelectionInput
                            label="Loan Duration"
                            type="number"
                            name="loanDuration"
                            options={numbers}
                            placeholder="Enter Loan Duration"
                          />
                          <p className="error">{errors?.loanDuration?.message}</p>
                        </div>
                      </div>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <h1 className="uppercase text-2xl font-bold text-center my-4">
                        Vyapar Loans (Secured Business Loans)
                      </h1>
                      <h2 className="uppercase text-xl font-normal text-[#000] mb-5 whitespace-nowrap text-center my-2">
                        <span className="text-[#000] font-normal">
                          Loan Application Form - Personal Information (2/2)
                        </span>
                      </h2>
                      <div className="flex-container">
                        <div className="flex-item">
                          <SimpleInput
                            label="Business Name"
                            type="text"
                            name="businessName"
                            placeholder="Business Name"
                          />
                          <p className="error">{errors?.businessName?.message}</p>

                          <SimpleInput
                            label="Last 12 months sales"
                            type="number"
                            name="sales"
                            placeholder="Enter Last 12 months sales"
                          />
                          <p className="error">{errors?.sales?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SimpleInput
                            label="Business Pincode"
                            type="number"
                            name="businessPincode"
                            placeholder="Business Pincode"
                          />
                          <p className="error">{errors?.businessPincode?.message}</p>

                          <SelectionInput
                            label="Select constitution"
                            type="select"
                            name="constitution"
                            placeholder="Select constitution"
                            options={entityOptions}
                          />
                          <p className="error">{errors?.constitution?.message}</p>
                        </div>
                        <div className="flex-item">
                          <SelectionInput
                            label="Number of Years in Business"
                            type="number"
                            name="YearsInBusiness"
                            options={numbers}
                            placeholder="Number of Years in Business"
                          />
                          <p className="error">{errors?.YearsInBusiness?.message}</p>
                        </div>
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
                        Previous
                      </button>
                    )}
                    <button
                      type="submit"
                      className="bg-[#f30402] text-white font-bold py-2 px-4 rounded"
                    >
                      {page === 1 ? "Save & Continue" : "Submit"}
                    </button>
                  </div>
                </form>
              </FormProvider>
            </div>
          </div>
        </div>
      </div>
      <WhyChooseUs />
      <ToastContainer />
    </div>
  );
};

export default Vyapar;
