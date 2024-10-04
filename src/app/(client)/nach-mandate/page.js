"use client";
import axios from "axios";
import FAQComponent from "@/src/components/FAQComponent";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { useEffect, useState } from "react";
import apiUrls from "@/src/apis/urls";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { Loading } from "@/src/components/shared/Loading";
import moment from "moment";
import NewsLetter from "@/src/components/newsLetter";
import { Box, Flex, Text, Icon } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { FaVideo } from "react-icons/fa"; // Example using FontAwesome icons

const Modal = ({ onClose, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-2xl">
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
  const router = useRouter();
  const [error, setError] = useState("");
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
  const [token, setToken] = useState("");
  const [bankList, setBankList] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState("");
  const [accountName, setAccountName] = useState("");
  const [bankAccountNo, setBankAccountNo] = useState("");
  const [confirmBankAccountNo, setConfirmBankAccountNo] = useState("");
  const [accountType, setAccountType] = useState("");
  const [bankName, setBankName] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [validationContent, setValidationContent] = useState("");
  const [showValidationContent, setShowValidationContent] = useState(false);
  const [successContent, setSuccessContent] = useState("");
  const [showSuccessContent, setShowSuccessContent] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showVideoContent, setShowVideoContent] = useState(false);
  const [makeProceedEnable, setMakeProceedEnable] = useState(false);

  const sendMail = async () => {
    const header = {
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJJbmZpbml0byIsImlhdCI6MTcyODAzMTEyOSwic3ViIjoiQW1iaXRGaW5faW5mYncxOWxpNTN3eGRuIn0.ulokvdamqaPmCFEeHENyF28vVOT9wt11RRkcNPIdTdw",
      "x-client-id": "AmbitFin_infbw19li53wxdn",
      "x-client-password": "qz933bfoi1t6et6ek2szsclhrdtexiey",
      "Content-Type": "application/json",
    };
    const body = {
      apiver: "1.0",
      email: {
        ver: "1.0",
        dlr: {
          url: "",
        },
        messages: [
          {
            id: "messageId1",
            addresses: [
              {
                subject:
                  "Request-NACH updation with Ambit Finvest Private Limited",
                address_seq_id: "addressSeq1",
                to: [
                  {
                    emailid: "harsh.k@webisdom.com",
                    name: "Harsh",
                    seq: "optional-seq-id",
                  },
                ],
                personalization_data: {
                  name: "Sample",
                },
              },
            ],
            subject:
              "Request-NACH updation with Ambit Finvest Private Limited",
            content: [
              {
                type: "text/html",
                value: `Dear Harssh<br/><br/>We value your relationship with Ambit Finvest Private Limited.<br/><br/>This is in reference to your request dated 04/10/2024 regarding your loan account no. 898767890987.<br/><br/>We would like to inform you that we have forwarded your request to the department concerned and will get back to you within 7 working days. We appreciate your patience and support.<br/><br/>For further queries or clarifications, please feel free to call us at +91 9115998000 or write to us at info.retail@ambit.co<br/><br/>Sincerely,<br/>Customer Service Team<br/>Ambit Finvest Private Limited`,
              },
            ],
            from: {
              emailid: "info.retailSME@afplinfo.ambit.co",
              name: "Ambit Finvest",
            },
            reply_to: {
              emailid: "harsh.k@webisdom.com",
              name: "Harsh",
            },
            category: "Marketing Category",
          },
        ],
      },
    };
    try {
      const response = await fetch("/api/unified/v2/send", {
        method: "POST",
        headers: header,
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        throw new Error("Error submitting the form");
      }
      const result = await response.json();

      setVerified(false);
      setLoanAccountNumber("");
    } catch (error) {}
};

  const handleRadioChange = (e) => {
    setNachMandate(e.target.value);
    setVerified(false);
    setLoanAccountNumber("");
    setOtpSent(false);
    setMobile("")
    setUserDetail(null);
    setShowUserDetails(false);
    setMakeProceedEnable(false)
  };

  const handleInputChange = (e) => {
    setError("");
    setLoanAccountNumber(e.target.value);
  };

  const banks = [
    {
      id: 665,
      name: "THE ADARSH CO OP URBAN BANK LTD",
      bank_code: "ACUX",
      mode: "debit card",
    },
    {
      id: 639,
      name: "AIRTEL PAYMENTS BANK LTD",
      bank_code: "AIRP",
      mode: "netbanking, debit card",
    },
    {
      id: 666,
      name: "THE AKOLA URBAN CO OP BANK LTD",
      bank_code: "AKOX",
      mode: "netbanking, aadhaar",
    },
  ];
  useEffect(() => {
    setBankList(banks);
  }, []);

  const handleBankChange = (e) => {
    setSelectedBankId(e.target.value);
  };
  const handleAccountTypeChange = (e) => {
    setAccountType(e.target.value);
  };

  const sendOtp = async () => {
    if(mobile?.length !== 10){
      return toast.error("Enter valid mobile number", {
        position: "top-center",
        autoClose: 6000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: { marginTop: "60px" },
      })
    }
    if(userDetail?.registered_mobile !== mobile){
      setError("Registered mobile number is incorrect");
      setVerified(false);
      setMobile("")
      return
    }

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
    } if(nachMandate === "create") {
      url = `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=DO NOT SHARE! Your one-time password to Create NACH Mandate with Ambit Finvest is :  ${generatedOtp}&dlr-mask=19&password=tion8922&dlr-url=null`;
    }

    try {
      const response = await axios.get(url);
      console.log("OTP sent successfully:", response);
      setOtpSent(true);
    } catch (error) {
      console.log(error, "nachotp");
    } finally {
      setOtpSent(true);

      toast.success("OTP Sent Successfully!", {
        position: "top-center",
        autoClose: 6000,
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
      onSuccess: async (data) => {
        if (!data?.data?.umrn && nachMandate !== "create") {
          setError(
            "We regret to inform you that NACH Is Not Registered In Your Loan Account. For further queries, write to us at info.retail@ambit.co."
          );
          return;
        }
        if (data?.data?.umrn && nachMandate === "create") {
          setError("There is an existing NACH active in your Loan account");
          return;
        }

        setUserDetail(data?.data);
        setVerified(true);
        setError("");
        if(nachMandate === "create"){
          setMakeProceedEnable(true)
        }
        try {
          const response = await fetch("/api/getToken", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              // "api-key": "NjZlYmQ5YjBkYjY0NDdjNGQ1ODE4MjZhOTBmYzJkODM=",
              "api-key": "OTViMGMyMTE3ZGE2MGVhMDM3MDMxMzRmYzIwMjAyMmY=",
            },
          });

          if (!response.ok) {
            throw new Error("Network response was not ok");
          }

          const data = await response.json();
          setToken(data?.token);
        } catch (error) {
          console.error("There was a problem with the fetch operation:", error);
        }
      },
      onFail: (err) => {
        setError(err?.data?.message);
        setVerified(false);
        setMobile("");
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
        setShowUserDetails(true);
        setUserDetail(data?.data);
        setMakeProceedEnable(true);
      },
      onFail: (err) => {
        setShowValidationContent(true);
        setValidationContent(err?.data?.message);
        setVerified(false);
        setMobile("")
      },
    });
  };

  const handleFormOption = (option) => {
    setFormType(option);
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
          onSuccess: async () => {

            setVerified(false);
            setLoanAccountNumber("");
            setOtpSent(false);
            setMobile("")
            setUserDetail(null);
            setShowUserDetails(false);
            setMakeProceedEnable(false)
            toast.success("Requested submitted successfully", {
              position: "top-center",
              autoClose: 6000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              style: { marginTop: "60px" },
            });

            const responses = await axios.get(
              `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${
                userDetail?.registered_mobile
              }&from=AMBITF&text=Your request for ${
                nachMandate === "create"
                  ? "creation"
                  : nachMandate === "amend"
                  ? "amendment"
                  : nachMandate === "cancel"
                  ? "cancellation"
                  : nachMandate === "stop"
                  ? "suspension"
                  : ""
              } of mandate with number ${
                userDetail?.umrn
              } registered with Ambit Finvest Pvt. Ltd. in your Loan account ${loanAccountNumber} has been received successfully. Our team will reach out to you at the earliest.&dlr-mask=19&password=tion8922&dlr-url=null.`
            );




            const header = {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJJbmZpbml0byIsImlhdCI6MTcyODAzMTEyOSwic3ViIjoiQW1iaXRGaW5faW5mYncxOWxpNTN3eGRuIn0.ulokvdamqaPmCFEeHENyF28vVOT9wt11RRkcNPIdTdw",
              "x-client-id": "AmbitFin_infbw19li53wxdn",
              "x-client-password": "qz933bfoi1t6et6ek2szsclhrdtexiey",
              "Content-Type": "application/json",
            };
            const body = {
              apiver: "1.0",
              email: {
                ver: "1.0",
                dlr: {
                  url: "",
                },
                messages: [
                  {
                    id: "messageId1",
                    addresses: [
                      {
                        subject:
                          "Request-NACH updation with Ambit Finvest Private Limited",
                        address_seq_id: "addressSeq1",
                        to: [
                          {
                            emailid: userDetail?.registered_email,
                            name: "Harsh",
                            seq: "optional-seq-id",
                          },
                        ],
                        personalization_data: {
                          name: "Sample",
                        },
                      },
                    ],
                    subject:
                      "Request-NACH updation with Ambit Finvest Private Limited",
                    content: [
                      {
                        type: "text/html",
                        value: `Dear ${
                          userDetail?.customer_name
                        }<br/><br/>We value your relationship with Ambit Finvest Private Limited.<br/><br/>This is in reference to your request dated ${moment(
                          new Date()
                        ).format(
                          "DD/MM/YYYY"
                        )} regarding your loan account no. ${loanAccountNumber}.<br/><br/>We would like to inform you that we have forwarded your request to the department concerned and will get back to you within 7 working days. We appreciate your patience and support.<br/><br/>For further queries or clarifications, please feel free to call us at +91 9115998000 or write to us at info.retail@ambit.co<br/><br/>Sincerely,<br/>Customer Service Team<br/>Ambit Finvest Private Limited`,
                      },
                    ],
                    from: {
                      emailid: "info.retailSME@afplinfo.ambit.co",
                      name: "Ambit Finvest",
                    },
                    reply_to: {
                      emailid: userDetail?.registered_email,
                      name: userDetail?.customer_name,
                    },
                    category: "Marketing Category",
                  },
                ],
              },
            };

            const bodies = {
              apiver: "1.0",
              email: {
                ver: "1.0",
                dlr: {
                  url: "",
                },
                messages: [
                  {
                    id: "messageId1",
                    addresses: [
                      {
                        subject:
                          "Request-NACH updation with Ambit Finvest Private Limited",
                        address_seq_id: "addressSeq1",
                        to: [
                          {
                            emailid: "info.retail@ambit.co",
                            name: "AMBIT",
                            seq: "optional-seq-id",
                          },
                        ],
                        personalization_data: {
                          name: "Sample",
                        },
                      },
                    ],
                    subject:
                      "Request-NACH updation with Ambit Finvest Private Limited",
                    content: [
                      {
                        type: "text/html",
                        value: `Dear ${
                          userDetail?.customer_name
                        }<br/><br/>We value your relationship with Ambit Finvest Private Limited.<br/><br/>We refer to your request dated ${moment(
                          new Date()
                        ).format(
                          "DD/MM/YYYY"
                        )}, regarding your loan account no.${loanAccountNumber}.<br/><br/>We would like to inform you that we have forwarded your request to the department concerned and shall get back to you within 7 working days. We appreciate your patience/support.<br/>For further queries or clarifications, please feel free to call us at +91 9115998000 or write to us at info.retail@ambit.co<br/><br/>Sincerely,<br/>Customer Service Team,<br/>Ambit Finvest Private Limited`,
                      },
                    ],
                    from: {
                      emailid: "info.retailSME@afplinfo.ambit.co",
                      name: "Ambit Finvest",
                    },
                    reply_to: {
                      emailid: "info.retail@ambit.co",
                      name: "AMBIT FINVEST",
                    },
                    category: "Marketing Category",
                  },
                ],
              },
            };

            try {
              const response = await fetch("/api/unified/v2/send", {
                method: "POST",
                headers: header,
                body: JSON.stringify(bodies),
              });
              if (!response.ok) {
                throw new Error("Error submitting the form");
              }
              const result = await response.json();
              console.log(result);
            } catch (error) {}

            try {
              const response = await fetch("/api/unified/v2/send", {
                method: "POST",
                headers: header,
                body: JSON.stringify(body),
              });
              if (!response.ok) {
                throw new Error("Error submitting the form");
              }
              const result = await response.json();
              setVerified(false);
              setLoanAccountNumber("");
              // setTimeout(() => {
              //   if (typeof window !== "undefined") {
              //     window.location.reload();
              //   }
              // }, 3000);
            } catch (error) {}
          },
        });
      } catch (error) {
        console.log(error);
      }
    }
  };

  const fetchBankList = async () => {
    try {
      const response = await fetch("/api/getBankList", {
        method: "GET", // or 'POST' if the endpoint requires POST method
        headers: {
          "Content-Type": "application/json",
          // "api-key": "NjZlYmQ5YjBkYjY0NDdjNGQ1ODE4MjZhOTBmYzJkODM=", // Your API key
          "api-key": "OTViMGMyMTE3ZGE2MGVhMDM3MDMxMzRmYzIwMjAyMmY=",
        },
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setBankList(data?.data?.banks);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };

  useEffect(() => {
    fetchBankList();
  }, []);

  const renderFormContent = () => {
    const handleSubmit = async () => {
      if (bankAccountNo !== confirmBankAccountNo) {
        alert("Bank account numbers do not match");
        return;
      }
      const requestBody = {
        loan_no: loanAccountNumber,
        seq_tp: "RCUR",
        frqcy: "ADHO",
        frst_colltn_dt: userDetail?.emi_due_date || "2029-10-17",
        fnl_colltn_dt: "2030-10-20",
        start_date: "2029-10-19",
        colltn_until_cncl: false,
        colltn_amt: userDetail?.installment_amount,
        debit_type: false,
        mobile_no: mobile,
        tel_no: "",
        email: userDetail?.registered_email || "amit.pawar@ambit.co",
        category_id: 7,
        account_holder_name: accountName,
        customer_name: "Harsh",
        bank_id: selectedBankId,
        auth_type: formType === "E-mandate" ? "" : "",
        account_type: accountType,
        ifsc_code: ifscCode,
        bank_account_no: bankAccountNo,
        bank_account_no_confirmation: confirmBankAccountNo,
        addnl2: "",
        addnl3: "",
        addnl4: "",
        addnl5: "",
      };

      const headers = {
        Cookie: "ci_session=i05fhbi66vkakirelj02n6dfgt1",
        Token: token,
        "Content-Type": "application/json",
        // "api-key": "NjZlYmQ5YjBkYjY0NDdjNGQ1ODE4MjZhOTBmYzJkODM=",
        "api-key": "OTViMGMyMTE3ZGE2MGVhMDM3MDMxMzRmYzIwMjAyMmY=",
      };

      try {
        const response = await fetch(
          "/api/RegisterMandate/collectMandateDetails",
          {
            method: "POST",
            headers: headers,
            body: JSON.stringify(requestBody),
          }
        );

        if (!response.ok) {
          throw new Error("Error submitting the form");
        }
        const resp = await response.json();

        function removeHttps(url) {
          // Check if the URL starts with 'https://', and remove it
          if (url.startsWith("https://")) {
            return url.slice(8); // Slice starting from the 8th character
          }
          return url; // If 'https://' is not found, return the original URL
        }

        const newUrl = removeHttps(resp?.data?.url);
        try {
          const responses = await axios.get(
            `https://http.myvfirst.com/smpp/sendsms?username=volitnltdhttp&to=${mobile}&from=AMBITF&text=You have initiated an E-Mandate registration with Ambit Finvest Pvt. Ltd. for your account number ending with ${loanAccountNumber
              ?.toString()
              ?.slice(
                -4
              )}. Please click here ${newUrl} to proceed.&dlr-mask=19&password=tion8922&dlr-url=null.`
          );
        } catch (error) {}


        const header = {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJJbmZpbml0byIsImlhdCI6MTcyODAzMTEyOSwic3ViIjoiQW1iaXRGaW5faW5mYncxOWxpNTN3eGRuIn0.ulokvdamqaPmCFEeHENyF28vVOT9wt11RRkcNPIdTdw",
          "x-client-id": "AmbitFin_infbw19li53wxdn",
          "x-client-password": "qz933bfoi1t6et6ek2szsclhrdtexiey",
          "Content-Type": "application/json",
        };

        const bodies = {
          apiver: "1.0",
          email: {
            ver: "1.0",
            dlr: {
              url: "",
            },
            messages: [
              {
                id: "messageId1",
                addresses: [
                  {
                    subject:
                      "Request-NACH updation with Ambit Finvest Private Limited",
                    address_seq_id: "addressSeq1",
                    to: [
                      {
                        emailid: "info.retail@ambit.co",
                        name: "AMBIT FINVEST",
                        seq: "optional-seq-id",
                      },
                    ],
                    personalization_data: {
                      name: "Sample",
                    },
                  },
                ],
                subject:
                  "Request-NACH updation with Ambit Finvest Private Limited",
                content: [
                  {
                    type: "text/html",
                    value: `Dear ${
                      userDetail?.customer_name
                    }<br/><br/>We value your relationship with Ambit Finvest Private Limited.<br/><br/>This is in reference to your request dated ${moment(
                      new Date()
                    ).format(
                      "DD/MM/YYYY"
                    )} regarding your loan account no. ${loanAccountNumber}<br/><br/>We would like to inform you that you have initiated an E-Mandate registration with Ambit Finvest Pvt. Ltd. Please click here - ${
                      resp?.data?.url
                    } to proceed.<br/><br/>For any further queries or clarifications, please feel free to call us at 9115998000 or write to us at info.retail@ambit.co.<br/><br/>Sincerely,<br/>Customer Service Team<br/>Ambit Finvest Private Limited`,
                  },
                ],
                from: {
                  emailid: "info.retailSME@afplinfo.ambit.co",
                  name: "Ambit Finvest",
                },
                reply_to: {
                  emailid: "info.retail@ambit.co",
                  name: "AMBIT",
                },
                category: "Marketing Category",
              },
            ],
          },
        };

        const body = {
          apiver: "1.0",
          email: {
            ver: "1.0",
            dlr: {
              url: "",
            },
            messages: [
              {
                id: "messageId1",
                addresses: [
                  {
                    subject:
                      "Request for NACH Creation/Registration with Ambit Finvest Pvt Ltd",
                    address_seq_id: "addressSeq1",
                    to: [
                      {
                        emailid: userDetail?.registered_email,
                        name: userDetail?.customer_name,
                        seq: "optional-seq-id",
                      },
                    ],
                    personalization_data: {
                      name: "Sample",
                    },
                  },
                ],
                subject:
                  "Request for NACH Creation/Registration with Ambit Finvest Pvt Ltd",
                content: [
                  {
                    type: "text/html",
                    value: `Dear ${
                      userDetail?.customer_name
                    }<br/><br/>We value your relationship with Ambit Finvest Private Limited.<br/><br/>This is in reference to your request dated ${moment(
                      new Date()
                    ).format(
                      "DD/MM/YYYY"
                    )} regarding your loan account no. ${loanAccountNumber}<br/><br/>We would like to inform you that you have initiated an E-Mandate registration with Ambit Finvest Pvt. Ltd. Please click here - ${
                      resp?.data?.url
                    } to proceed.<br/><br/>For any further queries or clarifications, please feel free to call us at 9115998000 or write to us at info.retail@ambit.co.<br/><br/>Sincerely,<br/>Customer Service Team<br/>Ambit Finvest Private Limited`,
                  },
                ],
                from: {
                  emailid: "info.retailSME@afplinfo.ambit.co",
                  name: "Ambit Finvest",
                },
                reply_to: {
                  emailid: userDetail?.registered_email,
                  name: userDetail?.customer_name,
                },
                category: "Marketing Category",
              },
            ],
          },
        };

        try {
          const response = await fetch("/api/unified/v2/send", {
            method: "POST",
            headers: header,
            body: JSON.stringify(bodies),
          });
          if (!response.ok) {
            throw new Error("Error submitting the form");
          }
          const result = await response.json();
          console.log(result);
        } catch (error) {}
        try {
          const respons = await fetch("/api/unified/v2/send", {
            method: "POST",
            headers: header,
            body: JSON.stringify(body),
          });
          if (!respons.ok) {
            throw new Error("Error submitting the form");
          }
          const res = await respons.json();
          console.log(res);
        } catch (e) {
          console.log(e);
        }


        postQuery({
          url: apiUrls?.nachMandate.addNachMandate,
          postData: {
            type_of_request: nachMandate,
            loan_account_number: loanAccountNumber,
            registered_mobile: mobile,
          },
          onSuccess: () => {
            setShowSuccessContent(true);
            setSuccessContent(resp?.data?.url);
            setVerified(false);
            setLoanAccountNumber("");
            // setShowValidationContent(true);
            // setValidationContent(
            //   `You have initiated an E-Mandate registration with Ambit Finvest Pvt Ltd for your account number ${loanAccountNumber}. Please click here ${resp?.data?.url} to proceed`
            // );

            // toast.success(
            //   `Your request for ${
            //     nachMandate === "create"
            //       ? "creation"
            //       : nachMandate === "amend"
            //       ? "amendment"
            //       : nachMandate === "cancel"
            //       ? "cancellation"
            //       : "stop"
            //   } registered with Ambit Finvest Pvt. Ltd. in your Loan account ${loanAccountNumber} has been received successfully. Our team will reach out to you at the earliest.`,
            //   {
            //     position: "top-center",
            //     autoClose: 10000,
            //     hideProgressBar: false,
            //     closeOnClick: true,
            //     pauseOnHover: true,
            //     draggable: true,
            //     progress: undefined,
            //     style: { marginTop: "60px" },
            //   }
            // );
          },
        });
      } catch (error) {
        console.error("Error:", error);
      }
      setAccountForm(false);
    };

    return formType === "E-mandate" || formType === "E-Sign" ? (
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg">
        <h3 className="text-center text-2xl font-bold mb-6">{formType} Form</h3>
        <form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Account Name
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  placeholder="Enter your account name"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Confirm Bank Account Number
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  placeholder="Confirm your bank account number"
                  value={confirmBankAccountNo}
                  onChange={(e) => setConfirmBankAccountNo(e.target.value)}
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Account Type
                </label>
                <select
                  id="account"
                  value={accountType}
                  onChange={handleAccountTypeChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                >
                  <option value="">Select Account Type</option>
                  <option id="Cash Credit" value={"CC"}>
                    Cash Credit
                  </option>
                  <option id="Saving Account" value={"Savings"}>
                    Saving Account
                  </option>
                  <option id="Current account" value={"Current"}>
                    Current account
                  </option>
                  <option id="KKC account" value={"OTHER"}>
                    KKC account
                  </option>
                  <option id="Overdraft Account" value={"OTHER"}>
                    Overdraft Account
                  </option>
                </select>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Customer Bank Account Number
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  placeholder="Enter your bank account number"
                  value={bankAccountNo}
                  onChange={(e) => setBankAccountNo(e.target.value)}
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Bank Name
                </label>
                <select
                  id="bank"
                  value={selectedBankId}
                  onChange={handleBankChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  required
                >
                  <option value="">Select Bank</option>
                  {bankList.map((bank) => (
                    <option key={bank.id} value={bank.id}>
                      {bank.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  IFSC Code
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  placeholder="Enter IFSC Code"
                  value={ifscCode}
                  onChange={(e) => setIfscCode(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="button"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md transition-colors duration-300"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    ) : (
      <div className="flex flex-col justify-center items-center bg-white rounded-lg max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Please select an option
        </h2>

        <div className="flex gap-6">
          <button
            className="bg-[#f30402] text-white px-6 py-2 h-[45px] shadow-md rounded-[5px] transition-transform transform hover:scale-105"
            onClick={() => handleFormOption("E-mandate")}
          >
            E-mandate
          </button>

          <button
            className="border-2 border-[#853047e6] text-[#fff] px-6 py-2 rounded-[5px] h-[45px] bg-[#853047e6] transition-colors duration-300 shadow-md hover:shadow-lg hover:scale-105"
            onClick={() => handleFormOption("E-Sign")}
          >
            e-Sign
          </button>
        </div>

        <div className="w-full mt-4">
          <div className="font-semibold cursor-pointer ">
            What is e-Mandate?
          </div>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          An e-Mandate is a digital payment service that allows customers to
          authorize recurring payments from their bank accounts to a service
          provider or lender. It&#39;s a standing instruction that&#39;s
          provided to the bank and other institutions, which then automatically
          deducts the specified amount from the customer&#39;s account. Here are
          some benefits of e-mandates:
        </div>

        <div className="w-full mt-4">
          <div className="font-semibold cursor-pointer">
            What is e-Sign Mandate?
          </div>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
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
        </div>
      </div>
    );
  };

  const renderModelValidationCondtion = () => {
    return (
      <div>
        <p className="text-red-500 text-sm">{validationContent}</p>
      </div>
    );
  };

  const renderVideoContent = () => {
    return (
      <Flex
        p={6}
        maxW="1000px"
        mx="auto"
        justify="space-between"
        align="center"
        wrap="wrap"
        gap={6}
      >
        {/* First video box */}
        <Box
          onClick={() => {
            router.push("/nach-mandate/video-guide-for-creation");
          }}
          as="button"
          w="100%"
          maxW="620px"
          p={16}
          bg="white"
          rounded="2xl"
          shadow="lg"
          borderWidth="2px"
          borderColor="gray.100"
          _hover={{ shadow: "2xl", transform: "scale(1.05)" }}
          transition="all 0.3s ease"
        >
          <Icon as={FaVideo} boxSize={24} color="blue.500" mr={4} />
          <Text fontSize="lg" fontWeight="bold" color="gray.800">
            Watch video for creating NACH Mandate
          </Text>
        </Box>

        <Box
          onClick={() => {
            router.push("/nach-mandate/video-guide-for-creation");
          }}
          as="button"
          w="100%"
          maxW="620px"
          p={16}
          bg="white"
          rounded="2xl"
          shadow="lg"
          borderWidth="2px"
          borderColor="gray.100"
          _hover={{ shadow: "2xl", transform: "scale(1.05)" }}
          transition="all 0.3s ease"
        >
          <Icon as={FaVideo} boxSize={24} color="red.500" mr={4} />
          <Text fontSize="lg" fontWeight="bold" color="gray.800">
            Watch video for cancelling, amending, and suspending NACH Mandate
          </Text>
        </Box>
      </Flex>
    );
  };

  const renderSuccessModal = () => {
    return (
      <div className="bg-white rounded-lg p-3 max-w-2xl mx-auto">
        <div className="flex flex-col items-center">
          <div className="bg-green-100 p-4 rounded-full">
            <svg
              className="w-16 h-16 text-green-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M9 12l2 2l4-4M7 12l2 2l8-8"
              />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mt-4">
            {formType} Registration Initiated!
          </h2>

          <p className="text-gray-600 text-center mt-2">
            You have successfully initiated an {formType} registration with
            Ambit Finvest Pvt Ltd for your account Number
            <br />
            <span className="font-semibold text-gray-800">
              {loanAccountNumber}
            </span>
            <br />
            Please click the link below to proceed. The same link has also been
            sent to your registered email address and via SMS for completion.
          </p>

          {/* Displaying the URL directly */}
          <a
            target="_blank"
            href={successContent}
            className="mt-4 text-[13px] text-blue-500 font-semibold border-b-2 border-blue-500 hover:text-blue-700 hover:border-blue-700 transition duration-300 ease-in-out"
          >
            {successContent}
          </a>
        </div>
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
  ];
  const text =
    "Have a question? Check out our FAQ. If you still can't find the answer you're looking for, feel free to contact our supportteam.";

  if (addFormLoading) {
    return <Loading />;
  }

  return (
    <div>
      <ToastContainer />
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
                // onClick={sendMail}
                onClick={verifyHandler}
                className="bg-[#F00402] text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200"
              >
                Validate
              </button>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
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
                  {(nachMandate === "cancel" ||
                    nachMandate === "stop" ||
                    nachMandate === "amend") && (
                    <button
                      onClick={ViewDetails}
                      className="bg-[#F00402] text-white w-[180px] py-2 rounded-md hover:bg-red-700 transition duration-200"
                    >
                      Display Details
                    </button>
                  )}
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
              showUserDetails &&
              (nachMandate === "cancel" ||
                nachMandate === "stop" ||
                nachMandate === "amend") &&
              verified && (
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
              disabled={
                !verified || !makeProceedEnable || !mobile?.length === 10
              }
              onClick={otpSent ? submit : verifyAccount}
              className="bg-[#F00402] disabled:cursor-not-allowed disabled:bg-gray-500 text-white w-[200px] py-2 rounded-md hover:bg-red-700 transition duration-200"
            >
              {otpSent ? "Submit" : "Proceed with verification"}
            </button>
          </div>
          <div className="p-6 bg-white  rounded-lg max-w-md ">
            <p className="text-md font-semibold text-gray-700 mb-4">
              Need Help?
            </p>
            <ul className="space-y-2">
              <li className="text-[#f30402] font-medium">
                1.{" "}
                <a
                  target="_blank"
                  href="https://ambittestbucket.s3.eu-north-1.amazonaws.com/User+Manual.docx+(1).pdf"
                  className="text-[#f30402] font-medium text-[14px] hover:underline hover:text-[#f30402] transition duration-200 ease-in-out"
                >
                  Click here to view user manual
                </a>
              </li>
              <li className="text-[#f30402] font-medium">
                2.{" "}
                <span
                  onClick={() => setShowVideoContent(true)}
                  href="#"
                  className="text-[#f30402] text-[14px] cursor-pointer font-medium hover:underline hover:text-[#f30402] transition duration-200 ease-in-out"
                >
                  Click here to view video guide
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {showAccountForm && (
        <Modal
          onClose={() => {
            setFormType("");
            setVerified(false);
            if(formType === ""){
              if(window !== undefined){
                window.location.reload()
              }
            }
          }}
        >
          <div className="modal-content">{renderFormContent()}</div>
        </Modal>
      )}

      {showValidationContent && (
        <Modal
          onClose={() => {
            setShowValidationContent(false);
            setVerified(false);
          }}
        >
          <div className="modal-content">{renderModelValidationCondtion()}</div>
        </Modal>
      )}

      {showSuccessContent && (
        <Modal
          onClose={() => {
            setShowSuccessContent(false);
            setVerified(false);
          }}
        >
          <div className="modal-content">{renderSuccessModal()}</div>
        </Modal>
      )}

      {showVideoContent && (
        <Modal
          onClose={() => {
            setShowVideoContent(false);
            setVerified(false);
          }}
        >
          <div className="modal-content">{renderVideoContent()}</div>
        </Modal>
      )}

      <div className="my-10">
        <div className="w-full md:max-w-5xl mx-auto">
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
            <NewsLetter />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NachComponent;
