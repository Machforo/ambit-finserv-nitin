/**
 * Advanced CIBIL credit metrics calculator for frontend
 * Implements exact specification from copilot_prompt.md
 */

// Account Type Mapping
const ACCOUNT_TYPES = {
  SECURED: {
    "01": "Auto Loan",
    "02": "Housing Loan",
    "04": "Property Loan",
    "06": "Gold Loan",
    "31": "Secured Credit Card"
  },
  UNSECURED: {
    "05": "Personal Loan",
    "07": "Consumer Loan",
    "10": "Credit Card",
    "17": "Professional Loan"
  }
};

/**
 * Parse date string with timezone offset
 * Input format: "2025-07-22+05:30"
 */
function parseDate(dateStr) {
  if (!dateStr) return null;
  try {
    const cleanDate = dateStr.split('+')[0];
    return new Date(cleanDate);
  } catch (e) {
    return null;
  }
}

/**
 * Calculate all 20 credit metrics from CIBIL API response
 */
export const calculateAdvancedCibilMetrics = (apiResponse) => {
  try {
    // Navigate to TrueLinkCreditReport
    let trueLinkCreditReport = apiResponse?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport;

    // Fallback paths
    if (!trueLinkCreditReport) {
      trueLinkCreditReport = apiResponse?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport ||
                            apiResponse?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.TrueLinkCreditReport ||
                            apiResponse?.TrueLinkCreditReport ||
                            apiResponse?.data?.TrueLinkCreditReport;
    }

    if (!trueLinkCreditReport) {
      console.error('Unable to find TrueLinkCreditReport in API response');
      return getDefaultMetrics();
    }

    const borrower = trueLinkCreditReport.Borrower || {};
    const creditScore = borrower.CreditScore || {};
    const sources = trueLinkCreditReport.Sources || {};
    const reportDate = parseDate(sources?.Source?.InquiryDate);

    // Get tradelines and inquiries arrays
    let tradeLines = Array.isArray(borrower.TradeLinePartition) 
      ? borrower.TradeLinePartition 
      : Array.isArray(trueLinkCreditReport.TradeLinePartition)
      ? trueLinkCreditReport.TradeLinePartition
      : [];
    
    let inquiries = Array.isArray(borrower.InquiryPartition) 
      ? borrower.InquiryPartition 
      : Array.isArray(trueLinkCreditReport.InquiryPartition)
      ? trueLinkCreditReport.InquiryPartition
      : [];

    console.log('Parsed data: Tradelines:', tradeLines.length, 'Inquiries:', inquiries.length, 'ReportDate:', reportDate);

    // Initialize metrics object
    const metrics = {};

    // 1. CIBIL SCORE
    metrics.cibil_score = parseInt(creditScore?.riskScore) || 0;

    // 2. POPULATION RANK
    metrics.population_rank = parseInt(creditScore?.populationRank) || 0;

    // 3. SCORE MODEL
    metrics.score_model = creditScore?.CreditScoreModel?.symbol || 'CIBILTUSC3';

    // 4. CREDIT ACCOUNTS COUNT
    metrics.credit_accounts_count = tradeLines.length;

    // 5. INQUIRIES COUNT
    metrics.inquiries_count = inquiries.length;

    // 6-8. INQUIRIES BY TIME PERIOD
    let inquiriesLast1Month = 0;
    let inquiriesLast3Months = 0;
    let inquiriesLast6Months = 0;

    if (reportDate) {
      const oneMonthAgo = new Date(reportDate);
      oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);
      
      const threeMonthsAgo = new Date(reportDate);
      threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
      
      const sixMonthsAgo = new Date(reportDate);
      sixMonthsAgo.setDate(sixMonthsAgo.getDate() - 180);

      inquiries.forEach(inquiry => {
        const inquiryObj = inquiry.Inquiry || inquiry;
        const inquiryDate = parseDate(inquiryObj?.inquiryDate);

        if (inquiryDate) {
          if (inquiryDate >= oneMonthAgo) {
            inquiriesLast1Month++;
          }
          if (inquiryDate >= threeMonthsAgo) {
            inquiriesLast3Months++;
          }
          if (inquiryDate >= sixMonthsAgo) {
            inquiriesLast6Months++;
          }
        }
      });
    }

    metrics.inquiries_last_1_month = inquiriesLast1Month;
    metrics.inquiries_last_3_months = inquiriesLast3Months;
    metrics.inquiries_last_6_months = inquiriesLast6Months;

    // 9-11. LOAN AMOUNTS
    let totalSecuredLoans = 0;
    let totalUnsecuredLoans = 0;
    let totalLiabilities = 0;
    let totalHighCredit = 0;

    tradeLines.forEach(tradeLine => {
      const tradeline = tradeLine.Tradeline || tradeLine;
      const accountType = tradeLine?.accountTypeSymbol || tradeline?.accountTypeSymbol || '';
      const currentBalance = parseFloat(tradeline?.currentBalance) || 0;
      const highBalance = parseFloat(tradeline?.highBalance) || 0;

      totalLiabilities += currentBalance;
      totalHighCredit += highBalance;

      if (ACCOUNT_TYPES.SECURED[accountType]) {
        totalSecuredLoans += currentBalance;
      } else if (ACCOUNT_TYPES.UNSECURED[accountType]) {
        totalUnsecuredLoans += currentBalance;
      }
    });

    metrics.total_secured_loans = totalSecuredLoans;
    metrics.total_unsecured_loans = totalUnsecuredLoans;
    metrics.total_liabilities = totalLiabilities;
    metrics.high_credit_all_loans = totalHighCredit;

    // 13-17. PAYMENT HISTORY
    let maxDelayStatus = 0;
    let totalPayments = 0;
    let timelyPayments = 0;
    let bouncesLast3Months = 0;
    let bouncesLast6Months = 0;
    let bouncesLast12Months = 0;

    let hasSMA = false;
    let hasNPA = false;

    const paymentStatusToDays = {
      "0": 0, "1": 30, "2": 60, "3": 90, "4": 120, "5": 150, "6": 180
    };

    if (reportDate) {
      const threeMonthsAgo = new Date(reportDate);
      threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
      
      const sixMonthsAgo = new Date(reportDate);
      sixMonthsAgo.setDate(sixMonthsAgo.getDate() - 180);
      
      const twelveMonthsAgo = new Date(reportDate);
      twelveMonthsAgo.setDate(twelveMonthsAgo.getDate() - 365);

      tradeLines.forEach(tradeLine => {
        const tradeline = tradeLine.Tradeline || tradeLine;
        const grantedTrade = tradeline?.GrantedTrade || {};
        const payStatusHistory = grantedTrade?.PayStatusHistory || {};
        const monthlyPayStatusArray = payStatusHistory?.MonthlyPayStatus || [];

        monthlyPayStatusArray.forEach(payStatus => {
          const status = payStatus?.status || '0';
          const statusNum = parseInt(status);
          const paymentDate = parseDate(payStatus?.date);

          if (statusNum > maxDelayStatus) {
            maxDelayStatus = statusNum;
          }

          totalPayments++;
          if (statusNum === 0) {
            timelyPayments++;
          }

          if (statusNum !== 0 && paymentDate) {
            if (paymentDate >= threeMonthsAgo) bouncesLast3Months++;
            if (paymentDate >= sixMonthsAgo) bouncesLast6Months++;
            if (paymentDate >= twelveMonthsAgo) bouncesLast12Months++;
          }

          if ((statusNum === 1 || statusNum === 2 || statusNum === 3) && paymentDate && paymentDate >= twelveMonthsAgo) {
            hasSMA = true;
          }

          if ((statusNum === 4 || statusNum === 5 || statusNum === 6) && paymentDate && paymentDate >= twelveMonthsAgo) {
            hasNPA = true;
          }
        });
      });
    }

    metrics.maximum_delay_emi_payment = paymentStatusToDays[String(maxDelayStatus)] || 0;
    metrics.bounces_last_3_months = bouncesLast3Months;
    metrics.bounces_last_6_months = bouncesLast6Months;
    metrics.bounces_last_12_months = bouncesLast12Months;
    metrics.timely_emi_payment_percentage = totalPayments > 0 
      ? parseFloat(((timelyPayments / totalPayments) * 100).toFixed(2))
      : 100.00;
    metrics.sma_tagging = hasSMA ? 'YES' : 'NO';
    metrics.npa_tagging = hasNPA ? 'YES' : 'NO';

    // 20. WRITE-OFF TAGGING
    let hasWriteOff = false;
    if (reportDate) {
      const twelveMonthsAgo = new Date(reportDate);
      twelveMonthsAgo.setDate(twelveMonthsAgo.getDate() - 365);

      tradeLines.forEach(tradeLine => {
        const tradeline = tradeLine.Tradeline || tradeLine;
        const writeOffAmount = parseFloat(tradeline?.writtenOffAmtTotal) || 0;
        const dateReported = parseDate(tradeline?.dateReported);

        if (writeOffAmount > 0 && dateReported && dateReported >= twelveMonthsAgo) {
          hasWriteOff = true;
        }
      });
    }
    metrics.write_off_tagging_last_12_months = hasWriteOff ? 'YES' : 'NO';

    console.log('✅ Advanced credit metrics calculated:', metrics);
    return metrics;

  } catch (error) {
    console.error('❌ Error calculating advanced credit metrics:', error);
    return getDefaultMetrics();
  }
};

/**
 * Return default metrics object
 */
export const getDefaultMetrics = () => {
  return {
    bounces_last_12_months: 0,
    bounces_last_3_months: 0,
    bounces_last_6_months: 0,
    cibil_score: 0,
    credit_accounts_count: 0,
    high_credit_all_loans: 0,
    inquiries_count: 0,
    inquiries_last_1_month: 0,
    inquiries_last_3_months: 0,
    inquiries_last_6_months: 0,
    maximum_delay_emi_payment: 0,
    npa_tagging: 'NO',
    population_rank: 0,
    score_model: 'CIBILTUSC3',
    sma_tagging: 'NO',
    timely_emi_payment_percentage: 100.00,
    total_liabilities: 0,
    total_secured_loans: 0,
    total_unsecured_loans: 0,
    write_off_tagging_last_12_months: 'NO'
  };
};
