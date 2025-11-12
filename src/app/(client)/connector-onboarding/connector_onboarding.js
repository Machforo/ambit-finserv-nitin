"use client";
import { useCallback, useEffect, useRef, useState } from "react";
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
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";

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
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpToken, setOtpToken] = useState(null);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [otpVerified, setOtpVerified] = useState(false);
  const [isOpenModal, setOpenModal] = useState(false);
  const [verifiedMobile, setVerifiedMobile] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    getValues,
    setError,
    clearErrors,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });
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

  const { postQuery, loading } = usePostQuery();

  useEffect(() => {
    if (otpCountdown <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      setOtpCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearTimeout(timer);
  }, [otpCountdown]);

  const requestOtp = useCallback(async () => {
    const mobile = getValues("mobile")?.trim();
    if (!mobile || !/^\d{10}$/.test(mobile)) {
      setError("mobile", {
        type: "manual",
        message: "Mobile Number must be 10 digits",
      });
      toast.error("Enter a valid 10 digit mobile number before requesting OTP");
      return;
    }
    if (otpCountdown > 0 || isSendingOtp) {
      return;
    }
    setIsSendingOtp(true);
    try {
      const response = await fetch("/api/otp/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          context: "connector_onboarding",
        }),
      });
      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload?.message ?? "Failed to send OTP");
      }
      const payload = await response.json();
      setOtpToken(payload.token);
      setOtpCountdown(payload.cooldown ?? 60);
      setOtpVerified(false);
      setValue("otp", "");
      clearErrors("otp");
      toast.success("OTP sent successfully");
    } catch (error) {
      console.error("Error requesting OTP:", error);
      toast.error(error.message ?? "Failed to send OTP. Please try again.");
    } finally {
      setIsSendingOtp(false);
    }
  }, [
    clearErrors,
    getValues,
    isSendingOtp,
    otpCountdown,
    setError,
    setValue,
  ]);

  const verifyOtp = useCallback(async ({ quiet = false } = {}) => {
    const mobile = getValues("mobile")?.trim();
    const otp = getValues("otp")?.trim();

    if (!otpToken) {
      if (!quiet) {
        toast.error("Please request an OTP before verifying.");
      }
      return false;
    }
    if (!otp || !/^\d{6}$/.test(otp)) {
      setError("otp", {
        type: "manual",
        message: "OTP must be 6 digits",
      });
      if (!quiet) {
        toast.error("Enter the 6 digit OTP received on your mobile.");
      }
      return false;
    }
    setIsVerifyingOtp(true);
    try {
      const response = await fetch("/api/otp/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: otpToken,
          otp,
          mobile,
          context: "connector_onboarding",
        }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "OTP verification failed");
      }
      setOtpVerified(true);
      lastOtpAttemptRef.current = otp;
      if (!quiet) {
        toast.success("OTP verified successfully");
      }
      setVerifiedMobile(mobile);
      return true;
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setOtpVerified(false);
      lastOtpAttemptRef.current = null;
      setVerifiedMobile("");
      if (!quiet) {
        toast.error(error.message ?? "Failed to verify OTP");
      }
      return false;
    } finally {
      setIsVerifyingOtp(false);
    }
  }, [getValues, otpToken, setError]);

  const mobileValue = watch("mobile");
  const otpValue = watch("otp");
  const lastOtpAttemptRef = useRef(null);

  useEffect(() => {
    setOtpVerified(false);
    setOtpToken(null);
    setOtpCountdown(0);
    setVerifiedMobile("");
  }, [mobileValue]);

  useEffect(() => {
    if (mobileValue && mobileValue.trim().length === 10) {
      requestOtp();
    }
  }, [mobileValue, requestOtp]);

  useEffect(() => {
    const trimmedOtp = otpValue?.trim();
    if (!trimmedOtp || trimmedOtp.length !== 6) {
      lastOtpAttemptRef.current = null;
      return;
    }
    if (otpVerified || isVerifyingOtp) {
      return;
    }
    if (lastOtpAttemptRef.current === trimmedOtp) {
      return;
    }
    lastOtpAttemptRef.current = trimmedOtp;
    verifyOtp();
  }, [otpValue, otpVerified, isVerifyingOtp, verifyOtp]);

  const onSubmit = async (data) => {
    const otpIsValid = otpVerified ? true : await verifyOtp({ quiet: true });
    const currentMobile = data.mobile?.trim();
    if (!otpIsValid || !currentMobile || currentMobile !== verifiedMobile) {
      toast.error("Please verify the OTP for this mobile number before submitting.");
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
          setOtpToken(null);
          setOtpVerified(false);
          setOtpCountdown(0);
          router.push("/thank-you");
        },
        onFail: (error) => {
          console.error("Submission failed:", error);
          toast.error(error.data.message);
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
                  className="w-full border border-[#00000080] p-3 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]*"
                  placeholder="Enter 10 digit mobile number"
                  readOnly={otpVerified}
                />
                <p className="text-[11px] mt-1 text-gray-600">
                  OTP will be sent automatically once you enter a valid mobile number.
                </p>
                {errors.mobile && (
                  <p className="text-red-500 text-sm">{errors.mobile.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium">OTP</label>
                <input
                  {...register("otp", {
                    onChange: () => {
                      if (otpVerified) {
                        setOtpVerified(false);
                      }
                    },
                  })}
                  className="w-full border border-[#00000080] p-3 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[0-9]*"
                  placeholder="Enter 6 digit OTP"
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
            <div className="flex items-start md:items-center mt-4 pt-1 md:mt-0 md:mb-2 mb-3 ">
              <input type="checkbox" required />
              <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                I agree to{" "}
                <span
                  onClick={() => router.push("/connector_agreement")}
                  className="text-red-500 cursor-pointer"
                >
                  Terms and Conditions
                </span>{" "}
                and authorize Ambit Finvest to contact me.
              </h1>
            </div>

            <div className="flex items-start md:items-center">
              <input type="checkbox" required />

              <h1 className="md:text-[0.65rem] text-base italic text-center ml-2">
                I agree to receive communications and authorize Ambit Finvest to
                contact me through SMS, Mail and Whatsapp.
              </h1>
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
          <p className="mb-4">
            This Connector Agreement (“CA”) is a legal contract between You
            (“CONNECTOR”) and Ambit Finvest Pvt Limited (“AFPL”), a Non- Banking
            Finance company incorporated under the provisions of Companies Act,
            1956 and registered with the Reserve Bank of India, having its
            registered office at Ambit House, 449, Senapati Bapat Marg, Lower
            Parel, Mumbai, Maharashtra - 400013 (which term shall, unless it be
            repugnant to the context or meaning thereof, be deemed to mean and
            include its successors and permitted assigns).
          </p>
          <h3 className="mb-4 font-bold">WHEREAS:</h3>
          <p className="mb-4">
            This CA is for appointment of the CONNECTOR for providing Referral
            services to AFPL from the date of registration and until terminated
            by AFPL.
          </p>
          <p className="mb-4">
            Based on mutual discussions, following are the points of
            understanding between the parties:
          </p>
          <p className="mb-4">
            1. AFPL is inter alia carrying out the business of sourcing Loan
            against Property (LAP) and wants to appoint the CONNECTOR for
            providing Referral services for marketing its various financial
            products and schemes introduced from time to time in respect of Loan
            against Property &amp; Unsecured Business Loans.
          </p>
          <p className="mb-4">
            2. By way of this CA, AFPL hereby appoints the CONNECTOR as its
            marketing associate for providing leads or providing referral
            service to AFPL in order to market various financial products and
            schemes relating to Loan against Property &amp; Unsecured Business
            Loan within the limits of locations (hereinafter referred to as
            “Area”) as communicated by AFPL from time to time. This appointment
            is made on a non-exclusive basis and AFPL is free to appoint other
            CONNECTORS at its sole discretion for the said Area.
          </p>
          <p className="mb-4">
            3. In the course of the CONNECTOR carrying out the activities as per
            this CA, AFPL shall make the payments as per the Schedule-I attached
            herewith. The terms of payment may be changed from time to time, by
            mutual consent between the parties, and recorded in writing.
          </p>
          <p className="mb-4">
            4. The CONNECTOR shall perform the function of marketing of
            financial products and schemes introduced by the AFPL relating to
            Loan against Property &amp; Unsecured Business Loan strictly in
            accordance with the norms prescribed by AFPL from time to time.
          </p>
          <p className="mb-4">
            5. It is agreed between the parties hereto, that AFPL shall have the
            sole and exclusive discretion either to accept or reject any of the
            proposals from the leads/references provided by the CONNECTOR for
            availing finance from AFPL. Such decisions of AFPL shall be final
            and conclusive.
          </p>
          <p className="mb-4">
            6. The CONNECTOR shall refer the customers for availing Loan against
            Property &amp; Unsecured Business Loan service from AFPL and shall
            coordinate with the assigned branch to materialize the reference by
            either meeting the customer directly or by directing the customer to
            AFPL branch (as per instructions of AFPL). Reference of any existing
            customer i.e., whose data is already available with AFPL or who has
            done transaction with AFPL shall not be treated as new reference and
            accordingly will not be eligible for any commission.
          </p>
          <p className="mb-4">
            7. All activities as specified with regard to the services that are
            to be performed by the CONNECTOR with regard to this CA, shall be
            subject to the prior written approval of the AFPL.
          </p>
          <p className="mb-4">
            8. Duties and obligations of the CONNECTOR, for carrying out the
            activities as per this CA, shall be as per the Schedule-II attached
            herewith.
          </p>
          <p className="mb-4">
            9. The CONNECTOR hereby agrees to indemnify, defend and hold
            harmless and undertakes to keep AFPL indemnified against all but not
            limited to penalties, claims, demands, losses, costs, charges,
            expenses, and damages that AFPL may incur or be put to by reason of
            entering into this CA with the CONNECTOR or because of the CONNECTOR
            violating or infringing any law, regulation, bye law or any
            condition and terms of this CA.
          </p>
          <p className="mb-4">
            10. In addition to above, the CONNECTOR shall indemnify to the
            amount of loss or damage incurred by AFPL for any operational loss
            which can be attributed due to wilful and/or negligent activities of
            the CONNECTOR and for all acts on the part of the CONNECTOR that may
            cause any direct or indirect damage, loss or penal claim to AFPL.
            CONNECTOR confirms that for the purpose of providing the services
            he/she shall have no authority to bind AFPL in any manner nor shall
            they represent themselves as agents of AFPL.
          </p>
          <p className="mb-4">
            11. The CONNECTOR may, in his signage and promotional material,
            inscribe in a plain text that it is engaged with AFPL as CONNECTOR
            for the purposes of this CA with prior written approval of the AFPL.
            However, the CONNECTOR shall not use the logo or any trade name or
            trademark/copyright of AFPL in any other form without AFPL&#39;s
            prior written consent.
          </p>
          <p className="mb-4">
            12. All information obtained by the CONNECTOR during the course of
            performance of its duties/obligations under this CA, whether
            expressly furnished to it by AFPL or otherwise, relating to
            AFPL&#39;s customers or regarding its business, shall be treated as
            strictly confidential and the CONNECTOR shall at all times, maintain
            the confidentiality and security of the shared information. However,
            any data/information expressly provided to the CONNECTOR by AFPL,
            intended for utilisation thereof by the CONNECTOR for performing its
            obligations as per this CA, shall be utilised strictly towards the
            same and for no other purpose whatsoever beyond the scope of this
            CA. The CONNECTOR shall be bound by the provisions of this clause
            during the duration of this CA and shall continue to be bound by the
            same even after its termination. After the culmaination or expiry of
            this CA, the CONNECTOR shall securely destroy or return all
            data/information available with it with respect to AFPL as may be
            communicated to it by AFPL.
          </p>
          <p className="mb-4">
            13. During the subsistence of this CA, the CONNECTOR shall provide
            the customer proposals to AFPL for first right of refusal within an
            agreed period of time. The CONNECTOR shall not share such proposals
            during this period of 60 (sixty) working days from the time a
            proposal is submitted with any other entity engaged in a business
            similar to that of the AFPL or to a competitor of the AFPL. The
            CONNECTOR shall be at liberty to offer such proposals to any other
            party upon expiry of the acceptance period of 60 days.
          </p>
          <p className="mb-4">
            14. AFPL may terminate this engagement forthwith if the CONNECTOR
            fails to perform its functions, duties and obligations as set out
            under this CA. Notwithstanding the aforesaid, the AFPL may also
            terminate this CA without assigning any reason for the termination
            but after giving to the CONNECTOR a notice in writing of at least 7
            (seven) days. The CONNECTOR must disburse minimum one (01) case in
            six (06) months, failing which it will be AFPL&#39;s discretion to
            terminate the empanelment of the CONNECTOR without giving any
            notice.
          </p>
          <p className="mb-4">
            15. On the termination of this CA, the CONNECTOR shall immediately
            return to AFPL with all the documents and relevant papers concerning
            the financial products and schemes of AFPL and all information,
            agreements, documents and papers lying with the CONNECTOR relating
            to transactions executed between AFPL and the customers of the
            CONNECTOR and give a written confirmation of having done so within
            24 hours of the same. On termination/expiry of this CA, any
            application/leads submitted by the CONNECTOR to AFPL prior to the
            termination/expiry of this CA shall be processed by AFPL.
          </p>
          <p className="mb-4">
            16. In the event of termination/expiry of this CA, AFPL may withhold
            any payments to be made to the CONNECTOR in connection with any
            application of any customer, such payments being due to the
            CONNECTOR, till such time as the CONNECTOR deposits all
            Pre-disbursement Documentation and/or Post-disbursement
            Documentation concerning any existing customer(s) and/or potential
            customer(s) with AFPL.
          </p>
          <p className="mb-4">
            17. Any and all disputes arising out of or in connection with this
            CA or its performance shall be referred to Arbitration by a sole
            Arbitrator to be appointed mutually by both the parties. The
            arbitration shall be held, in Mumbai in English, in accordance with
            the provisions of the Arbitration and Conciliation Act, 1996 and the
            award from such Arbitrator shall be binding on both parties.
          </p>
          <p className="mb-4">
            18. AFPL can add/modify existing conditions in mutual consensus with
            the CONNECTOR in writing and any communication from AFPL on terms
            and conditions will be treated as part of this CA and will be
            binding on the parties herein.
          </p>
          <p className="mb-4">
            19. It is agreed by the parties that this CA is binding on the
            parties and shall be enforceable in the court of Law. The Courts in
            Mumbai shall have exclusive jurisdiction.
          </p>
          <p className="mb-4">
            20. CONNECTOR&#39;S relationship with AFPL will be that of an
            independent contractor sharing a principal-to-principal relation
            with each other and nothing in this CA shall be construed to create
            or imply a partnership, agency, joint venture or employer-employee
            relationship with each other.
          </p>
          <p className="mb-4">
            21. The CONNECTOR shall not assign or subcontract any of its
            responsibilities contained in this CA to any agent, sub-agent or
            subcontractor without prior written permission of AFPL.
          </p>
          <p className="mb-4">
            22. The CONNECTOR shall not be a minor and be of sound mind.
          </p>
          <p className="mb-4">
            23. In order to fulfil the purpose of registration process, for the
            purpose of being registered as a CONNECTOR, one shall register
            oneself on the Mobile App and shall, for completing the said
            registration process: (a) correctly fill/enter all the information
            in the requisite fields/columns provided on the registration page of
            the Mobile App (&quot;Registration Page&quot;) or similar page; and
            (b) upload a photo of all the necessary documents as mentioned in
            the Registration Page or similar page as per the instructions
            provided therein (collectively, &quot;Registration Process&quot;).
            In the event, there is any change/modification/correction in the
            information uploaded on the Registration Page, the CONNECTOR shall,
            hereby undertake to update the information on the Mobile App or to
            the AFPL within 7 (seven) days from the date of occurrence of such
            change/modification/correction.
          </p>
          <p className="mb-4">
            23A. While providing the requisite information and uploading the
            documents in accordance with clause 23 as mentioned hereinabove, the
            CONNECTOR shall ensure that the bank account details furnished by
            the CONNECTOR are same as that of the account details mentioned on
            the cancelled cheque uploaded by the CONNECTOR. In case of any
            error/mismatch between the both, the bank account details mentioned
            on the cancelled cheque uploaded by the CONNECTOR shall be
            considered as true and correct for the purpose of release of all
            payments to the CONNECTOR. In case of any change/modification in the
            bank account details furnished by the CONNECTOR, due to any reason,
            the CONNECTOR shall duly request in writing to AFPL for the same via
            the official email id of AFPL i.e., vendor.creation@ambit.co along
            with a cancelled cheque. In case such a request is not duly made by
            the CONNECTOR as prescribed or the CONNECTOR fails to provide the
            prospective correct bank account details, AFPL shall not be liable
            for release of any amount into the bank account previously furnished
            by the CONNECTOR.
          </p>
          <p className="mb-4">
            24. The CONNECTOR shall permit AFPL, its officials, auditors and
            regulators, to monitor the Services from time to time and to
            inspect, examine and audit Connector’s operations and business
            records, reports and documents directly relevant to the Services.
            The CONNECTOR shall render the fullest co-operation in any such
            auditing, monitoring, inspecting and examining It shall not impede
            or interfere with the ability of AFPL to effectively oversee and
            manage the activities or the Services performed by the CONNECTOR nor
            shall it impede the regulator of AFPL in carrying out its
            supervisory functions and objectives. It is clarified that the
            CONNECTOR shall comply with any direction given by a regulator of
            AFPL in relation to the activities or Services performed by the
            CONNECTOR for AFPL.
          </p>
          <p className="mb-4">
            25. The CONNECTOR shall co-operate with AFPL to take any corrective
            actions in case of any shortcomings or deficiencies coming to light
            as a result of such monitoring, audit, review or otherwise.
          </p>
          <p className="mb-4">
            26. The CONNECTOR shall have in place a robust contingency and
            business resumption plan (“Contingency Plan”) to ensure continuity
            of the Services and to ensure that the Services would not be
            adversely affected on account of any factors including
            natural/man-made disasters. The said Contingency Plan shall be
            reviewed by AFPL from time to time and periodically tested. The
            CONNECTOR shall also share the Contingency Plan with AFPL and permit
            AFPL to test the same at reasonable intervals. AFPL retains the
            right to intervene with appropriate measures for ensuring continuity
            of its services.
          </p>
          <p className="mb-4">
            27. The CONNECTOR agrees that any applicable grievance redressal
            policy of AFPL shall also apply to issues arising out of the
            Services rendered by the CONNECTOR and the CONNECTOR shall adhere to
            and be bound by the same.
          </p>
          <p className="mb-4">
            28. The CONNECTOR shall ensure that AFPL’s information, documents,
            records and other assets which may come into its possession or it
            may have access to pursuant to the Services shall be clearly
            isolated from that of others. The CONNECTOR shall at all times
            ensure the preservation and protection of security and
            confidentiality of information of the customers of AFPL which may be
            or may come to be in its custody or possession. It shall not share
            such information with any third party without prior written consent
            of AFPL and shall safeguard such information with no lower degree of
            care than it uses for its own information of like sensitivity and
            importance. It shall further ensure that as and when requested by
            AFPL it is able to provide such documents, records, information and
            assets forthwith to AFPL and the same can be removed from the
            custody or possession of the CONNECTOR or deleted, destroyed or
            rendered unusable at the request of AFPL. Further, AFPL shall be
            entitled, at all times, to back up files, records or documents of
            AFPL which may be with the CONNECTOR.
          </p>
          <p className="mb-4">
            29. This CA shall not be varied, amended or modified by any of the
            Parties in any manner whatsoever unless such variation, amendment or
            modification is mutually discussed and agreed to in writing and duly
            executed by both the Parties.
          </p>
          <p className="mb-4">
            30. I / We, the
            CONNECTOR, hereby declare that we are not required to obtain registration under GST Act as
            per the latest applicable provisions of said Act. Accordingly, we
            have not obtained registration under the said act. We understand
            that being non- registered under GST, we will not be able to claim
            GST credit. We
            request you to take our status as ‘Unregistered’ for GST purpose. We also undertake that, if in future we
            obtain GST registration, we shall inform you in writing along with a
            copy of our registration certificate. For the purpose execution and
            commencement, the date and place of Registration in Mobile App shall
            be considered as the date and place of execution and commencement of
            this Connecter Agreement.
          </p>

          <h3 className="mb-4 font-bold text-center">SCHEDULE-I</h3>

          <p className="mb-4">
            The referral fee payable to the CONNECTOR and other related terms of
            payment pursuant to this CA shall be as under:
          </p>

          <p className="mb-4">Referral fee:</p>

          <table className="table-auto w-full mb-4 border-collapse">
            <thead>
              <tr className="">
                <th className="p-2 border">Disbursal Amount</th>
                <th className="p-2 border">Payout</th>
              </tr>
            </thead>
            <tbody>
              <tr className="">
                <td className="p-4 border">&lt;=30 lakhs</td>
                <td className="p-4 border">0.40%</td>
              </tr>
              <tr className="">
                <td className="p-4 border">&gt;30 lakhs &amp; &lt;=50 lakhs</td>
                <td className="p-4 border">0.50%</td>
              </tr>
              <tr className="">
                <td className="p-4 border">&gt;50 lakhs</td>
                <td className="p-4 border">0.60%</td>
              </tr>
            </tbody>
          </table>

          <p className="mb-4">
            Above percentages are as a % of the amount disbursed in a calendar
            month (applicable for the cases referred by the CONNECTOR and
            fulfilled by the AFPL employee) •
          </p>

          <p className="mb-4">
            For balance transfer cases, the payout will be processed once the
            balance transfer is completed in entirety.
          </p>

          <p className="mb-4">
            • For cases where disbursals are happening in tranches, payout will
            be released only when all tranches have been disbursed.
          </p>

          <p className="mb-4">
            • Payout shall be released only after all OTC and PDD Clearance.
          </p>
          <p className="mb-4">
            • AFPL shall also have the right to set off, deduct and recover from
            the fees or any other amount payable to the CONNECTOR, any and all
            amounts which may be or become payable or which the CONNECTOR is
            liable to pay to AFPL under this CA or on any other account
            whatsoever. The CONNECTOR shall immediately reimburse any amount,
            which has been accidentally paid to the CONNECTOR. AFPL’s decision
            with regard to payments shall be final &amp; binding on the
            CONNECTOR.
          </p>

          <p className="mb-4">
            • The CONNECTOR must revert in writing to AFPL within 30 days of the
            date of payment of Referral fees for any reconciliation relating to
            short payment of Referral fees, failing which any representation
            from the CONNECTOR in this regard will not be entertained.
          </p>
          <p className="mb-4">
            • In the event of a disbursement(s) getting cancelled, the CONNECTOR
            will not be paid any Referral fee in respect of that
            disbursement(s). If Referral fee has already been paid to the
            CONNECTOR for such disbursement(s), that payment will be reversed,
            and the amount will be deducted from the CONNECTOR&#39;s subsequent
            payout/s.
          </p>

          <h3 className="mb-4 font-bold text-center">SCHEDULE-II</h3>
          <h3>Duties and obligations of the CONNECTOR</h3>

          <p className="mb-4">
            The referral fee payable to the CONNECTOR and other related terms of
            payment pursuant to this CA shall be as under:
          </p>

          <p className="mb-4">
            1. The CONNECTOR shall understand the financial products and schemes
            of AFPL in order to be in a position to explain and highlight the
            beneficial aspects of the financial products and schemes to its
            customers.
          </p>

          <p className="mb-4">
            2. The CONNECTOR will have the option to refer the customer leads on
            the AFPL provided mobile application which shall be then pursued by
            AFPL employees for closure.
          </p>

          <p className="mb-4">
            3. It shall be the endeavour and duty of the CONNECTOR to identify
            genuine customers based on the standards and norms prescribed by
            AFPL from time to time for availing of the financial facility from
            AFPL under the schemes chosen by the customers.
          </p>

          <p className="mb-4">
            4. If the CONNECTOR wilfully suppresses any information or conducts
            itself in such a manner to be guilty of inducing AFPL to accept any
            proposal for the ulterior benefit of the CONNECTOR, it shall be held
            liable for the loss caused to AFPL and it shall be open to AFPL to
            terminate this CA and take recourse to appropriate legal
            proceedings.
          </p>
          <p className="mb-4">
            5. The CONNECTOR shall not carry out any transactions in cash.
          </p>
          <p className="mb-4">
            6. The CONNECTOR shall under no circumstances either share in part
            or in full the commission received with the prospective customers
            nor will the CONNECTOR provide to the prospective customer any
            incentive either in cash or kind.
          </p>
          <p className="mb-4">
            7. The CONNECTOR shall not launch any promotion scheme pertaining to
            any product of AFPL.
          </p>
          <p className="mb-4">
            8. The CONNECTOR shall not accept any payments from customers of the
            AFPL in the name of the CONNECTOR or in the name of its
            firm/employees/associates/agents, whether made by cheque or demand
            draft or pay-order or in any other means.
          </p>
          <p className="mb-4">
            9. The CONNECTOR shall not make any statement/ representation /
            warranty/ promises or assurances on behalf of AFPL to its customers
            beyond what is contained in the brochures or catalogues setting out
            the financial products and schemes as issued by AFPL.
          </p>
          <p className="mb-4">
            10. If the CONNECTOR makes any false promises or gives any
            assurances or makes any representation which is not otherwise
            contained in the schemes circulated by AFPL, and on account of such
            representation if AFPL suffers any damage, loss or is made to
            institute/defend any litigation, the CONNECTOR shall be bound to
            indemnify AFPL under such circumstances, for all the loss suffered
            or sustained and this indemnity by the CONNECTOR shall survive the
            termination of this Agreement. This is without prejudice to the
            other rights and remedies in law and/or contract of the AFPL against
            the CONNECTOR.
          </p>

          <p className="mb-4">
            11. In case of interactions with customers of AFPL or with third
            parties on behalf of AFPL, the CONNECTOR shall ensure to perform
            such activities with care and sensitivity, with due regard to
            aspects such as soliciting customers, hours of calling, privacy of
            customer information and conveying correct terms and conditions of
            the products on offer.
          </p>

          <p className="mb-4">
            12. The CONNECTOR shall adhere to the applicable Code of Conduct
            prescribed by AFPL as also the Fair Practices Code or such other
            guidelines prescribed by the Reserve Bank of India (“RBI”) or other
            applicable regulators.
          </p>
          <p className="mb-4">
            13. The CONNECTOR shall not do any acts which may damage the
            integrity and reputation of AFPL.
          </p>
          <p className="mb-4">
            14. The CONNECTOR or its employee or agents shall not resort to
            intimidation or harassment of any kind, either verbal or physical
            against any person including acts intended to humiliate publicly or
            intrude the privacy of any person or his/her family members,
            referees and friends or make threatening or anonymous calls or false
            and misleading representations.
          </p>
        </div>
      </Modal>
    </div>
  );
}
