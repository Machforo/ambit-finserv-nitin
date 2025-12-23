"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import CibilBanner from "../../../../public/cibil-score-banner.png";
import CibilLogo from "../../../../public/cibil-logo.png";
import CibilMobileView from "../../../assets/images/cibil-mobile.JPG";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FullScreenLoader from "@/src/components/fullScreenLoader";
import { Modal, Input, message, Radio } from "antd";
import { useRouter } from "next/navigation";
import axios from "axios";
import apiUrls from "@/src/apis/urls";
import apiClient from "@/src/apis/apiClient";
import { calculateCibilAnalysis } from "@/src/utils/cibilCalculations";
import EnhancedDatePicker from "@/src/components/EnhancedDatePicker/EnhancedDatePicker";

const idTypes = [
  { value: "TaxId", label: "Income Tax ID Number (PAN)" },
  { value: "PassportId", label: "Passport Number" },
  { value: "VoterId", label: "Voter ID Number" },
  { value: "DriversLicenseId", label: "Drivers License Number" },
  { value: "RationCardId", label: "Ration Card Number" },
];

const CibilScore = () => {
  const [loading, setLoading] = useState(false);
  const [clientKey, setClientKey] = useState("");
  const [currentClientKey, setCurrentClientKey] = useState("");
  const [currentPartnerCustomerId, setCurrentPartnerCustomerId] = useState("");
  const [selectedIdType, setSelectedIdType] = useState("TaxId");
  const [authData, setAuthData] = useState(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [alternateNumber, setAlternateNumber] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAlternateModalOpen, setIsAlternateModalOpen] = useState(false);
  const [isAlternateQuesOpen, setIsAlternateQuesOpen] = useState(false);
  const [AlternateQues, setAlternateQues] = useState({});
  const [question, setQuestion] = useState([]);
  const [selectedQuesAns, setSelectedQuesAns] = useState(null);
  const [isErrorOpen, setIsErrorOpen] = useState(false);
  const [isError, setIsError] = useState({
    heading: "",
    ErrorName: "Enter Alternate Mobile number",
  });
  const [heading, setHeading] = useState("");
  const [isCibilTermsModalOpen, setIsCibilTermsModalOpen] = useState(false);
  const [resendOtpLoading, setResendOtpLoading] = useState(false);
  const [resendOtpTimer, setResendOtpTimer] = useState(0);
  const [partnerCustomerId, setPartnerCustomerId] = useState("");
  const [selectedDate, setSelectedDate] = useState();
  const router = useRouter();
  const [utmData, setUtmData] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });
  const loanApplicationCreatedRef = useRef(false); // Track if loan application has been created
  const [formData, setFormData] = useState({
    gender: "Male",
    firstName: "",
    lastName: "",
    mobileNumber: "",
    email: "",
    idNumber: "",
    dateOfBirth: "",
    termsAccepted: true,
    conditionsAccepted: true,
  });

  const getCorrectUtm = (utm = "") => {
    const value = utm.toLowerCase();

    if (value.includes("google")) {
      console.log("setting GOOGLE when writing")
      return "GOOGLE";
    } else if (value.includes("ban") || value.includes("meta") || value.includes("facebook")) {
      return "META";
    } else {
      return utm.toUpperCase();
    }
  };


  // Screen reload functionality when component mounts (only once)

  useEffect(() => {
    // Check if this is the first visit to prevent infinite reload loop
    const hasReloaded = sessionStorage.getItem('cibil-score-reloaded');
    if (!hasReloaded) {
      sessionStorage.setItem('cibil-score-reloaded', 'true');
      window.location.reload();
    }



    const params = new URLSearchParams(window.location.search);
    console.log(params.toString(), "params");

    const utmContent = params.get("utm_content") || "";
    const utmSource = getCorrectUtm(utmContent);


    console.log(utmSource, "utmSource");
    const utmMedium = params.get("utm_medium") || "";
    console.log(utmMedium, "utmMedium");
    const utmCampaign = params.get("utm_campaign") || "";
    console.log(utmCampaign, "utmCampaign");
    setUtmData({
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
    });
    console.log(utmData, "utmData");

  }, []);


  useEffect(() => {
    // Check if this is the first visit to prevent infinite reload loop
    const hasReloaded = sessionStorage.getItem('cibil-score-reloaded');
    if (!hasReloaded) {
      sessionStorage.setItem('cibil-score-reloaded', 'true');
      window.location.reload();
    }
  }, []);

  // ClientKey and PartnerCustomerId will be generated dynamically based on user existence
  // useEffect(() => {
  //   setClientKey(`MAN-${Math.floor(100000000 + Math.random() * 900000000)}`);
  //   setPartnerCustomerId(`CIB-${Math.floor(100000000 + Math.random() * 900000000)}`);
  // }, []);

  // Timer for resend OTP functionality
  useEffect(() => {
    let interval;
    if (resendOtpTimer > 0) {
      interval = setInterval(() => {
        setResendOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [resendOtpTimer]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleDateChange = (event) => {
    setFormData({ ...formData, dateOfBirth: event.target.value });
    setSelectedDate(event.target.value);
  };

  // Function to create loan application entry
  const createLoanApplication = async (cibilData, calculatedData) => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get("utm_source") || "";
      const utmMedium = params.get("utm_medium") || "";
      const utmCampaign = params.get("utm_campaign") || "";

      // Extract CIBIL score from response
      const cibilScore = cibilData?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset
        ?.TrueLinkCreditReport?.Borrower?.CreditScore?.riskScore || 0;

      const loanApplicationData = {
        first_name: formData.firstName || "",
        last_name: formData.lastName || "",
        email: formData.email || "",
        mobile_number: formData.mobileNumber || "",
        dob: formData.dateOfBirth || "",
        pan_number: selectedIdType === "TaxId" ? formData.idNumber : "",
        aadhar_number: selectedIdType === "AadharId" ? formData.idNumber : "",
        loan_type: "Udyam Loan", // Default loan type for CIBIL score pages
        loan_amount: "",
        loan_duration: "",
        city_name: "",
        state_name: "",
        pin_code: "",
        business_name: "",
        income: "",
        cibil_score: cibilScore || calculatedData?.cibil_score || 0,
        PartnerCustomerId: partnerCustomerId || "",
        IdentifierId: formData.idNumber || "",
        IdentifierName: selectedIdType || "",
        gender: formData.gender || "",
        population_rank: calculatedData?.population_rank || 0,
        score_model: calculatedData?.score_model || "",
        IVStatus: "Active",
        clientKey: clientKey || "",
        bounces_last_3_months: calculatedData?.bounces_last_3_months || 0,
        bounces_last_6_months: calculatedData?.bounces_last_6_months || 0,
        bounces_last_12_months: calculatedData?.bounces_last_12_months || 0,
        inquiries_last_1_month: calculatedData?.inquiries_last_1_month || 0,
        inquiries_last_3_months: calculatedData?.inquiries_last_3_months || 0,
        inquiries_last_6_months: calculatedData?.inquiries_last_6_months || 0,
        maximum_delay_emi_payment: calculatedData?.maximum_delay_emi_payment || 0,
        timely_emi_payment_percentage: calculatedData?.timely_emi_payment_percentage || 100,
        npa_tagging: calculatedData?.npa_tagging || "NO",
        sma_tagging: calculatedData?.sma_tagging || "NO",
        write_off_tagging_last_12_months: calculatedData?.write_off_tagging_last_12_months || "NO",
        high_credit_all_loans: calculatedData?.high_credit_all_loans || 0,
        total_liabilities: calculatedData?.total_liabilities || 0,
        total_secured_loans: calculatedData?.total_secured_loans || 0,
        total_unsecured_loans: calculatedData?.total_unsecured_loans || 0,
        credit_accounts_count: calculatedData?.credit_accounts_count || 0,
        inquiries_count: calculatedData?.inquiries_count || 0,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
      };

      console.log("Creating loan application with data:", loanApplicationData);

      const response = await apiClient.post(
        apiUrls?.loanApplicationsV2?.createLoanApplication,
        loanApplicationData
      );

      if (response?.data?.success) {
        console.log("Loan application created successfully:", response.data);
      } else {
        console.error("Failed to create loan application:", response?.data);
      }
    } catch (error) {
      console.error("Error creating loan application:", error);
      // Don't show error to user as this is a background operation
    }
  };

  // Common function to handle successful authentication and get CIBIL data
  const handleSuccessfulAuthentication = async () => {

    try {
      console.log(clientKey, partnerCustomerId, "clientKey, partnerCustomerId");
      const verifyResponse = await axios.post(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getCustomerAssets",
        {
          clientKey,
          PartnerCustomerId: partnerCustomerId,
        }
      );

      console.log(verifyResponse);

      // Calculate CIBIL analysis if data is available
      let calculatedData = null;
      if (verifyResponse?.data?.data) {
        try {
          calculatedData = calculateCibilAnalysis(verifyResponse.data.data);
        } catch (error) {
          console.error("Error calculating CIBIL analysis:", error);
        }
      }

      // Create loan application entry (only once)
      if (!loanApplicationCreatedRef.current) {
        try {
          loanApplicationCreatedRef.current = true; // Mark as created to prevent duplicate calls
          await createLoanApplication(verifyResponse, calculatedData);
        } catch (error) {
          console.error("Error creating loan application:", error);
          loanApplicationCreatedRef.current = false; // Reset on error to allow retry
        }
      }

      // CIBIL data retrieved successfully, redirect to results page
      message.success("CIBIL data retrieved successfully! Redirecting to your score...");
      router.push(
        `/check-your-score?clientKey=${clientKey}&first_name=${formData.firstName}&last_name=${formData.lastName}&PartnerCustomerId=${partnerCustomerId}&mobile_number=${formData.mobileNumber}&identifier_id=${formData.idNumber}`
      );
    } catch (error) {
      message.error("Failed to load CIBIL data");
    }
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // First, check if user already exists
    try {
      const checkUserResponse = await apiClient.post(
        `${apiUrls.CibilScore.checkExistingUser}`,
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          mobile_number: formData.mobileNumber,
          IdentifierId: formData.idNumber,
        }
      );

      if (checkUserResponse.data.success) {
        if (checkUserResponse.data.userExists) {
          // User exists, use existing clientKey and PartnerCustomerId
          const existingUser = checkUserResponse.data.data;
          setCurrentClientKey(existingUser.clientKey);
          setCurrentPartnerCustomerId(existingUser.PartnerCustomerId);

          // Update state for UI
          setClientKey(existingUser.clientKey);
          setPartnerCustomerId(existingUser.PartnerCustomerId);

          // Show success message and redirect to check score page
          message.success("Welcome back! Redirecting to your CIBIL score...");

          // Redirect to check score page with existing user data
          router.push(
            `/check-your-score?clientKey=${existingUser.clientKey}&first_name=${existingUser.first_name}&last_name=${existingUser.last_name}&PartnerCustomerId=${existingUser.PartnerCustomerId}&mobile_number=${formData.mobileNumber}&identifier_id=${formData.idNumber}`
          );
          return;
        } else {
          // User doesn't exist, proceed with new user flow
          // Generate new clientKey and PartnerCustomerId for new user
          const newClientKey = `MAN-${Math.floor(100000000 + Math.random() * 900000000)}`;
          const newPartnerCustomerId = `CIB-${Math.floor(100000000 + Math.random() * 900000000)}`;

          // Update state for UI and current keys
          setCurrentClientKey(newClientKey);
          setCurrentPartnerCustomerId(newPartnerCustomerId);
          setClientKey(newClientKey);
          setPartnerCustomerId(newPartnerCustomerId);

          // Add new user to database first
          const addUserResponse = await apiClient.post(
            `${apiUrls.CibilScore.addCibilScore}/add`,
            {
              first_name: formData.firstName,
              last_name: formData.lastName,
              IdentifierName: selectedIdType,
              IdentifierId: formData.idNumber,
              dob: formData.dateOfBirth,
              mobile_number: formData.mobileNumber,
              email: formData.email,
              gender: formData.gender,
              clientKey: newClientKey,
              PartnerCustomerId: newPartnerCustomerId,
              utm_source: utmData.utm_source,
              utm_medium: utmData.utm_medium,
              utm_campaign: utmData.utm_campaign,
            }
          );

          if (!addUserResponse.data.success) {
            message.error("Failed to create user profile. Please try again.");
            setLoading(false);
            return;
          }

          // Proceed with CIBIL API call using the new keys immediately
          const requestData = {
            clientKey: newClientKey,
            first_name: formData.firstName,
            last_name: formData.lastName,
            IdentifierName: selectedIdType,
            IdentifierId: formData.idNumber,
            dob: formData.dateOfBirth,
            mobile_number: formData.mobileNumber,
            email: formData.email,
            gender: formData.gender,
            PartnerCustomerId: newPartnerCustomerId,
          };

          try {
            const response = await fetch(
              "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/fulFillOffer",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData),
              }
            );

            const data = await response.json();

            if (
              data?.data?.FulfillOfferResponse?.FulfillOfferError?.Failure
                ?.FailureEnum === "NO_HIT"
            ) {
              setIsErrorOpen(true);
              setIsError({
                heading: "",
                ErrorName:
                  "We are unable to locate your information in CIBIL records. Based on the information you have provided during enrollment, we could not locate your credit data in CIBIL records",
              });
              setFormData({
                gender: "Male",
                firstName: "",
                lastName: "",
                mobileNumber: "",
                email: "",
                idNumber: "",
                dateOfBirth: "",
                termsAccepted: true,
                conditionsAccepted: true,
              });
            } else if (
              data?.data?.FulfillOfferResponse?.ResponseStatus === "Failure"
            ) {
              return message.error("No Record Found");
            } else if (
              data?.data?.FulfillOfferResponse?.FulfillOfferSuccess?.Status ===
              "Failure"
            ) {
              message.error("No Record Found");
              setFormData({
                gender: "Male",
                firstName: "",
                lastName: "",
                mobileNumber: "",
                email: "",
                idNumber: "",
                dateOfBirth: "",
                termsAccepted: true,
                conditionsAccepted: true,
              });
            } else if (
              data?.data?.FulfillOfferResponse?.ResponseStatus === "Success"
            ) {
              const status =
                data?.data?.FulfillOfferResponse?.FulfillOfferSuccess?.Status;

              const failureStatus = data?.data?.FulfillOfferResponse?.ResponseStatus;

              if (status === "InProgress" || status === "Pending") {
                const authResponse = await fetch(
                  "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getAuthenticationQuestions",
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ clientKey: newClientKey, PartnerCustomerId: newPartnerCustomerId }),
                  }
                );

                const authDataResponse = await authResponse.json();

                if (authResponse.ok) {
                  const responseStatus =
                    authDataResponse?.data?.GetAuthenticationQuestionsResponse
                      ?.ResponseStatus;

                  if (responseStatus === "Success") {
                    const authDetails =
                      authDataResponse?.data?.GetAuthenticationQuestionsResponse
                        ?.GetAuthenticationQuestionsSuccess;

                    // Save required values in state
                    setAuthData({
                      challengeConfigGUID: authDetails?.ChallengeConfigGUID,
                      questionKey: authDetails?.question?.Key,
                      answerKey: authDetails?.question?.AnswerChoice?.AnswerChoiceId,
                    });

                    if (
                      authDetails?.question?.FullQuestionText ===
                      "Enter the alternative mobile number"
                    ) {
                      setIsAlternateModalOpen(true);
                      setHeading(authDetails?.question?.FullQuestionText);
                    } else if (Array.isArray(authDetails?.question)) {
                      setIsAlternateModalOpen(false);
                      setIsAlternateQuesOpen(true);
                      setAlternateQues(getverifyData);
                      setQuestion(authDetails?.question);
                    } else {
                      setIsModalOpen(true);
                      setHeading(authDetails?.question?.FullQuestionText);
                      setResendOtpTimer(30);
                    }
                  } else {
                    message.error(
                      authDataResponse.message ||
                      "Failed to get authentication questions"
                    );
                  }
                } else {
                  message.error("Failed to get authentication questions");
                }
              } else if (failureStatus === "Failure") {
                message.error("Failed to get authentication questions");
              }
            } else {
              message.error("Something went wrong");
            }
          } catch (error) {
            message.error("Failed to connect to server");
          } finally {
            setLoading(false);
          }
          return;
        }
      } else {
        message.error("Failed to check user existence. Please try again.");
        setLoading(false);
        return;
      }
    } catch (error) {
      console.error("Error checking user existence:", error);
      message.error("Failed to check user existence. Please try again.");
      setLoading(false);
      return;
    }
  };

  // const handlerSubmit = async (e) => {
  //   e.preventDefault();
  //   if (
  //     !formData.firstName ||
  //     !formData.lastName ||
  //     !formData.idNumber ||
  //     !formData.dateOfBirth ||
  //     !formData.mobileNumber ||
  //     !formData.email
  //   ) {
  //     message.error("Please fill in all required fields");
  //     return;
  //   }
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   if (!emailRegex.test(formData.email)) {
  //     message.error("Please enter a valid email address");
  //     return;
  //   }
  //   if (
  //     formData.mobileNumber.length !== 10 ||
  //     !/^\d+$/.test(formData.mobileNumber)
  //   ) {
  //     message.error("Please enter a valid 10-digit mobile number");
  //     return;
  //   }
  //   setLoading(true);

  //   try {
  //     // First call getCustomerAssets API to get CIBIL data
  //     const customerAssetsResponse = await fetch(
  //       "https://3.7.244.206.nip.io/api/v1/cibil-wrapper/getCustomerAssets",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({ clientKey }),
  //       }
  //     );

  //     const customerAssetsData = await customerAssetsResponse.json();

  //     if (customerAssetsResponse.ok) {
  //       const riskScore = customerAssetsData?.data?.GetCustomerAssetsResponse
  //         ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
  //         ?.Borrower?.CreditScore?.riskScore;

  //       if (riskScore === "1") {
  //         // setIsErrorOpen(true);
  //         // setIsError({
  //         //   ErrorName: "You don't have any credit history as of now",
  //         // });


  //                   // Calculate credit analysis from CIBIL data
  //                   const calculatedData = calculateCibilAnalysis(customerAssetsData?.data);

  //                   // Prepare data for our backend API
  //                   const requestData = {
  //                     // Basic user information
  //                     first_name: formData.firstName,
  //                     last_name: formData.lastName,
  //                     IdentifierName: selectedIdType,
  //                     IdentifierId: formData.idNumber,
  //                     dob: formData.dateOfBirth,
  //                     mobile_number: formData.mobileNumber,
  //                     email: formData.email,
  //                     gender: formData.gender,

  //                     // Send raw CIBIL data for parsing
  //                     cibilData: customerAssetsData?.data,

  //                     // Frontend calculated fields
  //                     ...calculatedData
  //                   };

  //                   // Call our backend API
  //                   const response = await apiClient.post(
  //                     `${apiUrls.CibilScore.addCibilScore}/add`,
  //                     requestData
  //                   );

  //                   if (response.data.success) {
  //                     message.success("CIBIL score request submitted successfully!");
  //                     setFormData({
  //                       gender: "Male",
  //                       firstName: "",
  //                       lastName: "",
  //                       mobileNumber: "",
  //                       email: "",
  //                       idNumber: "",
  //                       dateOfBirth: "",
  //                       termsAccepted: false,
  //                       conditionsAccepted: false,
  //                     });

  //                     // Redirect to check score page
  //                     router.push(
  //                       `/check-your-score?clientKey=${clientKey}&first_name=${formData.firstName}&last_name=${formData.lastName}`
  //                     );
  //                   } else {
  //                     message.error(response.data.message || "Failed to submit CIBIL score request");
  //                   }

  //       } else {
  //         // Calculate credit analysis from CIBIL data
  //         const calculatedData = calculateCibilAnalysis(customerAssetsData?.data);

  //         // Prepare data for our backend API
  //         const requestData = {
  //           // Basic user information
  //           first_name: formData.firstName,
  //           last_name: formData.lastName,
  //           IdentifierName: selectedIdType,
  //           IdentifierId: formData.idNumber,
  //           dob: formData.dateOfBirth,
  //           mobile_number: formData.mobileNumber,
  //           email: formData.email,
  //           gender: formData.gender,

  //           // Send raw CIBIL data for parsing
  //           cibilData: customerAssetsData?.data,

  //           // Frontend calculated fields
  //           ...calculatedData
  //         };

  //         // Call our backend API
  //         const response = await apiClient.post(
  //           `${apiUrls.CibilScore.addCibilScore}/add`,
  //           requestData
  //         );

  //         if (response.data.success) {
  //           message.success("CIBIL score request submitted successfully!");
  //           setFormData({
  //             gender: "Male",
  //             firstName: "",
  //             lastName: "",
  //             mobileNumber: "",
  //             email: "",
  //             idNumber: "",
  //             dateOfBirth: "",
  //             termsAccepted: false,
  //             conditionsAccepted: false,
  //           });

  //           // Redirect to check score page
  //           router.push(
  //             `/check-your-score?clientKey=${clientKey}&first_name=${formData.firstName}&last_name=${formData.lastName}`
  //           );
  //         } else {
  //           message.error(response.data.message || "Failed to submit CIBIL score request");
  //         }
  //       }
  //     } else {
  //       message.error("Failed to fetch customer assets");
  //     }
  //   } catch (error) {
  //     if (error.response) {
  //       const errorMessage =
  //         error.response.data?.message ||
  //         error.response.data?.error ||
  //         "Server error occurred";
  //       message.error(`Error: ${errorMessage}`);
  //     } else if (error.request) {
  //       message.error(
  //         "Network error. Please check your connection and try again."
  //       );
  //     } else {
  //       message.error("An unexpected error occurred. Please try again.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleOtpChange = (value, index) => {
    if (!/^\d*$/.test(value)) return; // Allow only numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input automatically
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // Handle OTP submission
  const handleResendOtp = async () => {
    if (resendOtpTimer > 0) return;

    setResendOtpLoading(true);
    try {
      const authResponse = await fetch(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getAuthenticationQuestions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clientKey: currentClientKey, PartnerCustomerId: currentPartnerCustomerId }),
        }
      );

      const authDataResponse = await authResponse.json();

      if (authResponse.ok) {
        const responseStatus =
          authDataResponse?.data?.GetAuthenticationQuestionsResponse
            ?.ResponseStatus;

        if (responseStatus === "Success") {
          const authDetails =
            authDataResponse?.data?.GetAuthenticationQuestionsResponse
              ?.GetAuthenticationQuestionsSuccess;

          // Update auth data
          setAuthData({
            challengeConfigGUID: authDetails?.ChallengeConfigGUID,
            questionKey: authDetails?.question?.Key,
            answerKey: authDetails?.question?.AnswerChoice?.AnswerChoiceId,
          });

          message.success("OTP resent successfully!");
          setResendOtpTimer(30); // 30 seconds cooldown
        } else {
          message.error(
            authDataResponse.message ||
            "Failed to resend OTP"
          );
        }
      } else {
        message.error("Failed to resend OTP");
      }
    } catch (error) {
      message.error("Failed to resend OTP");
    } finally {
      setResendOtpLoading(false);
    }
  };

  const handleOtpSubmit = async () => {
    const userInputAnswer = otp.join(""); // Combine all inputs

    if (userInputAnswer.length !== 6) {
      message.error("Please enter a valid 6-digit OTP");
      return;
    }

    const verifyRequest = {
      clientKey,
      questionKey: authData?.questionKey,
      answerKey: authData?.answerKey,
      userInputAnswer,
      challengeConfigGUID: authData?.challengeConfigGUID,
      PartnerCustomerId: partnerCustomerId,
    };

    try {
      setLoading(true);
      setIsModalOpen(false);
      const verifyResponse = await fetch(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/verifyAuthenticationAnswers",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(verifyRequest),
        }
      );

      const verifyData = await verifyResponse.json();

      if (verifyResponse.ok) {
        const ivStatus =
          verifyData?.data?.VerifyAuthenticationAnswersResponse
            ?.VerifyAuthenticationAnswersSuccess?.IVStatus;

        if (ivStatus === "Success") {
          message.success("OTP Verified Successfully!");
          setLoading(false);
          await handleSuccessfulAuthentication();
        } else {
          message.error("OTP Verification Failed");
        }
      } else {
        message.error(verifyData.message || "OTP Verification Failed");
      }
    } catch (error) {
      message.error("Failed to verify OTP");
    }
  };

  const handleAlternateNumberChange = (value) => {
    if (!/^\d*$/.test(value)) return; // Allow only numbers

    const newAlternateNumber = value;
    setAlternateNumber(newAlternateNumber);
  };

  const handleAlternateNumberSubmit = async () => {
    const userInputAnswer = alternateNumber;
    if (userInputAnswer.length !== 10) {
      message.error("Please enter a valid 10 digit Alternative Mobile Number");
      return;
    }

    const verifyRequest = {
      clientKey,
      questionKey: authData?.questionKey,
      answerKey: authData?.answerKey,
      userInputAnswer,
      challengeConfigGUID: authData?.challengeConfigGUID,
      PartnerCustomerId: partnerCustomerId,
    };

    try {
      setLoading(true);
      setIsModalOpen(false);
      setIsAlternateModalOpen(false);

      const verifyResponse = await fetch(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/verifyAuthenticationAnswers",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(verifyRequest),
        }
      );

      const verifyData = await verifyResponse.json();
      if (verifyResponse.ok) {
        const ivStatus =
          verifyData?.data?.VerifyAuthenticationAnswersResponse
            ?.VerifyAuthenticationAnswersSuccess?.IVStatus;

        if (ivStatus === "InProgress") {
          try {
            const getverify = await fetch(
              "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getAuthenticationQuestions",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ clientKey: currentClientKey, partnerCustomerId: currentPartnerCustomerId }),
              }
            );

            const getverifyData = await getverify.json();
            const questionText =
              getverifyData?.data?.GetAuthenticationQuestionsResponse
                ?.GetAuthenticationQuestionsSuccess?.question;
            setLoading(false);
            if (!Array.isArray(questionText)) {
              setIsAlternateModalOpen(false);
              setHeading(
                getverifyData?.data?.GetAuthenticationQuestionsResponse
                  ?.GetAuthenticationQuestionsSuccess?.question
                  ?.FullQuestionText
              );
              setIsModalOpen(true);
              setResendOtpTimer(30); // Initialize 30 seconds timer for resend OTP
            } else {
              setIsAlternateModalOpen(false);
              setIsAlternateQuesOpen(true);
              setAlternateQues(getverifyData);
              setQuestion(
                getverifyData?.data?.GetAuthenticationQuestionsResponse
                  ?.GetAuthenticationQuestionsSuccess.question
              );
            }
          } catch (error) {
            message.error("failed to load Alternate Question");
          }
          // message.success("OTP Verified Successfully!");
          // setLoading(false);
          // router.push(
          //   `/check-your-score?clientKey=${clientKey}&first_name=${formData.firstName}&last_name=${formData.lastName}`
          // );
        } else {
          message.error("OTP Verification Failed");
        }
      } else {
        message.error(verifyData.message || "OTP Verification Failed");
      }
    } catch (error) {
      message.error("Failed to verify OTP");
    }
  };

  const AlternateQuestionSubmit = async () => {
    const verifyRequest = {
      clientKey,
      PartnerCustomerId: partnerCustomerId,
      IVAnswer: selectedQuesAns,
      challengeConfigGUID:
        AlternateQues?.data?.GetAuthenticationQuestionsResponse
          ?.GetAuthenticationQuestionsSuccess.ChallengeConfigGUID,
    };
    try {
      setLoading(true);
      setIsAlternateQuesOpen(false);
      const verifyResponse = await fetch(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/verifyAuthenticationAnswers",
        // "http://localhost:8000/api/v1/cibil-wrapper/verifyAuthenticationAnswers",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(verifyRequest),
        }
      );

      const verifyData = await verifyResponse.json();

      if (verifyResponse.ok) {
        const ivStatus =
          verifyData?.data?.VerifyAuthenticationAnswersResponse
            ?.VerifyAuthenticationAnswersSuccess?.IVStatus;

        if (ivStatus === "Success") {
          setIsAlternateModalOpen(false);
          setIsAlternateQuesOpen(false);
          setLoading(false);
          await handleSuccessfulAuthentication();
        } else {
          // message.error("OTP Verification Failed");
          setLoading(false);
          setIsErrorOpen(true);
          setIsError({
            heading: "",
            ErrorName:
              "We are unable to proceed you further as you have failed the Authentication process",
          });
          setFormData({
            gender: "Male",
            firstName: "",
            lastName: "",
            mobileNumber: "",
            email: "",
            idNumber: "",
            dateOfBirth: "",
            termsAccepted: false,
            conditionsAccepted: false,
          });
        }
      } else {
        message.error(verifyData.message || "OTP Verification Failed");
      }
    } catch (error) {
      message.error("Failed to verify OTP");
    }
  };

  return (
    <div className="h-auto w-full flex justify-center items-center flex-col pb-8 ">
      <FullScreenLoader
        loading={loading}
        isCibil
        text="Please wait while we are trying to authenticate you..."
      />
      <div className="w-full mt-40 lg:mt-32 xl:mt-28">
        <Image
          src={CibilBanner}
          width={1600}
          height={400}
          className="w-full h-auto hidden md:block"
        />
        <Image
          src={CibilMobileView}
          width={1600}
          height={400}
          className="w-full h-auto md:hidden"
        />
      </div>
      <div className="w-full sm:w-[95%] lg:w-[85%] xl:w-[75%] bg-white p-6">
        <h1 className="text-[30px] max-sm:leading-[3.4rem] font-[600] text-[#000000] text-center mt-6">
          Check your CIBIL Score For Free
        </h1>
        <div className="flex justify-center items-center">
          <form onSubmit={handleSubmit} className="bg-white w-full ">
            <div className="flex sm:flex-row flex-col py-7 sm:gap-10">
              <div className="flex gap-4 mb-4 items-center">
                <p className="text-black text-[16px]">Gender</p>
                <label className="flex items-center gap-2 text-gray-700 peer-checked:text-red-500">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                    className="peer hidden"
                  />
                  <span
                    className={`w-4 h-4 border-2 border-gray-500 rounded-full flex items-center justify-center ${formData.gender === "Male" ? "border-red-500" : ""
                      }`}
                  >
                    {formData.gender === "Male" && (
                      <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                    )}
                  </span>
                  <span
                    className={`text-[16px] ${formData.gender === "Male"
                        ? "text-red-500"
                        : "text-gray-700"
                      }`}
                  >
                    Male
                  </span>
                </label>

                <label className="flex items-center gap-2 text-gray-700 peer-checked:text-red-500">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                    className="peer hidden"
                  />
                  <span
                    className={`w-4 h-4 border-2 border-gray-500 rounded-full flex items-center justify-center ${formData.gender === "Female" ? "border-red-500" : ""
                      }`}
                  >
                    {formData.gender === "Female" && (
                      <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                    )}
                  </span>
                  <span
                    className={`text-[16px] ${formData.gender === "Female"
                        ? "text-red-500"
                        : "text-gray-700"
                      }`}
                  >
                    Female
                  </span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">
                  First Name (as per PAN)
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  placeholder="First Name..."
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  onChange={handleChange}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">
                  Last Name (as per PAN)
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  placeholder="Last Name..."
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  onChange={handleChange}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">Select ID Type</label>
                <select
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  value={selectedIdType}
                  onChange={(e) => setSelectedIdType(e.target.value)}
                >
                  {idTypes.map((id) => (
                    <option key={id.value} value={id.value}>
                      {id.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Conditional ID Input Field */}
              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">
                  {idTypes.find((id) => id.value === selectedIdType)?.label}
                </label>
                <input
                  type="text"
                  name="idNumber"
                  value={formData.idNumber}
                  placeholder={`Enter ${idTypes.find((id) => id.value === selectedIdType)?.label
                    }`}
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  onChange={handleChange}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="Email..."
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-black text-[16px]">Mobile Number</label>
                <input
                  type="number"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  placeholder="Mobile Number..."
                  className="w-full border border-[#00000080] p-4 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^[6-9]\d{0,9}$/.test(value)) {
                      handleChange(e);
                    }
                  }}
                  maxLength={10}
                />
              </div>

              <div className="flex flex-col gap-2">
                <EnhancedDatePicker
                  value={selectedDate}
                  onChange={handleDateChange}
                  placeholder="Date of Birth"
                  error=""
                  minAge={21}
                  maxAge={60}
                  label="Date of Birth"
                  forceMobile={true}
                />
              </div>
            </div>

            <label className="flex items-center gap-2 mt-3 mb-1 cursor-pointer">
              {/* Add shrink-0 so the checkbox doesn't get squashed if text is long */}
              <input
                type="checkbox"
                name="termsAccepted"
                className="shrink-0"
                checked={formData.termsAccepted}
                onChange={handleChange}
              />

              {/* Group text in a div/p tag so it flows as one sentence */}
              <div className="text-sm">
                I agree to the{' '}
                <span
                  onClick={(e) => {
                    e.preventDefault(); // Prevents clicking the link from toggling the checkbox
                    setIsCibilTermsModalOpen(true);
                  }}
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Terms & Conditions
                </span>{' '}
                of TU CIBIL and hereby provide explicit consent to share my Credit Information with Ambit Finvest.
              </div>
            </label>

            <label className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                name="conditionsAccepted"
                checked={formData.conditionsAccepted}
                onChange={handleChange}
              />{" "}
              I have read, understood, and agree to the Terms & Conditions
            </label>

            {/* Consent Withdrawal Button */}

            <div className="flex justify-center mt-5 items-center">
              <button
                type="submit"
                disabled={loading}
                className={`py-2 px-8 rounded text-white font-medium transition-all duration-200 ${loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600"
                  }`}
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg
                      className="animate-spin h-4 w-4 mr-2"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    Submitting...
                  </div>
                ) : (
                  "Submit"
                )}
              </button>
            </div>

            <div>
              <Image src={CibilLogo} width={100} height={100} />
            </div>



          </form>
        </div>
      </div>
      <Modal
        title={
          <div style={{ textAlign: "left", marginTop: "10px" }}>{heading}</div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        {/* TransUnion CIBIL Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <Image
            src={CibilLogo}
            width={120}
            height={60}
            alt="TransUnion CIBIL"
            style={{ objectFit: "contain" }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          {otp.map((digit, index) => (
            <Input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              style={{ width: "40px", textAlign: "center" }}
            />
          ))}
        </div>

        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button
            onClick={handleOtpSubmit}
            style={{
              padding: "10px 24px",
              backgroundColor: "#4CAF50",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
              marginBottom: "15px",
            }}
          >
            Submit
          </button>
        </div>

        {/* Resend OTP Button */}
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <button
            onClick={handleResendOtp}
            disabled={resendOtpTimer > 0 || resendOtpLoading}
            style={{
              padding: "8px 16px",
              backgroundColor: resendOtpTimer > 0 ? "#ccc" : "#007bff",
              color: "white",
              fontSize: "14px",
              fontWeight: "500",
              border: "none",
              borderRadius: "6px",
              cursor: resendOtpTimer > 0 ? "not-allowed" : "pointer",
              transition: "background-color 0.3s ease",
            }}
          >
            {resendOtpLoading ? (
              <span>Resending...</span>
            ) : resendOtpTimer > 0 ? (
              <span>Resend OTP in {resendOtpTimer}s</span>
            ) : (
              <span>Resend OTP</span>
            )}
          </button>
        </div>
      </Modal>
      <Modal
        title={heading}
        open={isAlternateModalOpen}
        onCancel={() => setIsAlternateModalOpen(false)}
        footer={null}
      >
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <Input
            type="number"
            maxLength={10}
            onChange={(e) => handleAlternateNumberChange(e.target.value)}
            style={{ marginTop: "10px" }}
          />
        </div>
        <div style={{ marginTop: "20px", textAlign: "center", display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={handleAlternateNumberSubmit}
            style={{
              padding: "10px 24px",
              backgroundColor: "#4CAF50",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
          >
            Submit
          </button>
          <button
            onClick={() => setIsAlternateModalOpen(false)}
            style={{
              padding: "10px 24px",
              backgroundColor: "#6c757d",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
          >
            Skip
          </button>
        </div>
      </Modal>
      <Modal
        title={
          <div style={{ textAlign: "left", fontSize: "20px" }}>
            Security Questions
          </div>
        }
        open={isAlternateQuesOpen}
        onCancel={() => setIsAlternateQuesOpen(false)}
        footer={null}
        width="60%"
      >
        <div className="w-full">
          <div className="w-full text-left mb-5">
            <p className="text-red-500">
              NOTE: 4 out of 5 answer should be correct in order to continue
            </p>
          </div>
          {Array.isArray(question) &&
            question.map((data, index) => (
              <div key={index} style={{ marginBottom: "20px", width: "100%" }}>
                <p>
                  Q{index + 1}. {data.FullQuestionText}
                </p>
                <div className="flex gap-4 flex-wrap w-full py-3">
                  <Radio.Group
                    onChange={(e) =>
                      setSelectedQuesAns((prev) => {
                        const updatedAnswers = prev ? [...prev] : [];
                        const existingIndex = updatedAnswers.findIndex(
                          (item) => item.questionKey === data.Key
                        );

                        if (existingIndex !== -1) {
                          // Update the existing answer
                          updatedAnswers[existingIndex].answerKey =
                            e.target.value;
                        } else {
                          // Add a new question-answer pair
                          updatedAnswers.push({
                            questionKey: data.Key,
                            answerKey: e.target.value,
                          });
                        }

                        return updatedAnswers;
                      })
                    }
                  >
                    {data?.AnswerChoice.map((choice, idx) => (
                      <Radio
                        key={idx}
                        value={choice?.AnswerChoiceId}
                        className="py-1"
                      >
                        {choice.AnswerChoiceText}
                      </Radio>
                    ))}
                  </Radio.Group>
                </div>
              </div>
            ))}
        </div>
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button
            onClick={AlternateQuestionSubmit}
            style={{
              padding: "10px 24px",
              backgroundColor: "#4CAF50",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
          >
            Submit
          </button>
        </div>
      </Modal>

      <Modal
        title={
          <div style={{ textAlign: "center", color: "red" }}>
            {isError?.heading}
          </div>
        }
        open={isErrorOpen}
        onCancel={() => setIsErrorOpen(false)}
        footer={null}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            textAlign: "center",
            color: "red",
            fontWeight: "600",
            flexDirection: "column",
          }}
        >
          {isError.ErrorName}
          <button className="bg-red-500 text-white px-4 py-2 rounded-md align-center justify-center self-center" onClick={() => setIsErrorOpen(false)}>Proceed</button>

        </div>
      </Modal>

      {/* CIBIL Terms and Conditions Modal */}
      <Modal
        title={
          <div style={{ textAlign: "center", fontSize: "20px", fontWeight: "bold" }}>
            CIBIL Terms and Conditions
          </div>
        }
        open={isCibilTermsModalOpen}
        onCancel={() => setIsCibilTermsModalOpen(false)}
        footer={null}
        width="80%"
        style={{ top: 20 }}
      >
        <div style={{ maxHeight: "70vh", overflowY: "auto", padding: "20px" }}>
          <div className="text-sm space-y-4 leading-relaxed">
            <p>
              In connection with submission of the application for receiving my credit information offered by TransUnion CIBIL Limited (TU CIBIL) (&ldquo;Product&rdquo;) through submission of request form (&ldquo;Product Request&rdquo;) through Ambit Finvest and delivery of the Product to the Agent, I hereby acknowledge and agree to the following:
            </p>

            <p>
              The Agent is my lawfully appointed agent and he / it has agreed to be my agent for the purposes, including, without limitation, to receive the Product from TU CIBIL on my behalf and use it in the manner consistent with the end-use policy of my Agent (&ldquo;Agent&apos;s End Use Policy&rdquo;) or the understanding between me and my Agent (&ldquo;Terms of Understanding&rdquo;), as the case may be, and the Agent has granted its consent for being appointed for the aforesaid purpose.
            </p>

            <p>
              I grant my unconditional consent to the Agent to receive the Product from TU CIBIL on my behalf and use it in the manner consistent with the Agent&apos;s End Use Policy or the Terms of Understanding, as the case may be, and the Agent has granted its consent for being appointed for the aforesaid purpose. I hereby represent and acknowledge that: (a) I have carefully read the terms and conditions of the Agent&apos;s End Use Policy and understood the same; or (b) the Terms of Understanding in relation to the use of the Product has been agreed between me and my Agent.
            </p>

            <p>
              I hereby expressly grant unconditional consent to, and direct, TU CIBIL to deliver the Product to the Agent on my behalf.
            </p>

            <p>
              I shall not hold TU CIBIL responsible or liable for any loss, claim, liability, or damage of any kind resulting from, arising out of, or in any way related to: (a) delivery of the Product to the Agent; (b) any use, modification or disclosure by the Agent of the contents, in whole or in part, of the Product, whether authorized or not; (c) any breach of confidentiality or privacy in relation to delivery of the Product to the Agent; (d) for any use made by the Agent which is contrary to the Agent&apos;s End Use Policy or Terms of Understanding or otherwise.
            </p>

            <p>
              I acknowledge and accept that: (a) TU CIBIL has not made any promises or representations to me in order to induce me to provide the Product Request or seek any consent or authorization in this regard; and (b) the implementation of the Agent&apos;s End Use Policy or Terms of Understanding is solely the responsibility of the Agent.
            </p>

            <p>
              I agree that I may be required to record my consent / provide instructions electronically and in all such cases I understand that by clicking on the &ldquo;I Accept&rdquo; button below, I am providing &ldquo;written instructions&rdquo; to [Agent] authorizing [Agent] to obtain my Consumer Credit Information from my personal credit profile from TransUnion CIBIL LIMITED, [formerly known as Credit Information Bureau (India) Limited]]. I further authorize [Agent] to obtain such information solely to confirm my identity and deliver Product to me. Further in all such cases &ldquo;By checking this box and clicking on the &lsquo;Authorize&rsquo; button, I agree to the terms and conditions, acknowledge receipt of TU CIBIL privacy policy and agree to its terms, and confirm my authorization for [COMPANY] to obtain my Consumer Credit Information.
            </p>

            <p>
              I understand that in order to deliver the Product to me, I hereby authorize [Agent], to obtain my Consumer Credit Information from TU CIBIL.
            </p>

            <p>
              By submitting this registration form, I understand that I am providing express written instructions for [Agent] to request and receive information about me from third parties, including but not limited to a copy of my consumer credit report and score from consumer reporting agencies, at any time for so long as I have an active [Agent] account. I further authorize [Agent] to retain a copy of my information for use in accordance with [Agent&apos;s] Terms of Use and Privacy Policy.
            </p>

            <p>
              I UNDERSTAND THAT THE PRODUCT IS PROVIDED ON AN &ldquo;AS-IS&rdquo;, &ldquo;AS AVAILABLE&rdquo; BASIS AND TU CIBIL EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>

            <p>
              I shall not sue or otherwise make or present any demand or claim, and I irrevocably, unconditionally and entirely release, waive and forever discharge TU CIBIL, its officers, directors, employees, agents, licensees, affiliates, successors and assigns, jointly and individually (hereinafter &ldquo;Releasee&rdquo;), from any and all manner of liabilities, claims, demands, losses, claims, suits, costs and expenses (including court costs and reasonable attorney fees) (&ldquo;Losses&rdquo;), whatsoever, in law or equity, whether known or unknown, which I ever had, now have, or in the future may have against the Releasee with respect to the submission of the Product Request and / or my decision to provide TU CIBIL with the authority to deliver the Product to the Agent. I agree to defend, indemnify, and hold harmless the Releasee from and against any and all Losses resulting from claims made against TU CIBIL by third parties arising from and in connection with this letter.
            </p>

            <p>
              I agree that the terms of this confirmation letter shall be governed by the laws of India and shall be subject to the exclusive jurisdiction of the courts located in Mumbai in regard to any dispute arising hereof. TU CIBIL is entitled to assign its rights hereunder to any third person without taking my prior written consent.
            </p>
          </div>
        </div>
      </Modal>

      {/* Consent Withdrawal Modal */}

      <ToastContainer />
    </div>
  );
};

export default CibilScore;