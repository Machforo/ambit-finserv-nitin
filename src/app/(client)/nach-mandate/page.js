"use client";
import axios from "axios";
import FAQComponent from "@/src/components/FAQComponent";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { useEffect, useState } from "react";
import apiUrls from "@/src/apis/urls";
import { toast } from "react-toastify";

const Modal = ({ onClose, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-lg">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

const NachComponent = () => {
  const [error, setError] = useState(false);
  const [nachMandate, setNachMandate] = useState("cancel");
  const [loanAccountNumber, setLoanAccountNumber] = useState("");
  const [verified, setVerified] = useState(false);
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [otp, setOtp] = useState();
  const [showAccountForm, setAccountForm] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [mobile, setMobile] = useState("");
  const [userDetail, setUserDetail] = useState(null);
  const [formType, setFormType] = useState("");
  const [bankDetailsData, setBankDetailsData] = useState([]);
  const handleRadioChange = (e) => {
    setNachMandate(e.target.value);
  };

  const handleInputChange = (e) => {
    setError(false);
    setLoanAccountNumber(e.target.value);
  };

  console.log(showAccountForm, "showAccountForm");

  const sendOtp = async () => {
    const generatedOtp = Math.floor(1000 + Math.random() * 9000);
    setOtp(generatedOtp);
    let url;
    if (nachMandate === "cancel") {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password for Cancelling NACH Mandate with Ambit Finvest is : ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    }
    if (nachMandate === "stop") {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password for Stopping NACH Mandate with Ambit Finvest is :  ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    }
    if (nachMandate === "amend") {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password to Amend NACH Mandate with Ambit Finvest is :  ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    } else {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password to Create NACH Mandate with Ambit Finvest is :  ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    }

    try {
      const response = await axios.get(url);
      console.log("OTP sent successfully:", response);
    } catch (error) {
      console.log(error, "nachotp");
    } finally {
      setOtpSent(true);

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
  };
  const verifyHandler = () => {
    postQuery({
      url: apiUrls?.loandetails.validate,
      postData: { loan_account_number: loanAccountNumber },
      onSuccess: () => {
        setVerified(true);
      },
      onFail: (err) => {
        setError(true);
        console.log(err?.message, "NUPAY");
      },
    });
  };

  const ViewDetails = async () => {
    postQuery({
      url: apiUrls?.loandetails.validate,
      postData: {
        loan_account_number: loanAccountNumber,
        registered_mobile: mobile,
      },
      onSuccess: (data) => {
        setUserDetail(data?.data);
      },
      onFail: () => {},
    });
  };

  const handleFormOption = (option) => {
    setFormType(option); // Set the form type to "E-mandate" or "E-Sign"
  };

  const submit = () => {
    if (nachMandate === "create") {
      setAccountForm(true);

      return;
    }
    if (enteredOtp == otp) {
      try {
        postQuery({
          url: apiUrls?.nachMandate.addNachMandate,
          postData: {
            type_of_request: nachMandate,
            loan_account_number: loanAccountNumber,
            registered_mobile: mobile,
          },
          onSuccess: () => {
            toast.success("Requested submitted successfully", {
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
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    const fetchBankList = async () => {
      try {
        const response = await axios.get(
          "https://nupaybiz.com/uat/api/EMandate/getBankList",
          {
            headers: {
              "Token":"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6Ik5qWmxZbVE1WWpCa1lqWTBORGRqTkdRMU9ERTRNalpoT1RCbVl6SmtPRE09IiwidGltZXN0YW1wIjoxNzI2MDg4Mzk0fQ.7EFvk0dNMLqPwePGE6EKLgvgWV7VUzLn2p61zAkRVHQ",
              "api-key": "NjZlYmQ5YjBkYjY0NDdjNGQ1ODE4MjZhOTBmYzJkODM=",
              "Content-Type": "application/json",
            },
          }
        );

        setBankDetailsData(response?.data?.banks);
      } catch (e) {
        console.error("Error fetching bank list", e);
      }
    };

    fetchBankList();
  }, []);

  console.log(bankDetailsData, "setData");

  const renderFormContent = () => {
    const handleSubmit = () => {
      // You can add any form validation logic here if needed.
      toast.success("NACH Mandate created successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      setAccountForm(false);
    };

    return formType === "E-mandate" || formType === "E-Sign" ? (
      <div>
        <h3>{formType} Form</h3>
        <form>
          {/* Account Name */}
          <div className="mb-4">
            <label className="block mb-2">Account Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              placeholder="Enter your account name"
            />
          </div>

          {/* Customer Bank Account Number */}
          <div className="mb-4">
            <label className="block mb-2">Customer Bank Account Number</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              placeholder="Enter your bank account number"
            />
          </div>

          {/* Confirm Customer Bank Account Number */}
          <div className="mb-4">
            <label className="block mb-2">Confirm Bank Account Number</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              placeholder="Confirm your bank account number"
            />
          </div>

          {/* Account Type */}
          <div className="mb-4">
            <label className="block mb-2">Account Type</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              placeholder="Add account type"
            />
          </div>

          {/* Bank Name */}
          <div className="mb-4">
            <label className="block mb-2">Bank Name</label>
            <select className="w-full p-2 border rounded">
              <option value="">Select Bank</option>
              <option value="sbi">State Bank of India (SBI)</option>
              <option value="hdfc">HDFC Bank</option>
              <option value="icici">ICICI Bank</option>
              <option value="axis">Axis Bank</option>
              <option value="pnb">Punjab National Bank (PNB)</option>
              {/* Add more bank options as required */}
            </select>
          </div>

          {/* IFSC Code */}
          <div className="mb-4">
            <label className="block mb-2">IFSC Code</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              placeholder="Enter IFSC Code"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="button"
              className="bg-red-600 text-white px-4 py-2 rounded-md"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    ) : (
      <div className="flex justify-between">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md"
          onClick={() => handleFormOption("E-mandate")}
        >
          E-mandate
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-md"
          onClick={() => handleFormOption("E-Sign")}
        >
          E-Sign
        </button>
      </div>
    );
  };
  const verifyAccount = async () => {
    await sendOtp();
  };

  const FAQ = [
    {
      title: "What is the National Automated Clearing House?",
      description: (
        <p>
          National Automated Clearing House or NACH is an electronic mode of
          funds transfer from your bank account to Ambit Finvest Pvt Ltd(AFPL)
          bank account. Now you need not issue cheques every month for paying
          your monthly dues. You can set NACH for a Loan account, by which the
          chosen amount will be deducted directly from your bank account every
          month in favor of AFPL.. The amount will be credited to your loan
          account on the payment due date. Subject to realization.
        </p>
      ),
    },
    {
      title: "Are there any Charges for the registration/hold/Cancel?",
      description: (
        <p>
          Ambit Finvest doesn’t charge for the e-NACH registration/hold/cancel.
        </p>
      ),
    },
    {
      title: "How to change the details of the existing NACH mandate?",
      description: (
        <p>
          {
            "For any change in the existing NACH mandate. You are requested to place the request for Amend. Path >> Go to Ambit Finvest Pvt LTD Page >> go to the footer of the homepage >> Quick Links tab >> NACH Mandate >> Amend."
          }
        </p>
      ),
    },
    {
      title: "Are there any Charges for the Amend?",
      description: (
        <p>
          Yes, charges are applicable for NACH Amendment as per the schedule of
          charges.
        </p>
      ),
    },

    {
      title: "Can we Suspend /Revoke e-NACH?",
      description: (
        <p>
          {
            "Yes, you can hold/cancel NACH service at any point of time by submitting the online request for NACH Cancellation/Hold available on our website, in the post login section. Path >> Go to Ambit Finvest Pvt Ltd Page >> go to the footer of the homepage >> Quick Links tab >> NACH mandate >> Suspend /Revoke"
          }
        </p>
      ),
    },
    {
      title: "How I can Cancel / Suspend /Revoke NACH?",
      description: (
        <>
          <p>Steps for cancellation/suspend/revoke of NACH services.</p>
          <ul className="list-disc pl-5">
            <li>
              {
                "Path >> Go to Ambit Finvest Pvt Page >> go to the footer of the homepage >> Quick Links tab >> Nach Mandate>>"
              }
            </li>
            <li>{"Click on the NACH cancellation/suspend/revoke."}</li>
            <li>
              Please select the sub-category:- NACH Cancellation or NACH Suspend
              /Revoke.
            </li>
            <li>
              -If you select &#39;NACH Cancellation&#39; then the NACH facility
              on your account will be deactivated post verification from
              department concern.
            </li>
            <li>
              -If you select &#39;NACH Suspend /Revoke&#39; then the NACH
              facility on your account will be on Suspend /Revoke post
              verification from department concern.
            </li>
            <li>
              After processing your request, communication will be shared on
              your Registered Mobile Number/Registered email ID.
            </li>
          </ul>
          <>
            Note: End use of loans for personal purposes and/or speculation is
            not allowed
          </>
        </>
      ),
    },
    {
      title: "How to do the registration/Creation?",
      description: (
        <>
          <p>
            {
              "Path >> Go to Ambit Finvest Pvt Limited Page >> go to the footer of the homepage >> Quick Links tab >> Nach Mandate >> Click on Radio button :Create/register."
            }
          </p>
          <ul className="list-disc">
            <li>
              Step 1 :Enter your Loan no followed by Mobile no verification.
            </li>
            <li>Step 2 : Select either of the option:e-mandate and e-sign</li>
            <li>Step 3:Enter your bank details and submit.</li>
            <li>
              Step 4: A link will be triggered to your registered email ID and
              Mobile no.
            </li>
            <li>Step 5:Click on the link and complete the procedure</li>
          </ul>
        </>
      ),
    },
    {
      title: "What is e-Mandate?",
      description: (
        <>
          <p>
            An e-mandate is a digital payment service that allows customers to
            authorize recurring payments from their bank accounts to a service
            provider or lender. It&#39;s a standing instruction that&#39;s
            provided to the bank and other institutions, which then
            automatically deducts the specified amount from the customer&#39;s
            account. Here are some benefits of e-mandates:
          </p>
          <ul className="list-disc">
            <li>
              Faster and more efficient: E-mandates eliminate the need for
              physical paperwork, making the process faster and more efficient.
            </li>
            <li>The NACH will be activated on a real time base</li>
          </ul>
        </>
      ),
    },
    {
      title: "What is E-sign Mandate?",
      description: (
        <>
          <p>
            An e-Sign mandate is a system-generated mandate that is digitally
            signed by an Aadhaar holder. It&#39;s a form of mandate registration
            that allows customers to authenticate mandates using Aadhaar eSign.
            Here are some things to know about e-Sign mandates:
          </p>
          <ul>
            <li>
              <strong>Authentication : </strong>Customers can authenticate
              mandates with Aadhaar KYC from any device and anywhere.
            </li>
            <li>
              <strong>OTP : </strong>The Aadhaar-based eMandate process sends an
              OTP to the customer&#39;s Aadhaar-linked mobile number.
            </li>
            <li>
              <strong>Registration process : </strong>The e-Mandate registration
              process may vary depending on the bank or service provider and
              will take 5 working days for registration.
            </li>
          </ul>
        </>
      ),
    },
  ];
  const text =
    "Have a question? Check out our FAQ. If you still can't find the answer you're looking for, feel free to contact our supportteam.";

  return (
    <div>
      <div className="flex flex-col p-4 bg-white rounded-lg shadow-inner border mt-40 mb-8 mx-2 md:max-w-5xl md:mx-auto">
        <div className="relative flex justify-between items-center bg-[#722e3e] text-white p-4 rounded-t-lg">
          <h2 className="text-lg font-bold">
            Nach Mandate - Please fill in your Details
          </h2>
        </div>
        <div className="flex flex-col ">
          <div className="p-4 space-y-4">
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="nach_mandate"
                  value="cancel"
                  onChange={handleRadioChange}
                  checked={nachMandate === "cancel"}
                />
                <span>Cancel NACH Mandate</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="nach_mandate"
                  value="stop"
                  onChange={handleRadioChange}
                  checked={nachMandate === "stop"}
                />
                <span>Suspend/Revoke NACH Mandate</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="nach_mandate"
                  value="amend"
                  onChange={handleRadioChange}
                  checked={nachMandate === "amend"}
                />
                <span>Amend NACH Mandate</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="nach_mandate"
                  value="create"
                  onChange={handleRadioChange}
                  checked={nachMandate === "create"}
                />
                <span>Create/Register NACH Mandate</span>
              </label>
            </div>

            <div className="flex items-center mx-auto space-x-4 w-full max-w-md">
              <input
                type="text"
                placeholder="Your Loan Account Number (LAN)"
                className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
                value={loanAccountNumber}
                onChange={handleInputChange}
              />
              <button
                onClick={verifyHandler}
                className="bg-[#F00402] text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200"
              >
                Validate
              </button>
            </div>
            {error && (
              <p className="text-red-500 text-sm">
                The LAN entered by you doesn’t exist in the database of valid
                mandate, request you to reenter the correct LAN no or you may
                reach out to your local branch manager or contact us at:
                info.retail@ambit.co
              </p>
            )}
            {verified && (
              <>
                <div className="flex items-center mx-auto space-x-4 w-full max-w-md">
                  <input
                    type="text"
                    placeholder="Mobile Number"
                    className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                  {(nachMandate === "cancel" || nachMandate === "stop") && (
                    <button
                      onClick={ViewDetails}
                      className="bg-[#F00402] text-white w-[180px] py-2 rounded-md hover:bg-red-700 transition duration-200"
                    >
                      Display Details
                    </button>
                  )}{" "}
                </div>
                <div className="ml-[15rem]">
                  {otpSent && (
                    <input
                      type="text"
                      placeholder="Enter OTP"
                      className="flex-1 p-3 ml-4  border border-gray-300 rounded-full focus:outline-none focus:border-[#F00402]"
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                    />
                  )}
                </div>
              </>
            )}
            {userDetail &&
              (nachMandate === "cancel" || nachMandate === "stop") && (
                <div>
                  <p>Name : {userDetail?.customer_name}</p>
                  <p>Installment Amount : {userDetail?.installment_amount}</p>
                  <p>Sanction Amount : {userDetail?.sanction_amount}</p>
                  <p>UMRN : {userDetail?.umrn}</p>
                </div>
              )}
          </div>
          <div className="p-4 mt-4 flex justify-center">
            <button
              disabled={!verified}
              onClick={otpSent ? submit : verifyAccount}
              className="bg-[#F00402] disabled:cursor-not-allowed disabled:bg-gray-500 text-white w-[200px] py-2 rounded-md hover:bg-red-700 transition duration-200"
            >
              {otpSent ? "Submit" : "Proceed with verification"}
            </button>
          </div>
        </div>
      </div>

      {showAccountForm && (
        <Modal onClose={() => setAccountForm(false)}>
          <div className="modal-content">{renderFormContent()}</div>
        </Modal>
      )}

      <div className="my-10">
        <div className="w-full md:max-w-5xl mx-auto ">
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{text}</p>
            </div>
            <div className="space-y-4">
              {FAQ?.map((Faq, index) => (
                <FAQComponent
                  key={index}
                  idx={index}
                  question={Faq?.title}
                  answer={Faq.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NachComponent;
