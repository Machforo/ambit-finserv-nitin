"use client";
import React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, Typography } from "antd";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Image from "next/image";
import CibilBanner from "../../../../public/cibil-score-banner.png";
import CibilMobileView from "../../../assets/images/cibil-mobile.JPG";
import FullScreenLoader from "@/src/components/fullScreenLoader";
import { DownloadOutlined } from "@ant-design/icons";
import CreditScoreGauge from "./CreditScore";
import { RxLapTimer } from "react-icons/rx";
import { FaRegCreditCard } from "react-icons/fa";
import { MdAccountBalance } from "react-icons/md";
import { RiTimerFlashFill } from "react-icons/ri";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { calculateCibilAnalysis } from "@/src/utils/cibilCalculations";
import { calculateAdvancedCibilMetrics } from "@/src/utils/cibilMetricsCalculator";
import { debugCibilData } from "./debug-cibil";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import apiUrls from "@/src/apis/urls";
import apiClient from "@/src/apis/apiClient";

ChartJS.register(ArcElement, Tooltip, Legend);

const CibilScorePage = () => {
  const router = useRouter();
  const [animatedScore, setAnimatedScore] = useState(0);
  const [targetScore, setTargetScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [clientKey, setClientKey] = useState("");
  const [partnerCustomerId, setPartnerCustomerId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [webToken, setWebToken] = useState("");
  const chartRef = useRef(null);
  const chartContainerRef = useRef(null);
  const errorToastShown = useRef(false); // Track if error toast has been shown
  const [currentDate, setCurrentDate] = useState("");
  const [fetchedData, setFetchedData] = useState(null);
  const [chartDimensions, setChartDimensions] = useState({
    width: 0,
    height: 0,
  });
  const isMobileView = chartDimensions.width < 640;

  // New State Variables for Calculations
  const [creditUtilization, setCreditUtilization] = useState(0);
  const [creditAge, setCreditAge] = useState("");
  const [activeAccountsCount, setActiveAccountsCount] = useState(0);
  const [numberOfEnquiries, setNumberOfEnquiries] = useState(2);
  const [repaymentHistoryPercentage, setRepaymentHistoryPercentage] =
    useState(100);
  const [tradelineData, setTradelineData] = useState([]);
  const [userId, setUserId] = useState("");
  const loanApplicationCreatedRef = useRef(false); // Track if loan application has been created

  // Function to check existing user and get their _id
  const checkExistingUser = useCallback(
    async (firstName, lastName, mobileNumber, identifierId) => {
      try {
        console.log("Checking existing user with:", {
          firstName,
          lastName,
          mobileNumber,
          identifierId,
        });

        const response = await fetch(
          "https://dev.3.108.103.172.nip.io/api/v1/cibil-score/check-existing",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              first_name: firstName,
              last_name: lastName,
              mobile_number: mobileNumber,
              IdentifierId: identifierId,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Check existing user response:", result);
        console.log("Response structure analysis:", {
          hasSuccess: !!result?.success,
          hasUserExists: !!result?.userExists,
          hasData: !!result?.data,
          dataHasId: !!result?.data?._id,
          dataHasUser: !!result?.data?.user,
          dataUserHasId: !!result?.data?.user?._id,
          fullDataStructure: JSON.stringify(result, null, 2),
        });

        // Return the _id if user exists, otherwise return null
        // Based on cibil-score page implementation: result.data.success && result.data.userExists
        if (result?.success && result?.userExists && result?.data?.id) {
          return result.data.id;
        } else if (
          result?.success &&
          result?.userExists &&
          result?.data?.user?._id
        ) {
          return result.data.id;
        } else if (result?.data?.id) {
          return result.data?.id;
        } else if (result?.id) {
          return result.id;
        } else if (result?.id) {
          return result.id;
        }
        return null;
      } catch (error) {
        console.error("Error checking existing user:", error);
        return null;
      }
    },
    []
  );

  // Function to create loan application entry
  const createLoanApplication = useCallback(
    async (calculatedData, cibilScore, userFirstName, userLastName, userMobileNumber, userIdentifierId, userClientKey, userPartnerCustomerId) => {
      try {
        const params = new URLSearchParams(window.location.search);
        const utmSource = params.get("utm_source") || "";
        const utmMedium = params.get("utm_medium") || "";
        const utmCampaign = params.get("utm_campaign") || "";

        const loanApplicationData = {
          first_name: userFirstName || "",
          last_name: userLastName || "",
          email: "", // Not available on check-your-score page
          mobile_number: userMobileNumber || "",
          dob: "", // Not available on check-your-score page
          pan_number: "", // Not available on check-your-score page
          aadhar_number: "", // Not available on check-your-score page
          loan_type: "Udyam Loan", // Default loan type for CIBIL score pages
          loan_amount: "", // Not available on check-your-score page
          loan_duration: "", // Not available on check-your-score page
          city_name: "", // Not available on check-your-score page
          state_name: "", // Not available on check-your-score page
          pin_code: "", // Not available on check-your-score page
          business_name: "", // Not available on check-your-score page
          income: "", // Not available on check-your-score page
          cibil_score: cibilScore || calculatedData?.cibil_score || 0,
          PartnerCustomerId: userPartnerCustomerId || "",
          IdentifierId: userIdentifierId || "",
          IdentifierName: "", // Not available on check-your-score page
          gender: "", // Not available on check-your-score page
          population_rank: calculatedData?.population_rank || 0,
          score_model: calculatedData?.score_model || "",
          IVStatus: "Active",
          clientKey: userClientKey || "",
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
    },
    []
  );

  // Function to update CIBIL score data via API
  const updateCibilScoreData = useCallback(
    async (calculatedData, userDbId) => {
      try {
        const updateData = {
          id: userDbId || userId || partnerCustomerId || "USER_ID_HERE",
          cibil_score: calculatedData.cibil_score,
          population_rank: calculatedData.population_rank,
          score_model: calculatedData.score_model,
          bounces_last_3_months: calculatedData.bounces_last_3_months,
          bounces_last_6_months: calculatedData.bounces_last_6_months,
          bounces_last_12_months: calculatedData.bounces_last_12_months,
          inquiries_last_1_month: calculatedData.inquiries_last_1_month,
          inquiries_last_3_months: calculatedData.inquiries_last_3_months,
          inquiries_last_6_months: calculatedData.inquiries_last_6_months,
          maximum_delay_emi_payment: calculatedData.maximum_delay_emi_payment,
          timely_emi_payment_percentage:
            calculatedData.timely_emi_payment_percentage,
          npa_tagging: calculatedData.npa_tagging,
          sma_tagging: calculatedData.sma_tagging,
          write_off_tagging_last_12_months:
            calculatedData.write_off_tagging_last_12_months,
          credit_accounts_count: calculatedData.credit_accounts_count || 0,
          inquiries_count: calculatedData.inquiries_count || 0,
          high_credit_all_loans: calculatedData.high_credit_all_loans,
          total_liabilities: calculatedData.total_liabilities || 0,
          total_secured_loans: calculatedData.total_secured_loans || 0,
          total_unsecured_loans: calculatedData.total_unsecured_loans || 0,
        };

        console.log(
          "Updating CIBIL score data with user ID:",
          userDbId,
          "Data:",
          updateData
        );

        const response = await fetch(
          "https://dev.3.108.103.172.nip.io/api/v1/cibil-score/update",
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updateData),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        console.log("CIBIL score updated successfully:", result);
        return result;
      } catch (error) {
        console.error("Error updating CIBIL score:", error);
        throw error;
      }
    },
    [userId, partnerCustomerId]
  );

  useEffect(() => {
    const fetchCibilData = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams(window.location.search);
        const clientKeyParam = params.get("clientKey");
        const partnerCustomerIds = params.get("PartnerCustomerId");
        const firstName = params.get("first_name");
        const lastName = params.get("last_name");
        const userIdParam = params.get("user_id") || params.get("userId");
        const mobileNumber = params.get("mobile_number");
        const identifierId = params.get("identifier_id");

        // Store these values for later use in checkExistingUser
        const userFirstName = firstName || "Unknown";
        const userLastName = lastName || "Unknown";
        const userMobileNumber = mobileNumber || "0000000000"; // Use mobile number from URL or default
        const userIdentifierId = identifierId || "UNKNOWN"; // Use identifier ID from URL or default

        if (!clientKeyParam) {
          console.error("clientKey is missing from URL parameters.");
          return;
        }
        setClientKey(clientKeyParam);
        setPartnerCustomerId(partnerCustomerIds);
        setFirstName(firstName);
        setLastName(lastName);
        setUserId(userIdParam || partnerCustomerIds || "USER_ID_HERE");

        console.log(
          clientKeyParam,
          partnerCustomerIds,
          "clientKeyParam, partnerCustomerIds"
        );

        const response = await fetch(
          "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getCustomerAssets",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              clientKey: clientKeyParam,
              PartnerCustomerId: partnerCustomerIds,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        
        // Debug the data structure
        console.log('=== DEBUGGING CIBIL DATA STRUCTURE ===');
        debugCibilData(data?.data);
        console.log('=== END DEBUG ===');
        
        // Check for failure response
        const responseStatus = data?.data?.GetCustomerAssetsResponse?.ResponseStatus;
        console.log('Response Status:', responseStatus);
        
        if (responseStatus === "Failure") {
          console.error('CIBIL API returned failure status');
          setLoading(false);
          
          // Show toast only once using ref
          if (!errorToastShown.current) {
            toast.error('Record could not be found for this user', {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
            errorToastShown.current = true;
            
            // Redirect to cibil-score page after showing toast
            setTimeout(() => {
              router.push('/cibil-score');
            }, 3000);
          }
          return;
        }
        
        const fetchedScore =
          data?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset
            ?.TrueLinkCreditReport?.Borrower?.CreditScore?.riskScore;

        console.log(fetchedScore, "fetchedScorefetchedScore");

        const fetchedTrueLinkData =
          data?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset
            ?.TrueLinkCreditReport;

        if (fetchedTrueLinkData) {
          setFetchedData(fetchedTrueLinkData);

          // Use the NEW advanced cibilMetricsCalculator for accurate calculations
          // This implements the exact specification from copilot_prompt.md
          const calculatedData = calculateAdvancedCibilMetrics(data?.data);
          console.log("Advanced Calculated CIBIL metrics:", calculatedData);

          // Fallback to legacy calculation if new one fails
          const legacyData = calculateCibilAnalysis(data?.data);
          console.log("Legacy Calculated CIBIL analysis:", legacyData);

          // Update local state with calculated values
          setActiveAccountsCount(calculatedData.credit_accounts_count || 0);
          setNumberOfEnquiries(calculatedData.inquiries_count || 0);
          setRepaymentHistoryPercentage(
            calculatedData.timely_emi_payment_percentage || 100
          );

          // Calculate Credit Metrics here after setting fetchedData
          calculateCreditMetrics(fetchedTrueLinkData);

          try {
            const formattedTradelineData =
              formatTradelineData(fetchedTrueLinkData);
            console.log("Setting tradelineData state:", formattedTradelineData);
            setTradelineData(formattedTradelineData); // Format tradeline data for table
          } catch (error) {
            console.error("Error formatting tradeline data:", error);
            setTradelineData([]); // Set empty array as fallback
          }

          // UPDATE API - Use new advanced metrics
          console.log("=== UPDATING CIBIL SCORE DATA ===");
          console.log("Attempting to update CIBIL score data with advanced metrics...");
          console.log("Calculated data:", calculatedData);
          console.log(
            "Using ID:",
            userId || partnerCustomerId || "USER_ID_HERE"
          );

          try {
            await updateCibilScoreData(
              calculatedData,
              userId || partnerCustomerId || "USER_ID_HERE"
            );
            console.log("✅ FORCE UPDATE SUCCESSFUL!");
          } catch (forceError) {
            console.error("❌ FORCE UPDATE FAILED:", forceError);
          }
          console.log("=== END FORCE UPDATE TEST ===");

          // Check for existing user and get their _id before updating
          try {
            console.log("Starting check existing user process...");
            console.log("User details:", {
              userFirstName,
              userLastName,
              userMobileNumber,
              userIdentifierId,
            });

            const userDbId = await checkExistingUser(
              userFirstName,
              userLastName,
              userMobileNumber,
              userIdentifierId
            );
            console.log("Retrieved user database ID:", userDbId);

            if (userDbId) {
              console.log("User exists! Proceeding with CIBIL score update...");
              console.log("Calculated data to update:", calculatedData);

              // Update CIBIL score data with the retrieved _id
              await updateCibilScoreData(calculatedData, userDbId);
              console.log(
                "CIBIL score data updated successfully with user ID:",
                userDbId
              );
            } else {
              console.log(
                "No existing user found, but attempting update anyway with fallback ID..."
              );
              console.log(
                "Using fallback ID:",
                userId || partnerCustomerId || "USER_ID_HERE"
              );

              // Try updating with fallback ID even if user not found
              try {
                await updateCibilScoreData(
                  calculatedData,
                  userId || partnerCustomerId || "USER_ID_HERE"
                );
                console.log(
                  "CIBIL score data updated successfully with fallback ID"
                );
              } catch (fallbackError) {
                console.error("Fallback update also failed:", fallbackError);
              }
            }
          } catch (error) {
            console.error(
              "Failed to check existing user or update CIBIL score data:",
              error
            );
            console.error("Error details:", error.message, error.stack);

            // Try fallback update even if check fails
            try {
              console.log("Attempting fallback update after error...");
              await updateCibilScoreData(
                calculatedData,
                userId || partnerCustomerId || "USER_ID_HERE"
              );
              console.log("Fallback update succeeded after error");
            } catch (fallbackError) {
              console.error(
                "Fallback update also failed after error:",
                fallbackError
              );
            }
          }

          // Create loan application entry after CIBIL data is successfully fetched (only once)
          if (calculatedData && fetchedScore && !loanApplicationCreatedRef.current) {
            try {
              loanApplicationCreatedRef.current = true; // Mark as created to prevent duplicate calls
              await createLoanApplication(
                calculatedData,
                Number(fetchedScore),
                userFirstName,
                userLastName,
                userMobileNumber,
                userIdentifierId,
                clientKeyParam,
                partnerCustomerIds
              );
            } catch (error) {
              console.error("Error creating loan application:", error);
              loanApplicationCreatedRef.current = false; // Reset on error to allow retry
            }
          }
        }

        if (fetchedScore) {
          setTargetScore(Number(fetchedScore));
          await fetchWebToken(clientKeyParam, partnerCustomerIds);
          setLoading(false);
        }

        await fetchWebToken(clientKeyParam, partnerCustomerIds);
      } catch (error) {
        console.error("Error fetching CIBIL data:", error);
        setLoading(false);
      }
    };

    const fetchWebToken = async (clientKey, partnerCustomerId) => {
      try {
        setWebToken("mockWebToken");
        const response = await fetch(
          "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getProductWebToken",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              clientKey,
              PartnerCustomerId: partnerCustomerId,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (
          data?.data?.GetProductWebTokenResponse?.GetProductWebTokenSuccess
            ?.WebToken
        ) {
          setWebToken(
            data?.data?.GetProductWebTokenResponse?.GetProductWebTokenSuccess
              ?.WebToken
          );
        }
      } catch (error) {
        console.error("Error fetching web token:", error);
      }
    };

    fetchCibilData();

    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = monthNames[today.getMonth()];
    const year = today.getFullYear();
    setCurrentDate(`${day}-${month}-${year}`);
  }, [updateCibilScoreData, checkExistingUser, userId, partnerCustomerId, router]);

  const calculateCreditMetrics = (trueLinkData) => {
    if (!trueLinkData || !trueLinkData.TradeLinePartition) {
      return;
    }

    let totalCreditLimit = 0;
    let totalCurrentBalance = 0;
    let oldestDate = new Date();

    // Safely handle TradeLinePartition
    let tradeLinePartitions = [];
    if (Array.isArray(trueLinkData?.TradeLinePartition)) {
      tradeLinePartitions = trueLinkData.TradeLinePartition;
    } else if (
      trueLinkData?.TradeLinePartition &&
      typeof trueLinkData.TradeLinePartition === "object"
    ) {
      tradeLinePartitions = [trueLinkData.TradeLinePartition];
    }

    if (tradeLinePartitions.length > 0) {
      tradeLinePartitions.forEach((partition) => {
        const tradeline = partition.Tradeline;
        if (tradeline && tradeline.GrantedTrade) {
          // Use credit limit if available, otherwise fall back to high balance
          let creditLimit = 0;
          if (tradeline.GrantedTrade.CreditLimit) {
            creditLimit = parseFloat(tradeline.GrantedTrade.CreditLimit);
          } else {
            creditLimit = parseFloat(tradeline.highBalance);
          }

          const currentBalance = parseFloat(tradeline.currentBalance);

          if (!isNaN(creditLimit)) {
            totalCreditLimit += creditLimit;
          }
          if (!isNaN(currentBalance)) {
            totalCurrentBalance += currentBalance;
          }

          if (tradeline.dateOpened) {
            const openedDate = new Date(tradeline.dateOpened);
            if (openedDate < oldestDate) {
              oldestDate = openedDate;
            }
          }
        }
      });
    }

    // 1. Credit Card Utilization Calculation (%)
    let utilizationPercentage = 0;
    if (totalCreditLimit > 0) {
      utilizationPercentage = (totalCurrentBalance / totalCreditLimit) * 100;
    }
    setCreditUtilization(parseFloat(utilizationPercentage.toFixed(2)));

    // 2. Credit Age Calculation - Exact calculation
    const currentDateObj = new Date();
    const ageInMilliseconds = currentDateObj - oldestDate;
    const ageInDays = Math.floor(ageInMilliseconds / (1000 * 60 * 60 * 24));
    const ageInYears = Math.floor(ageInDays / 365);
    const ageInMonths = Math.floor((ageInDays % 365) / 30);
    const remainingDays = ageInDays % 30;

    let displayAge = "";
    if (ageInYears > 0) {
      displayAge += `${ageInYears}y `;
    }
    if (ageInMonths > 0) {
      displayAge += `${ageInMonths}m `;
    }
    if (remainingDays > 0 || (ageInYears === 0 && ageInMonths === 0)) {
      displayAge += `${remainingDays}d`;
    }

    if (displayAge === "") {
      displayAge = "Less than a day";
    }

    setCreditAge(displayAge.trim());
  };

  const calculateRepaymentHistory = (trueLinkData) => {
    let onTimePayments = 0;
    let totalPayments = 0;

    // Safely handle TradeLinePartition
    let tradeLinePartitions = [];
    if (Array.isArray(trueLinkData?.TradeLinePartition)) {
      tradeLinePartitions = trueLinkData.TradeLinePartition;
    } else if (
      trueLinkData?.TradeLinePartition &&
      typeof trueLinkData.TradeLinePartition === "object"
    ) {
      tradeLinePartitions = [trueLinkData.TradeLinePartition];
    }

    if (tradeLinePartitions.length > 0) {
      tradeLinePartitions.forEach((partition) => {
        const tradeline = partition.Tradeline;

        // Only consider OPEN accounts for repayment history
        const isOpenAccount =
          tradeline?.currentBalance && parseFloat(tradeline.currentBalance) > 0;

        if (isOpenAccount) {
          const payStatusHistory = tradeline?.GrantedTrade?.PayStatusHistory;
          if (payStatusHistory && payStatusHistory.MonthlyPayStatus) {
            if (Array.isArray(payStatusHistory.MonthlyPayStatus)) {
              payStatusHistory?.MonthlyPayStatus?.forEach((monthlyStatus) => {
                // Exclude XXX (Not Reported) payment status
                if (
                  monthlyStatus.status !== "XXX" &&
                  monthlyStatus.status !== "Not Reported"
                ) {
                  totalPayments++;
                  // Consider on-time payments: 0, 000, STD, SUB, number of days (any number except 0), DBT, SMA, LSS
                  if (
                    monthlyStatus.status === "0" ||
                    monthlyStatus.status === "000" ||
                    monthlyStatus.status === "STD" ||
                    monthlyStatus.status === "SUB" ||
                    monthlyStatus.status === "DBT" ||
                    monthlyStatus.status === "SMA" ||
                    monthlyStatus.status === "LSS" ||
                    (monthlyStatus.status &&
                      !isNaN(monthlyStatus.status) &&
                      parseInt(monthlyStatus.status) > 0)
                  ) {
                    onTimePayments++;
                  }
                }
              });
            } else if (payStatusHistory.MonthlyPayStatus.status) {
              // Handle single object case
              if (
                payStatusHistory.MonthlyPayStatus.status !== "XXX" &&
                payStatusHistory.MonthlyPayStatus.status !== "Not Reported"
              ) {
                totalPayments++;
                if (
                  payStatusHistory.MonthlyPayStatus.status === "0" ||
                  payStatusHistory.MonthlyPayStatus.status === "000" ||
                  payStatusHistory.MonthlyPayStatus.status === "STD" ||
                  payStatusHistory.MonthlyPayStatus.status === "SUB" ||
                  payStatusHistory.MonthlyPayStatus.status === "DBT" ||
                  payStatusHistory.MonthlyPayStatus.status === "SMA" ||
                  payStatusHistory.MonthlyPayStatus.status === "LSS" ||
                  (payStatusHistory.MonthlyPayStatus.status &&
                    !isNaN(payStatusHistory.MonthlyPayStatus.status) &&
                    parseInt(payStatusHistory.MonthlyPayStatus.status) > 0)
                ) {
                  onTimePayments++;
                }
              }
            }
          }
        }
      });
    }

    let repaymentPercentage = 100; // Default to 100% if no payment history
    if (totalPayments > 0) {
      repaymentPercentage = (onTimePayments / totalPayments) * 100;
    }
    setRepaymentHistoryPercentage(parseFloat(repaymentPercentage.toFixed(2)));
  };

  const formatTradelineData = (trueLinkData) => {
    console.log("formatTradelineData called with:", trueLinkData);
    if (!trueLinkData || !trueLinkData.TradeLinePartition) {
      console.log("No TradeLinePartition found");
      return [];
    }

    console.log("TradeLinePartition found:", trueLinkData.TradeLinePartition);
    console.log(
      "TradeLinePartition type:",
      typeof trueLinkData.TradeLinePartition
    );
    console.log(
      "Is TradeLinePartition array:",
      Array.isArray(trueLinkData.TradeLinePartition)
    );

    // Handle different data structures
    let tradeLinePartitions = [];

    if (Array.isArray(trueLinkData.TradeLinePartition)) {
      tradeLinePartitions = trueLinkData.TradeLinePartition;
    } else if (
      trueLinkData.TradeLinePartition &&
      typeof trueLinkData.TradeLinePartition === "object"
    ) {
      // If it's an object, check if it has array-like properties or convert to array
      if (trueLinkData.TradeLinePartition.length !== undefined) {
        tradeLinePartitions = Array.from(trueLinkData.TradeLinePartition);
      } else {
        // If it's a single object, wrap it in an array
        tradeLinePartitions = [trueLinkData.TradeLinePartition];
      }
    } else {
      console.log(
        "TradeLinePartition is not an array or object, returning empty array"
      );
      return [];
    }

    console.log("Processed tradeLinePartitions:", tradeLinePartitions);
    const formattedData = [];
    tradeLinePartitions.forEach((partition, index) => {
      console.log(`Processing partition ${index}:`, partition);

      // The Tradeline is directly in the partition
      const tradeline = partition.Tradeline;
      console.log(`Tradeline for partition ${index}:`, tradeline);

      if (tradeline) {
        // Get creditor name from tradeline
        const creditorName = tradeline.creditorName || "Unknown Creditor";

        // Get high balance from tradeline - ensure it's a number
        const highBalanceRaw = tradeline.highBalance || "0";
        const highBalance = parseFloat(highBalanceRaw);
        console.log(
          `High balance raw: ${highBalanceRaw}, parsed: ${highBalance}`
        );

        // Get current balance from tradeline - ensure it's a number
        const currentBalanceRaw = tradeline.currentBalance || "0";
        const currentBalance = parseFloat(currentBalanceRaw);
        console.log(
          `Current balance raw: ${currentBalanceRaw}, parsed: ${currentBalance}`
        );

        // Get date opened from tradeline
        const dateOpened = tradeline.dateOpened;
        const formattedDate = dateOpened
          ? new Date(dateOpened.replace("+05:30", "")).toLocaleDateString()
          : "N/A";

        // Get account number
        const accountNumber = tradeline.accountNumber || "N/A";

        // Get credit limit from GrantedTrade if available
        let creditLimit = highBalance;
        if (tradeline.GrantedTrade && tradeline.GrantedTrade.CreditLimit) {
          creditLimit = parseFloat(tradeline.GrantedTrade.CreditLimit);
        }

        // Calculate utilization percentage for this account
        const utilization =
          creditLimit > 0
            ? ((currentBalance / creditLimit) * 100).toFixed(1)
            : 0;

        const accountData = {
          creditorName,
          accountNumber,
          highBalance: highBalance.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          }),
          currentBalance: currentBalance.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          }),
          utilization: `${utilization}%`,
          dateOpened: formattedDate,
          status: currentBalance > 0 ? "Active" : "Closed",
        };

        console.log(`Formatted account data ${index}:`, accountData);
        formattedData.push(accountData);
      }
    });

    console.log("Final formatted data:", formattedData);
    return formattedData;
  };

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      console.log(progress, "progress");

      if (progress >= targetScore) {
        clearInterval(interval);
        setAnimatedScore(targetScore);
      } else {
        setAnimatedScore(progress);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [targetScore]);

  console.log(animatedScore, "animatedScore");

  useEffect(() => {
    if (chartContainerRef.current) {
      const rect = chartContainerRef.current.getBoundingClientRect();
      setChartDimensions({ width: rect.width, height: rect.height });
    }

    const handleResize = () => {
      if (chartContainerRef.current) {
        const rect = chartContainerRef.current.getBoundingClientRect();
        setChartDimensions({ width: rect.width, height: rect.height });
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [createLoanApplication]);

  const getScoreCategory = (score) => {
    if (score >= 850) return "Excellent";
    if (score > 700) return "Good";
    if (score > 500) return "Fair";
    return "Poor";
  };

  const scoreCategory = getScoreCategory(animatedScore);

  const score = 830;
  const minScore = 300;
  const maxScore = 900;

  const scoreData = {
    labels: ["Poor", "Fair", "Good", "Excellent"],
    datasets: [
      {
        data: [100, 150, 200, 250],
        backgroundColor: ["#FF4D4F", "#FFA940", "#90EE90", "#008000"],
        borderWidth: 0,
      },
    ],
  };

  const scoreOptions = {
    circumference: 180,
    rotation: -90,
    cutout: "75%",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  const gaugeIndicatorPlugin = {
    id: "gaugeIndicator",
    afterDatasetsDraw(chart) {
      const { ctx, width, height } = chart;
      ctx.save();

      const angle = ((score - minScore) / (maxScore - minScore)) * Math.PI;
      const radius = width / 2.1;
      const centerX = width / 2;
      const centerY = height - 10;

      const indicatorX = centerX + radius * Math.cos(angle - Math.PI);
      const indicatorY = centerY - radius * Math.sin(angle - Math.PI);

      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(indicatorX, indicatorY, 10, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = "#008000";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.closePath();

      ctx.restore();
    },
  };

  ChartJS.register(gaugeIndicatorPlugin);

  const calculatePointerRotation = (score) => {
    const minScore = 300;
    const maxScore = 900;
    const scoreRange = maxScore - minScore;
    const rotationRange = 180;

    if (score < minScore) return -90;
    if (score > maxScore) return 90;

    const normalizedScore = score - minScore;
    const rotation = (normalizedScore / scoreRange) * rotationRange - 90;

    return rotation;
  };

  // Helper function to get Repayment History status
  const getRepaymentHistoryStatus = (percentage) => {
    if (percentage >= 95 && percentage <= 100) {
      return "Excellent";
    } else if (percentage >= 75 && percentage < 95) {
      return "Good";
    } else {
      return "Average";
    }
  };

  // Helper function to get Credit Utilization status
  const getCreditUtilizationStatus = (percentage) => {
    if (percentage < 30) {
      return "Excellent";
    } else {
      return "Average";
    }
  };

  const pointerRotation = calculatePointerRotation(animatedScore);
  const chartCenterX = chartDimensions.width / 2;
  const chartCenterY = chartDimensions.height / 2 + 50;
  const pointerLength = isMobileView
    ? Math.min(chartDimensions.width, chartDimensions.height) * 0.35
    : Math.min(chartDimensions.width, chartDimensions.height) * 0.45;

  const creditInsightsData = [
    {
      impact: "High impact",
      insights: [
        {
          title: "Repayment History",
          description: "Never miss due date",
          value: `${repaymentHistoryPercentage}%`, // Display Repayment History Percentage
          status: getRepaymentHistoryStatus(repaymentHistoryPercentage),
        },
        {
          title: "Credit Card Utilisation",
          description: "Keep outstanding <30%",
          value: `${creditUtilization}%`,
          status: getCreditUtilizationStatus(creditUtilization),
        },
      ],
    },
    {
      impact: "Medium impact",
      insights: [
        {
          title: "Credit Age",
          description: "Above 5 yrs is excellent",
          value: creditAge || "5 years, 3 months, and 19 days",
          status: "Excellent",
        },
      ],
    },
    {
      impact: "Low impact",
      insights: [
        {
          title: "Active Accounts",
          description: "Keep it under 2",
          value: `${activeAccountsCount}`,
          status: "Average",
        },
        {
          title: "No. Of Enquiries",
          description: "Avoid multiple enquiries",
          value: `${numberOfEnquiries}`,
          status: "Average",
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-blue-100 to-white min-h-screen">
      <FullScreenLoader
        loading={loading}
        text="Please wait while we are fetching your CIBIL details from the Credit Bureau..."
        isCibil
      />
      <div className="w-full md:pt-[115px] pt-[100px]">
        <Image
          src={CibilBanner}
          width={1600}
          height={400}
          className="w-full h-auto hidden md:block"
          alt="CIBIL Score Banner"
        />
        <Image
          src={CibilMobileView}
          width={1600}
          height={400}
          className="w-full h-auto md:hidden"
          alt="Cibil Mobile View"
        />
      </div>

      <div className="w-full max-w-[85rem] flex flex-col justify-center items-stretch mt-6 px-4">
        {/* Removed lg:flex-row and lg:gap-x-6 */}
        <Card className="w-full h-full min-h-[400px] p-4 text-center shadow-lg rounded-lg bg-white flex flex-col mb-6">
          {/* Added mb-6 for spacing */}
          <Typography.Title level={3} className="text-gray-700">
            Hello {firstName} {lastName}, here&#39;s your CIBIL Score
          </Typography.Title>
          <div
            className="relative mx-auto max-w-[480px] max-h-[280px] sm:max-w-[120px] sm:max-h-[320px] md:max-w-[360px] md:max-h-[360px] flex flex-col items-center mb-12"
            ref={chartContainerRef}
          >
            <CreditScoreGauge getScore={animatedScore} />
            {/* Score and Category Text BELOW the chart */}
          </div>
          <a
            href={`https://myscore.cibil.com/CreditView/webtokenasset.page?enterprise=AmbitFinvest&pcc=${clientKey}&webtoken=${webToken}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`mb-8 inline-flex items-center justify-center text-white text-lg font-medium px-6 py-2 rounded-md bg-[#fff] border-[#f30402] border-1 shadow-md ${
              isMobileView ? "mt-4" : ""
            }`}
          >
            <DownloadOutlined className="mr-2 text-[#f30402]" />
            <p className="text-[#f30402]">Download Report</p>
          </a>
          <div className="flex justify-center gap-4 mb-2 flex-wrap max-w-full">
            <div className="flex items-center px-3 py-1 rounded-full border border-[#54B447] text-sm text-gray-700 m-1">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#54B447] mr-2"></span>
              850 : Excellent
            </div>
            <div className="flex items-center px-3 py-1 rounded-full border border-[#93DF79] text-sm text-gray-700 m-1">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#93DF79] mr-2"></span>
              701 - 850 : Good
            </div>
            <div className="flex items-center px-3 py-1 rounded-full border border-[#FFD11A] text-sm text-gray-700 m-1">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#FFD11A] mr-2"></span>
              501 - 700 : Fair
            </div>
            <div className="flex items-center px-3 py-1 rounded-full border border-[#FF5733] text-sm text-gray-700 m-1">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#FF5733] mr-2"></span>
              300 - 500 : Poor
            </div>
          </div>
          <Typography.Text className="text-gray-500 text-sm">
            Credit report date {currentDate}
          </Typography.Text>
        </Card>
        <div className="bg-white p-8 rounded-lg shadow-lg w-full">
          <Typography.Title level={4} className="text-gray-800 mb-4">
            Your credit score insights
          </Typography.Title>
          <div>
            {creditInsightsData.map((category, index) => (
              <div key={index} className="mb-6">
                <Typography.Title level={5} className="text-gray-700 mb-3">
                  {category.impact}
                </Typography.Title>
                {category.insights.map((insight, insightIndex) => (
                  <div
                    key={insightIndex}
                    className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center">
                      <div className="bg-gray-100 rounded-md p-2 mr-3">
                        {insight.title === "Repayment History" && (
                          <RxLapTimer size={20} />
                        )}
                        {insight.title === "Credit Card Utilisation" && (
                          <FaRegCreditCard size={20} />
                        )}
                        {insight.title === "Credit Age" && (
                          <MdAccountBalance size={20} />
                        )}
                        {insight.title === "Active Accounts" && (
                          <RiTimerFlashFill size={20} />
                        )}
                        {insight.title === "No. Of Enquiries" && (
                          <RiTimerFlashFill size={20} />
                        )}
                      </div>
                      <div>
                        <Typography.Text className="block font-medium text-gray-700">
                          {insight.title}
                        </Typography.Text>
                        <Typography.Text className="block text-gray-500 text-sm">
                          {insight.description}
                        </Typography.Text>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Typography.Text className="mr-2 font-bold text-gray-800">
                        {insight.value}
                      </Typography.Text>
                      {insight.status === "Excellent" ? (
                        <AiOutlineCheckCircle
                          color="#54B447"
                          size={20}
                          className="mr-1"
                        />
                      ) : insight.status === "Good" ? (
                        <AiOutlineCheckCircle
                          color="#93DF79"
                          size={20}
                          className="mr-1"
                        />
                      ) : (
                        <AiOutlineCheckCircle
                          color="#FFD11A"
                          size={20}
                          className="mr-1"
                        />
                      )}
                      <Typography.Text
                        className={`text-sm font-medium ${
                          insight.status === "Excellent"
                            ? "text-green-600"
                            : insight.status === "Good"
                            ? "text-blue-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {insight.status}
                      </Typography.Text>
                      <svg
                        className="w-4 h-4 ml-2 fill-gray-500"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tradeline Accounts Table */}
        {tradelineData.length > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-lg w-full mt-6">
            <Typography.Title level={4} className="text-gray-800 mb-6">
              Your Accounts
            </Typography.Title>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-red-50 to-red-100 border-b-2 border-red-200">
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Creditor Name
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      High Balance
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Current Balance
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Date Opened
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tradelineData.map((account, index) => {
                    console.log(account, "account");
                    return (
                      <tr
                        key={index}
                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200 ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                              <span className="text-red-600 font-semibold text-sm">
                                {account.creditorName.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <span className="font-medium text-gray-800">
                              {account.creditorName}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="font-semibold text-gray-800">
                            {account.highBalance}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`font-semibold ${
                              parseFloat(
                                account.currentBalance.replace(/[^\d.-]/g, "")
                              ) > 0
                                ? "text-red-600"
                                : "text-green-600"
                            }`}
                          >
                            {account.currentBalance}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-gray-600 text-sm">
                            {account.dateOpened}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              account.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full mr-1.5 ${
                                account.status === "Active"
                                  ? "bg-green-400"
                                  : "bg-green-400"
                              }`}
                            ></span>
                            Active
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-blue-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">
                    Credit Card Utilization Tips
                  </h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>
                      • Keep your credit card utilization below 30% for optimal
                      credit scores
                    </p>
                    <p>
                      • Higher utilization (above 70%) can negatively impact
                      your credit score
                    </p>
                    <p>
                      • Consider paying down balances before the statement
                      closing date
                    </p>
                    <p>
                      • Utilization is calculated as: (Current Balance ÷ Credit
                      Limit) × 100
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default CibilScorePage;
