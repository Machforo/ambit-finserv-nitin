"use client";
import { useState } from "react";
import banner1 from "../../../assets/images/connector.JPG";
import bannerMobile from "../../../assets/images/connector-mobile.JPG";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Loading } from "@/src/components/shared/Loading";
import usePostQuery from "@/src/hooks/postQuery.hook";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import { toast } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";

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

export default function ConnectorProgram() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source");
  const medium = searchParams.get("utm_medium");
  const campaign = searchParams.get("utm_campaign");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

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
      await postQuery({
        url: apiUrls?.agreement?.addAgreement,
        postData: {
          full_name: data.fullName,
          mobile: data.mobile,
          email: data.email,
          location: data.location,
          state: data.state,
          pincode: data.pincode,
          utm_source: source ? source : " ",
          utm_medium: medium ? medium : " ",
          utm_campaign: campaign ? campaign : " ",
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
    } catch (error) {
      console.error("Error in postQuery:", error);
    }
  };

  // if (loading) {
  //   return <Loading />;
  // }

  return (
    <div>
      <div className="w-full mt-40 lg:mt-32 xl:mt-28">
        <Image
          src={banner1}
          width={1600}
          height={400}
          className="w-full h-auto hidden md:block"
          onClick={() => {
            document
              .getElementById("connectorForm")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <Image
          src={bannerMobile}
          width={1600}
          height={400}
          className="w-full h-auto md:hidden"
          onClick={() => {
            document
              .getElementById("connectorForm")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      <div id="connectorForm" className="min-h-screen">
        <h1 className="text-[30px] max-sm:leading-[3.4rem] font-[600] text-[#000000] text-center mt-6">
          Connector Signup Form
        </h1>
        <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Full Name</label>
                <input
                  {...register("fullName")}
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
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
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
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
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.otp && (
                  <p className="text-red-500 text-sm">{errors.otp.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Email ID</label>
                <input
                  {...register("email")}
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Location</label>
                <input
                  {...register("location")}
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.location && (
                  <p className="text-red-500 text-sm">
                    {errors.location.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">State</label>
                <input
                  {...register("state")}
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.state && (
                  <p className="text-red-500 text-sm">{errors.state.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">Pincode</label>
                <input
                  {...register("pincode")}
                  className="w-full border border-[#00000080] p-3 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                />
                {errors.pincode && (
                  <p className="text-red-500 text-sm">
                    {errors.pincode.message}
                  </p>
                )}
              </div>
            </div>
            <button
              type="submit"
              className="mt-4 bg-[#f30402] mx-auto text-white px-4 py-2 rounded w-xl d-flex justify-center items-center self-center"
            >
              Submit
            </button>
          </form>
        </div>

        <div className="max-w-6xl mx-auto py-4 px-6 bg-white mt-4">
          <h2 className="text-2xl font-semibold mb-4">
            Why Become a Connector?
          </h2>
          <p className="text-gray-700 mb-6">
            As a Connector, your role is simple: refer businesses in need of
            loans to Ambit Finvest. When a loan is disbursed from your lead, you
            earn a reward.
          </p>

          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              <strong>Sign Up:</strong> Register as a Connector by submitting
              your signup details.
            </li>
            <li>
              <strong>Refer Leads:</strong> Once onboarded, share leads of
              businesses seeking loans.
            </li>
            <li>
              <strong>Earn Rewards:</strong> For every lead that results in a
              loan disbursement, you receive a payout.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-4">
            Benefits of Joining
          </h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>
              <strong>Attractive Payouts:</strong> Earn competitive rewards for
              every successful disbursement.
            </li>
            <li>
              <strong>Supportive Partner:</strong> Enjoy dedicated support from
              our team.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-4">Who Can Join?</h2>
          <p className="text-gray-700 mb-6">
            Our Connector Program is open to:
          </p>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Freelancers</li>
            <li>Professionals in financial services</li>
            <li>Small business consultants</li>
            <li>Anyone with a network of businesses in need of loans</li>
          </ul>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
}
