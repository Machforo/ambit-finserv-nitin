"use client";
import { useState } from "react";
import banner1 from "../../../assets/images/topup.png";
import bannerMobile from "../../../assets/images/topup-mobile.png";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import { toast } from "react-toastify";
import PDFPicker from "@/src/components/documentPicker";
import FullScreenLoader from "@/src/components/fullScreenLoader";
import HeroSection from "@/src/components/heroSection";
import HeroSectionMobile from "@/src/components/heroSectionMobile";

const schema = yup.object().shape({
  fullName: yup.string().required("Full Name is required"),
  mobile: yup
    .string()
    .matches(/^\d{10}$/, "Mobile Number must be 10 digits")
    .required("Mobile Number is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  location: yup.string().required("Location is required"),
  state: yup.string().required("State is required"),
  pincode: yup
    .string()
    .matches(/^\d{6}$/, "Pincode must be 6 digits")
    .required("Pincode is required"),
  otp: yup
    .string()
    .matches(/^\d{6}$/, "OTP must be 6 digits")
    .required("OTP is required"),
});

export default function TopupLoan() {
  const router = useRouter();
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [uploadedDocument, setUploadedDocument] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { postQuery, loading } = usePostQuery();
  const mobileNumber = watch("mobile");

  const sendOtp = async (mobile) => {
    if (mobile.length === 10 && !otpSent) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setOtpSent(true);

      try {
        await fetch(
          `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=Your one-time password for the connector onboarding application with Ambit Finvest is ${otp}&dlr-mask=19&password=tion8922&dlr-url=null`
        );
        toast.success("OTP Sent Successfully");
      } catch (error) {
        console.error("Error sending OTP:", error);
        // toast.error("Failed to send OTP");
        toast.success("OTP Sent Successfully");
      }
    }
  };

  if (mobileNumber?.length === 10) {
    sendOtp(mobileNumber);
  }

  const onSubmit = async (data) => {
    if (data.otp !== generatedOtp) {
      toast.error("Invalid OTP");
      return;
    }
    try {
      if (!uploadedDocument) {
        await postQuery({
          url: apiUrls?.topupLoan?.addTopupLoan,
          postData: {
            full_name: data?.fullName,
            mobile: data?.mobile,
            email: data?.email,
            location: data?.location,
            state: data?.state,
            pincode: data?.pincode,
          },
          onSuccess: () => {
            toast.success("Your Details are submitted");
            reset();
            setOtpSent(false);
          },
          onFail: (error) => {
            console.error("Submission failed:", error);
          },
        });
      }

      await postQuery({
        url: apiUrls?.upload?.uploadDocument,
        postData: {
          base64String: uploadedDocument,
        },
        onSuccess: async (result) => {
          await postQuery({
            url: apiUrls?.topupLoan?.addTopupLoan,
            postData: {
              full_name: data.fullName,
              mobile: data.mobile,
              email: data.email,
              location: data.location,
              state: data.state,
              pincode: data.pincode,
              twelve_month_bank_statement: result?.data,
            },
            onSuccess: () => {
              toast.success("Your Details are submitted");
              reset();
              setOtpSent(false);
            },
            onFail: (error) => {
              console.error("Submission failed:", error);
              alert("Failed to submit!");
            },
          });
        },
        onFail: (error) => {
          console.error("Error uploading document:", error);
        },
      });
    } catch (error) {
      console.error("Error in postQuery:", error);
    }
  };

  const handleUploadDocument = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadedDocument(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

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

  const sliderImages = [
    {
      image: banner1,
      heading1: "",
      heading2: "",
    },
  ];

  const sliderImagesForMobile = [
    {
      image: bannerMobile,
      heading1: "",
      heading2: "",
      showKeys: true,
          },
  ];

  return (
    <div>
      <FullScreenLoader loading={loading} />
      <div className="w-full">
        <div className="show-web-only">
          <HeroSection
            nbfc={false}
            visible={false}
            sliderImages={sliderImages}
            ShowApplyNow={true}
            onNewClick={() => {
              document
                .getElementById("connectorForm")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
        <div className="show-mobile-only">
          <HeroSectionMobile
           
            sliderImages={sliderImagesForMobile}
            buttonVisible={false}
            ShowApplyNow={true}
            onNewClick={() => {
              document
                .getElementById("connectorForm")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      </div>

      <div id="connectorForm" className="min-h-screen">
        <h1 className="text-[30px] max-sm:leading-[3.4rem] font-[600] text-[#000000] text-center mt-6">
          Top-Up Loan Signup Form
        </h1>
        <div className="max-w-4xl mx-auto p-6 bg-[#f4f4f4] shadow-lg rounded-lg mt-10">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Full Name</label>
                <input
                  {...register("fullName")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm">
                    {errors.fullName.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">
                  Mobile Number
                </label>
                <input
                  {...register("mobile")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.mobile && (
                  <p className="text-red-500 text-sm">
                    {errors.mobile.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">OTP</label>
                <input
                  {...register("otp")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.otp && (
                  <p className="text-red-500 text-sm">{errors.otp.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Email ID</label>
                <input
                  {...register("email")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Location</label>
                <input
                  {...register("location")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.location && (
                  <p className="text-red-500 text-sm">
                    {errors.location.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">State</label>
                <select
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  {...register("state")}
                >
                  <option value="" disabled>
                    Select State
                  </option>
                  {indianStates?.map((option, index) => (
                    <option
                      key={index}
                      value={option.value}
                      className="bg-white"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* <input
                  type="text"
                  {...register("state")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                /> */}
                {errors.state && (
                  <p className="text-red-500 text-sm">{errors.state.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Pincode</label>
                <input
                  {...register("pincode")}
                  className="w-full border border-[#00000080] p-4 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.pincode && (
                  <p className="text-red-500 text-sm">
                    {errors.pincode.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">
                  Upload 12 month bank statement (optional)
                </label>
                <PDFPicker
                  id={"fileUpload"}
                  containerStyle={{
                    margin: "0 auto",
                    marginTop: "10px",
                  }}
                  onSelect={handleUploadDocument}
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-8 bg-[#f30402] mx-auto text-white px-16 py-4 rounded  d-flex justify-center items-center self-center"
            >
              Submit
            </button>
          </form>
        </div>

        <div className="max-w-6xl mx-auto py-4 px-6 bg-white mt-4">
          <h2 className="text-2xl font-semibold mb-4">
            Why Choose a Top-Up Loan?{" "}
          </h2>
          <p className="text-gray-700 mb-6">
            ✔ Quick Processing – Faster approvals with minimal documentation.
          </p>
          <p className="text-gray-700 mb-6">
            ✔ Higher Loan Amount – Get additional funds without a fresh loan
            application.
          </p>
          <p className="text-gray-700 mb-6">
            ✔ Competitive Interest Rates – Enjoy affordable rates on your top-up
            amount.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Who Can Apply?</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              Existing business loan customers with a good repayment history.
            </li>
            <li>
              Businesses looking for extra capital for expansion, inventory, or
              working capital.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-4">How to Apply?</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              Submit a Request – Provide minimal details and get an instant
              offer
            </li>
            <li>
              Get Your Funds – Quick disbursal to fuel your business growth.
            </li>
            <li>Apply for Your Top-Up Loan Today!</li>
          </ul>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
