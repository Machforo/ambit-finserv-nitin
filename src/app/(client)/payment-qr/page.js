"use client";
import { useState } from "react";
import useGetQuery from "@/src/hooks/getQuery.hook";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer } from "react-toastify";
import apiUrls from "@/src/apis/urls";
import NewsLetter from "@/src/components/newsLetter";
import HeroSection from "@/src/components/heroSection";
import bannerQr from "@/src/assets/images/qr_banner.png";

const validationSchema = yup.object().shape({
  loanId: yup.string().required("Loan Account Number is required"),
});

const Modal = ({ onClose, onAgree, children }) => {
  return (
    <div className="fixed h-full inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-12 rounded-lg shadow-lg relative w-full max-w-2xl h-3/4 overflow-hidden">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          X
        </button>
        <h1 className="text-center text-xl font-medium pb-3">
          QR Code for Loan Repayment
        </h1>

        {/* Scrollable content area */}
        <div className="overflow-y-auto h-[calc(100%-4rem)] pr-4 mb-4">
          <p>
            This document prescribes the Terms and Conditions, which shall be
            applicable to all transactions initiated by the User/Customers
            through any UPI/ PSP app and for using Unified Payments Interface
            (UPI) services for the repayment of loan facility obtained from
            Ambit Finvest Private Limited (&#39;AFPL&#39;). The repayment may be
            either in partial/EMI/full repayment of loan amount outstanding.
          </p>
          <h3 className="text-xl font-medium pb-3 mt-10">1. Definitions</h3>
          <ul>
            <li>
              &#39;Amount&#39; - The payment amount in question which is
              required to be transferred from the Payer to the Receiver via
              scanning the QR code generated in the website as a part of the UPI
              Transaction.
            </li>
            <li>
              &#39;Authorisation / Authorised Transactions&#39; - The process by
              which Issuing Bank approves a Transaction.
            </li>
            <li>
              &#39;Beneficiary Bank&#39; – Beneficiary Bank means &#39;Ambit
              Finvest Private Limited (AFPL)&#39;. as the loan account will be
              held with AFPL.
            </li>
            <li>
              &#39;Commission&#39; means the commission, fees, charges or levies
              payable to Bank, for facilitating a Transaction.
            </li>
            <br />
            <li>
              &#39;Customer&#39; or &#39;User&#39; The term individually and
              collectively refer to Payer(s) using UPI services on Master
              Merchant Platform for initiating and executing UPI transactions
              for repayment of loan account held with Beneficiary Bank.
              &#39;Non-Financial Transactions&#39; – Any transactions which is
              initiated on the App but does not result in debiting / crediting
              of User accounts.&#39;NPCI&#39; The National Payments Corporation
              of India, a company incorporated in India under Section 25 of the
              The Companies Act, 1956 (now Section 8 of The Companies Act,
              2013). NPCI acts as the settlement, clearing house, regulating
              agency for UPI services with the core objective of consolidating
              and integrating the multiple payment systems with varying service
              levels into nation-wide uniform and standard business process for
              all retail payment systems.
            </li>
            <br />
            <li>
              &#39;Payer&#39; Customer of the Beneficiary Bank who is holding
              loan account with Beneficiary Bank and who intends to use the UPI
              services/other services for loan repayment.
            </li>
            <br />
            <li>
              &#39;Payment Service Provider&#39; (PSP) or &#39;PSP App&#39; The
              entities which are allowed to issue virtual addresses to the Users
              and provide payment (credit / debit) services to individuals or
              entities and are regulated by the Reserve Bank of India, in
              accordance with the Payments and Settlement Systems Act, 2007.
            </li>
            <br />
            <li>
              &#39;Remitter Bank&#39; – The account holding bank of the Payer
              where the Debit of the UPI instruction is received from the Payer
              for execution on real time basis.
            </li>
            <br />
            <li>
              &#39;Service Providers&#39; The Banks, Financial Institutions and
              Software Providers who are in the business of providing
              Information Technology Services, including but not limited to,
              Internet Based Electronic Commerce, Internet Payment Gateway and
              Electronic Software Distribution Services and who have an
              arrangement with bank or with NPCI to enable use of UPI Software
              developed by them to route UPI Transactions.
            </li>
            <br />
            <li>
              &#39;Transaction&#39; – Every payment instruction that results in
              a debit (excluding Non-Financial transactions) to the Payer&#39;s
              Account and a corresponding credit to the Receiver&#39;s Account.
            </li>
            <br />
            <li>
              &#39;UPI PIN&#39; The authentication credentials, password, etc.,
              as provided by User Account Holding Bank (&#39;Issuer Bank&#39;),
              which shall be required by the User for completion of the transfer
              of funds through UPI.
            </li>
            <br />
            <li>
              &#39;UPI Services&#39; The Unified Payment Interface, a
              multi-platform operable payment network solution which is being
              provided by AFPL for the purpose of Interbank Funds Transfer i.e.,
              pay someone (push) or collect from someone (pull) transaction,
              pursuant to the rules, regulations and guidelines issued by NPCI,
              Reserve Bank of India and the AFPL, from time to time.
            </li>
            <br />
            <li>
              &#39;Virtual Payment Address&#39; – A unique Payment Identifier
              issued by a PSP to a Payer or a Receiver that, among other things,
              can be used to identify the debit or credit to a bank account.
            </li>
            <br />
            <li>
              &#39;QR code&#39; - A unique readable code of an array of black
              and white squares which can be used to scan for making payment.
            </li>
          </ul>

          <h3 className="text-xl font-medium pb-3 mt-10">
            2. Applicability of Terms
          </h3>
          <ul>
            <li>
              These Terms and Conditions are applicable to the existing and
              eligible Users of the member Banks of NPCI offering the UPI
              Services. AFPL is the member financial institute of NPCI. These
              Terms shall be in addition to and not in derogation of the
              Guidelines applicable to UPI Services of NPCI.
            </li>
            <br />
            <li>
              It is agreed by the User that the obligations provided in these
              Terms and Conditions, shall be binding on the User with regard to
              any transaction done by the User via any UPI PSP App. The User
              understands and agrees that nothing herein or otherwise with
              respect to the usage of UPI PSP app or the availing of the UPI
              Services via UPI PSP app shall be construed as creating any
              contractual or other rights against NPCI.
            </li>
            <br />
          </ul>
          <h3>3. Scope of Loan repayment through web based QR code</h3>
          <ul>
            <li>
              The Web based QR code loan repayment offers an instant,
              twenty-four hours (24X7), Interbank Electronic Funds Transfer and
              / or Funds Collection Service to the Users of UPI member banks.
              The Services allows Users to repay the loan / credit facility
              obtained from AFPL.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">
            4. Disclaimer of Warranty
          </h3>
          <p>
            The UPI Web QR based loan repayment solution is provided on an
            &quot;as is&quot; basis with no representation, guarantee or
            warranty of any kind, either express or implied, as to its
            functionality. Downloading the QR code or using the website does not
            automatically entitle the User to receive any documentation,
            telephonic / technical support or version updates on their handheld
            devices/desktops from NPCI/AFPL. User Obligations
          </p>
          <h3 className="text-xl font-medium pb-3 mt-10">User Obligations:</h3>
          <ul>
            <li>
              The User is aware of the loan details being held with AFPL and
              also understands that the loan amount can be repaid through
              scanning the QR code in the website and the debit transactions can
              be done from the default account only as set in User&#39;s PSP
              app. User may change the default account before initiating such
              debit transactions per his/her convenience.
            </li>
            <br />
            <li>
              User agrees to assume and take over all consequences and risk of
              performing UPI transactions through scanning the UPI QR code and
              shall be solely responsible for any liability incurred by Issuer
              Bank in execution of any instruction issued by the AFPL. The User
              understands and agrees that once QR code is scanned / sending
              request is accepted under UPI Services, the default&#39;s loan
              account will automatically be credited with such amounts as may be
              mentioned in the sending request. The User understands and agrees
              that such amounts once credited to loan account cannot be reversed
              by the User.
            </li>
            <br />
            <li>
              The User shall provide correct loan details at the time of
              initiating transaction while using the web based QR code solution.
              The User shall be solely responsible for entering wrong loan
              account number details due to which the funds may be transferred
              to an incorrect Loan account number.
            </li>
            <br />
            <li>
              The User shall not hold AFPL responsible for any damage, claim,
              and issue arising out or in connection with any irregularities
              occurred while scanning the QR code initiated via the PSP App. The
              User understands and agrees that all such claims, losses, damages,
              liabilities and issues shall constitute a claim only against such
              PSP apps installed by Payer and not against AFPL.
            </li>
            <br />
            <li>
              User agrees and accepts that the UPI Services is provided by AFPL
              in line with the NCPI and RBI&#39;s guidelines which are subject
              to change from time to time.
            </li>
            <br />
            <li>
              User shall inform his / her account holding bank/AFPL immediately
              of any inquiry, question or issue raised by any authority
              including but not limited to any statutory authority. User shall
              not unilaterally file any response / reply to such an authority
              without the prior approval and vetting by AFPL in case it relates
              to the functions of AFPL.
            </li>
            <br />
            <li>
              The User shall be solely liable for ensuring availability of
              sufficient funds in the Account(s) at all times for the purpose of
              availing the Services. Charges and taxes will be applicable per
              the existing loan availed by the user with AFPL.
            </li>
            <br />
            <li>
              The User is solely responsible for the accuracy and authenticity
              of the payment instructions issued via any PSP App. Once a payment
              instruction is issued, the same cannot be subsequently revoked by
              the User. AFPL accepts no liability for any consequences arising
              from erroneous information provided by the User in payment
              instructions. AFPL or NPCI states that it has no liability or
              obligation to keep a record of the instructions to provide
              information to the User or for verifying the instructions. All
              instructions, requests, directives, orders, directions, carried
              out by the User via the UPI enabled PSP App, are based upon the
              User&#39;s decisions and are the sole responsibility of the User.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">
            5. Disclaimer of Liability
          </h3>
          <ul>
            <li>
              The User agrees and acknowledges that NPCI shall not be liable and
              shall in no way be held responsible for any damages whatsoever
              whether such damages are direct, indirect, incidental or
              consequential and irrespective of whether any claim is based on
              loss of revenue, interruption of business, transaction carried out
              by the User, information provided or disclosed by Issuer Bank
              regarding User&#39;s Account(s) or any loss of any character or
              nature whatsoever and whether sustained by the User or by any
              other person. While AFPL shall endeavour to promptly execute and
              process the transactions as instructed to be made by the User.
              AFPL shall not be responsible for any interruptions, non-response
              or delay in responding due to any reason whatsoever, including due
              to failure of operational systems or any requirement of law.
            </li>
            <br />
            <li>
              AFPL shall not be liable for any loss, claim or damage suffered by
              the User and / or any other third party arising out of or
              resulting from failure of any transaction initiated via user&#39;s
              PSP App on account of time out transaction i.e. where no response
              is received from NPCI/PSP to the transaction request. AFPL shall
              also not be liable for any loss, damage and / or claim arising out
              of or resulting from wrong Loan account details being provided by
              the User.
            </li>
            <br />
            <li>
              AFPL shall not be responsible for any electronic or mechanical
              defect, data failure or corruption, viruses and bugs or related
              problems that may be attributable to User telecommunication
              equipment and / or the services provided by any Service Provider.
              For the protection of both the parties, and as a tool to correct
              misunderstandings, the User understands, agrees and authorises
              AFPL, at its discretion, and without further prior notice to the
              User, to monitor and record any or all telephone conversations or
              electronic communications between the User and NPCI/PSP.
            </li>
            <br />
            <li>
              AFPL expressly disclaims all warranties of any kind, whether
              express or implied or statutory, including, but not limited to the
              implied warranties of merchantability, fitness for a particular
              purpose, data accuracy and completeness, and any warranties
              relating to non-infringement in the UPI Facility.
            </li>
            <br />
            <li>
              The rights granted to a User are &#39;limited, non-exclusive,
              non-transferable. The User should not - Indulge into any
              &#39;modification, adaptation, improvement, enhancement,
              translation or derivative work&#39; of the UPI Webs based QR code
              Loan repayment solution as a whole or part. &#39;Decompile,
              reverse engineer, copy, disassemble, and attempt to derive the
              source code of, or decrypt the Website.&#39; Remove or alter any
              propriety notices, legends, symbols or labels in the Website,
              including, but not limited to any trademark, logo or copyright.
              User agrees that all ownership of the Website including all
              relevant intellectual property rights shall remain with AFPL.
            </li>
            <br />
            <li>
              Any breach of these stated Terms shall entitle AFPL to seek
              appropriate legal actions against the User as it shall deem fit
              and appropriate, including and not restricting the right to
              disable the Application.
            </li>
            <li>
              AFPL reserves the right to change / modify the Terms and
              Conditions at any time without prior notice. In the event that any
              changes are made, the revised Terms and Conditions shall be
              updated on AFPL website. User agrees to abide by the most recent
              version of this Terms each time the User uses UPI the website for
              loan repayment only.
            </li>
            <br />
            <li>
              AFPL has absolute right to grant access to the User to use the
              Application and user agrees and consents that the user shall not
              engage in any activity that shall interfere with or disrupts the
              Application. In the event of any misuse of the Application by
              user; AFPL shall have sole and absolute discretion to take
              suitable action against the user, including and not restricting
              AFPL right to seek appropriate legal remedies at the users cost
              and expenses. Further, nothing herein shall restrict AFPL&#39;s
              right to delete / block / blacklist / prohibit creation of such QR
              code which in AFPL&#39;s sole and absolute discretion are
              misleading and/or likely to create confusion.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">6. Indemnity</h3>
          <ul>
            <li>
              The User agrees, at its own expense, to indemnify, defend and hold
              harmless AFPL, in connection with the use of the UPI Services with
              reference to –
            </li>
            <br />
            <li>A violation of the Terms by the User.</li>
            <br />
            <li>
              Any deletions, additions, insertions or alterations to, or any
              unauthorised use of, the UPI Services by the User.
            </li>
            <br />
            <li>
              Any misrepresentation or breach of representation or warranty made
              by the User contained herein.
            </li>
            <br />
            <li>
              Any breach of any covenant or obligation to be performed by the
              User hereunder.
            </li>
            <br />
            <li>
              The User agrees to pay any and all costs, damages and expenses,
              including, but not limited to, reasonable attorneys&#39; fees and
              costs awarded against it or otherwise incurred by or in connection
              with or arising from any such claim, suit, and action or
              proceeding attributable to any such claim.
            </li>
            <br />
            <li>
              This obligation shall survives termination of these Terms for any
              reason.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">7. Termination</h3>
          <ul>
            <li>
              UPI Services will automatically terminate if the User&#39;s Loan
              account linked to AFPL is closed.
            </li>
            <br />
            <li>
              Notwithstanding anything herein to the contrary, AFPL reserves the
              absolute discretion to suspend or terminate the UPI Services and /
              or right of access to UPI the Web based QR Loan repayment services
              for any reason and at any time with notifying the User and without
              any liability.
            </li>
            <br />
            <li>
              Any termination by AFPL under these Terms and Conditions will not
              affect any of the obligations of the User under this Agreement
              which have arisen before the effective date of such termination.
            </li>
            <br />
            <li>
              Upon termination for any reason, all rights granted by AFPL with
              respect to the App shall immediately cease and the User agrees to
              delete the App from any device on which the App has been installed
              including all components of the App in the possession or control
              of the User.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">
            8. General Conditions
          </h3>
          <ul>
            <li>
              The laws of India shall govern these Terms and Conditions and the
              usage of UPI Services / UPI Website based QR code Loan repayment
              services by the User and any legal action or proceeding pertaining
              to UPI Services / UPI Website based QR code Loan repayment
              services or arising out of these Terms and Conditions shall be
              brought in the competent courts, tribunals or any other
              appropriate forum in Bengaluru, India. AFPL Bank accepts no
              liability whatsoever, direct or indirect for non-compliance with
              the Laws of any country other than that of India.
            </li>
            <br />
            <li>
              AFPL may, however, in its absolute discretion commence any legal
              action or proceedings arising out of these Terms in any other
              court, tribunal or other appropriate forum, and the User hereby
              consents to that jurisdiction.
            </li>
            <br />
            <li>
              The headings in the clauses of these Terms and Conditions are only
              for convenience and do not affect the meaning of the relative
              clause.
            </li>
            <br />
            <li>
              User hereby agrees and consents that he / she shall not post,
              distribute, or reproduce in any way any copyrighted material,
              trademarks, or other proprietary information belonging to AFPL.
            </li>
            <br />
            <li>
              AFPL reserves the right to disclose any information as necessary
              to satisfy any law, regulation or governmental request.
            </li>
          </ul>
          <h3 className="text-xl font-medium pb-3 mt-10">Disclaimer</h3>
          <p>
            The User is advised to carefully read and understand these Terms and
            Conditions before using the Website based QR code Loan repayment
            services. By using the Website based QR code Loan repayment
            services, the User will be deemed to have read, understood and
            accepted the Terms and Conditions, mentioned herein below and will
            be bound by these Terms and Conditions, as amended from time to
            time, as displayed on AFPL /NPCI website and the continued use of
            the Website based QR code Loan repayment services UPI constitutes
            acceptance by the User of any such amendment. Usage of UPI services
            via Website based QR code Loan repayment services by the User shall
            be further subject to UPI guidelines issued by AFPL/NPCI and other
            regulatory from time to time.
          </p>
        </div>

        <div className="mt-4 mb-4 flex justify-end space-x-4">
          <button
            onClick={onAgree}
            className="bg-darkred  mb-4 text-white py-2 px-4 rounded hover:bg-darkred-light"
          >
            Agree
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300  mb-4 text-gray-700 py-2 px-4 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const LoanForm = () => {
  const [agreed, setAgreed] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [error, setError] = useState("");
  const [qrData, setQrData] = useState({});
  const { getQuery, loading } = useGetQuery();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data) => {
    if (!agreed) {
      alert(
        "Please fill in your loan account and agree to the terms and conditions."
      );
      return;
    }
    try {
      await getQuery({
        url: `${apiUrls?.qrCodes?.getQrCodes}/${data?.loanId}`,
        onSuccess: (res) => {
          setError("");
          setQrData(res);
          setActiveStep(2);
          reset(); // Reset the form fields on successful response
        },
        onFail: (err) => {
          setError("This Loan account number does not exist");
          setQrData({});
        },
      });
    } catch (error) {
      setError("An error occurred while fetching the QR code");
      setQrData({});
    }
  };

  const handleStepClick = (step) => {
    if (step <= activeStep) {
      setActiveStep(step);
    }
  };

  const handleCheckboxChange = () => {
    setShowModal(true);
  };

  const handleAgree = () => {
    setAgreed(true);
    setShowModal(false);
  };

  const handleCancel = () => {
    setAgreed(false);
    setShowModal(false);
  };

  // if (loading) {
  //   return <Loading />;
  // }

  const sliderImages = [
    {
      image: bannerQr,
      heading1: "Pay Your EMI in Seconds",
      heading2: "Scan the QR Code Now!",
    },
  ];

  return (
    <section className="w-full">
      <div className="lg:w-[100%] md:w-[100%] w-full mx-auto">
        <HeroSection
          link="/payment-qr"
          showButtonForEmi={false}
          nbfc={false}
          visible={false}
          sliderImages={sliderImages}
        />
        <ToastContainer />
      </div>
      <div className="lg:w-[70%] xl:w-[60%] md:w-[80%] w-full mx-auto p-6 bg-white">
        <div className="py-5">
          <div className="flex justify-between bg-gray-100">
            <button
              onClick={() => handleStepClick(1)}
              className={`relative w-full z-10  flex items-center justify-center py-3 lg:px-4 px-4 font-bold rounded-tl-lg ${
                activeStep >= 1
                  ? "bg-darkred text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              <span>Enter Loan Account No.</span>
              {activeStep === 1 && (
                <div className="absolute top-0 right-[-20px] h-full lg:border-y-[24px]  sm:border-y-[15px] md:border-y-[19px] border-y-[22px] border-y-darked border-l-[22px] border-l-darkred"></div>
              )}
            </button>

            <button
              onClick={() => handleStepClick(2)}
              className={`relative w-full flex items-center justify-center py-3 px-4 font-bold ${
                activeStep >= 2
                  ? "bg-darkred text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
              disabled={activeStep < 2}
            >
              <span className="ml-4">Customer Details</span>
              {activeStep === 2 && (
                <div className="absolute top-0 right-[-20px] h-full w-0 lg:border-y-[24px]  sm:border-y-[15px] md:border-y-[19px] border-y-[22px]  border-y-darked border-l-[22px] border-l-darkred"></div>
              )}
            </button>
            <button
              onClick={() => handleStepClick(3)}
              className={`relative w-full flex items-center justify-center py-3 px-4 font-bold ${
                activeStep >= 3
                  ? "bg-darkred text-white"
                  : "bg-transparent text-gray-600"
              }`}
              disabled={activeStep < 3}
            >
              <span className="ml-4">Generate QR Code</span>
            </button>
          </div>

          {activeStep === 1 && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="border-2 px-5 py-14 flex justify-center flex-col items-center border-darkred"
            >
              <div className="flex items-center lg:w-[92%] w-full pb-5 ">
                <p className="pr-5 lg:text-[15px] lg:text-ellipsis md:whitespace-nowrap md:text-[13px] text-[12px ] font-bold ">
                  Loan Account Number:
                </p>
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Your Loan Account Number (LAN)"
                    className="lg:w-[92%] md:w-[90%] w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-darkred"
                    {...register("loanId")}
                  />
                  {errors.loanId && (
                    <p className="text-red-500 text-sm">
                      {errors.loanId.message}
                    </p>
                  )}
                  {error?.length > 0 && (
                    <p className="text-[#ff0000]">{error}</p>
                  )}
                </div>
              </div>
              <div className="flex  lg:w-[92%] w-full items-start space-x-3">
                <input
                  type="checkbox"
                  id="agree"
                  className="mt-1"
                  checked={agreed}
                  onChange={handleCheckboxChange}
                />
                <label
                  htmlFor="agree"
                  className="text-sm text-gray-700 md:pr-10 pr-4 font-bold"
                >
                  By clicking the checkbox, I agree to the
                  <a
                    href={handleCheckboxChange}
                    className="text-yellow-600 underline px-1"
                  >
                    Terms of Service
                  </a>
                  for the usage of QR code by the Ambit Finvest.
                </label>
              </div>
              <button
                type="submit"
                className="py-3 mt-5 px-5 bg-darkred text-white font-bold rounded-lg hover:bg-darkred transition-colors"
              >
                {"PROCEED"}
              </button>
            </form>
          )}

          {activeStep === 2 && (
            <div className="border-2 px-5 py-14 flex justify-center flex-col items-center border-gray-300">
              <h2 className="text-xl font-bold">Customer Details</h2>
              <div className="flex flex-col justify-center items-center">
                <p>Customer : {qrData?.customer_name}</p>
                <p>Product Name : {qrData?.product_name}</p>
              </div>

              <button
                className="py-3 mt-5 px-5 bg-darkred text-white font-bold rounded hover:bg-darkred transition-colors"
                onClick={() => setActiveStep(3)}
              >
                Proceed to Generate QR Code
              </button>
            </div>
          )}
          {activeStep === 3 && (
            <div className="border-2 px-5 py-14 flex justify-center flex-col items-center border-gray-300">
              <p className="text-gray-600">Your QR code has been generated!</p>
              <img
                src={qrData?.qr_code_link}
                alt="QR Code"
                className="h-[200px] w-[200px]"
              />
              <a
                className="text-[#ff0000] mt-4 "
                download
                href={qrData?.qr_code_link}
              >
                Download your QR
              </a>
              <div>
                <p className="text-gray-600 mt-4">
                  Disclaimer: Please note that the QR code provided is intended
                  solely for the EMI payments and charges. It should not be used
                  for part pre-payments or foreclosure payments.If any part
                  pre-payment or foreclosure payment received through QR, the
                  same would be accounted as EMI only and account will not be
                  foreclosed and part pre-payment will not be adjusted
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <Modal onClose={handleCancel} onAgree={handleAgree}>
          <h2 className="text-lg font-bold mb-4">Terms and Conditions</h2>
          <p className="text-gray-700">
            Please review and agree to the terms and conditions before
            proceeding.
          </p>
        </Modal>
      )}
      <NewsLetter />
    </section>
  );
};

export default LoanForm;
