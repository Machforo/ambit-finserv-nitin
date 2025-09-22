/**
 * Calculate bank-wise breakdowns and credit analysis from CIBIL data
 * @param {Object} cibilData - Raw CIBIL response data
 * @returns {Object} - Calculated credit analysis fields
 */
export const calculateCibilAnalysis = (cibilData) => {
  try {
    // Fix the data structure path - navigate to the correct nested structure
    console.log('=== CIBIL Data Structure Analysis ===');
    console.log('Full cibilData structure:', JSON.stringify(cibilData, null, 2));
    
    // Try multiple possible data structure paths
    let trueLinkCreditReport = cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport;
    
    // Fallback: try alternative paths
    if (!trueLinkCreditReport) {
      console.log('Primary path failed, trying alternative paths...');
      trueLinkCreditReport = cibilData?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport ||
                            cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.TrueLinkCreditReport ||
                            cibilData?.TrueLinkCreditReport ||
                            cibilData?.data?.TrueLinkCreditReport;
    }
    
    console.log('TrueLinkCreditReport:', trueLinkCreditReport);
    
    const borrower = trueLinkCreditReport?.Borrower;
    console.log('Borrower:', borrower);
    
    const creditScore = borrower?.CreditScore;
    console.log('CreditScore:', creditScore);
    
    // Try multiple paths for trade lines
    let tradeLines = trueLinkCreditReport?.TradeLinePartition || [];
    if (!Array.isArray(tradeLines) || tradeLines.length === 0) {
      console.log('Primary trade lines path failed, trying alternatives...');
      tradeLines = trueLinkCreditReport?.TradeLinePartition?.TradeLinePartition || 
                  trueLinkCreditReport?.tradeLinePartition ||
                  trueLinkCreditReport?.trade_lines ||
                  [];
    }
    
    console.log('TradeLines:', tradeLines);
    console.log('TradeLines length:', tradeLines.length);
    
    // Try multiple paths for inquiries
    let inquiries = trueLinkCreditReport?.InquiryPartition || [];
    if (!Array.isArray(inquiries) || inquiries.length === 0) {
      console.log('Primary inquiries path failed, trying alternatives...');
      inquiries = trueLinkCreditReport?.InquiryPartition?.InquiryPartition || 
                 trueLinkCreditReport?.inquiryPartition ||
                 trueLinkCreditReport?.inquiries ||
                 [];
    }
    
    console.log('Inquiries:', inquiries);
    console.log('Inquiries length:', inquiries.length);
    
    const employer = borrower?.Employer;
    const address = borrower?.BorrowerAddress?.CreditAddress;
    const birth = borrower?.Birth?.BirthDate;
    
    console.log('=== End Data Structure Analysis ===');
    
    // Extract CIBIL score information
    const cibilScore = parseInt(creditScore?.riskScore) || 0;
    const populationRank = parseInt(creditScore?.populationRank) || 0;
    const scoreModel = creditScore?.CreditScoreModel?.symbol || 'CIBILTUSC3';
    
    // Extract employment information
    const occupation = employer?.OccupationCode?.description || '';
    const monthlyIncome = parseFloat(employer?.income) || 0;
    const incomeFrequency = employer?.IncomeFreqIndicator?.description || '';
    
    // Extract address information
    const addressInfo = {
      street: address?.StreetAddress || '',
      city: address?.City || '',
      postal_code: address?.PostalCode || '',
      region: address?.Region || '',
    };
    
    // Extract asset metadata
    const assetId = cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.AssetId || '';
    const referenceKey = creditScore?.Source?.Reference || '';
    
    // Calculate bank-wise breakdowns
    const bankMap = new Map();
    
    // Process trade lines to group by bank
    if (!Array.isArray(tradeLines) || tradeLines.length === 0) {
      console.log('No trade lines found or trade lines is not an array');
      console.log('TradeLines value:', tradeLines);
      console.log('TradeLines type:', typeof tradeLines);
    } else {
      console.log(`Processing ${tradeLines.length} trade lines`);
    }
    
    tradeLines.forEach((tradeLine, index) => {
      console.log(`Processing tradeLine ${index + 1}:`, tradeLine);
      
      // Handle different data structures - try multiple possible paths
      let tradeline = tradeLine.Tradeline || tradeLine.tradeline || tradeLine;
      let bankName = tradeline?.creditorName || tradeline?.creditor_name || 'Unknown Bank';
      let accountType = tradeLine?.accountTypeSymbol || tradeLine?.account_type_symbol || tradeline?.accountTypeSymbol || tradeline?.account_type_symbol;
      let currentBalance = parseFloat(tradeline?.currentBalance || tradeline?.current_balance || 0) || 0;
      let highBalance = parseFloat(tradeline?.highBalance || tradeline?.high_balance || 0) || 0;
      
      console.log(`TradeLine ${index + 1} extracted data:`, {
        bankName,
        accountType,
        currentBalance,
        highBalance,
        tradelineKeys: Object.keys(tradeline || {}),
        tradeLineKeys: Object.keys(tradeLine || {})
      });
      
      if (!bankMap.has(bankName)) {
        bankMap.set(bankName, {
          bank_name: bankName,
          total_liability: 0,
          secured_loans: 0,
          unsecured_loans: 0,
          high_balance: 0,
          high_credit: 0, // High credit for business loans only
          current_balance: 0,
          inquiries_count: 0,
          accounts_count: 0,
          secured_accounts_count: 0,
          unsecured_accounts_count: 0,
          credit_card_accounts_count: 0,
          gold_loan_accounts_count: 0,
        });
      }
      
      const bankData = bankMap.get(bankName);
      
      // Add current balance and high balance for all accounts
      bankData.current_balance += currentBalance;
      bankData.high_balance += highBalance;
      bankData.accounts_count += 1;
      
      // Only include non-credit card and non-gold loan accounts in total liability and high credit
      // Special case: Account type 05 from small finance banks might be business loans
      let shouldIncludeInBankData = false;
      
      if (accountType !== '10' && accountType !== '07') {
        if (accountType === '05') {
          // Check if this might be a business loan disguised as gold loan
          if (bankName.toLowerCase().includes('small') || bankName.toLowerCase().includes('finance') || 
              bankName.toLowerCase().includes('business') || bankName.toLowerCase().includes('loan')) {
            shouldIncludeInBankData = true;
          }
        } else {
          // All other loan types except Credit Cards and Gold Loans
          shouldIncludeInBankData = true;
        }
      }
      
      if (shouldIncludeInBankData) {
        bankData.total_liability += currentBalance;
        bankData.high_credit += highBalance; // Add high balance for business loans
      }
      
      // Classify as secured/unsecured based on account type
      // Account Type Mapping:
      // '01': Home Loan (Secured)
      // '02': Car Loan (Secured) 
      // '03': Business Loan (Secured)
      // '04': Education Loan (Secured)
      // '05': Gold Loan (Excluded from business loans)
      // '06': Unsecured Loan (Unsecured)
      // '07': Gold Loan (Excluded from business loans) - TransUnion mapping
      // '08': Possibly Secured Loan
      // '10': Credit Card (Excluded from business loans)
      // '23': Possibly Secured Loan
      // '24': Possibly Secured Loan
      
      console.log(`  Account Type ${accountType} for ${bankName} - Classifying...`);
      console.log(`  Current Balance: ${currentBalance}, High Balance: ${highBalance}`);
      
      if (accountType === '01' || accountType === '02' || accountType === '03' || accountType === '04' || 
          accountType === '08' || accountType === '23' || accountType === '24') {
        // Secured Loans
        bankData.secured_loans += currentBalance;
        bankData.secured_accounts_count += 1;
        console.log(`  ✅ Classified as SECURED loan - Added ${currentBalance} to secured loans`);
      } else if (accountType === '06') { // Unsecured Loan
        bankData.unsecured_loans += currentBalance;
        bankData.unsecured_accounts_count += 1;
        console.log(`  ✅ Classified as UNSECURED loan - Added ${currentBalance} to unsecured loans`);
      } else if (accountType === '07') { // Gold Loan (07) - TransUnion mapping
        bankData.gold_loan_accounts_count += 1;
        console.log(`  ✅ Classified as GOLD LOAN - Excluded from business loans`);
      } else if (accountType === '10') { // Credit Card
        bankData.credit_card_accounts_count += 1;
        console.log(`  ✅ Classified as CREDIT CARD - Excluded from business loans`);
      } else if (accountType === '05') { // Gold Loan (05) - Alternative mapping
        // Check if this might be a business loan disguised as gold loan
        // NESMALLFIN is a small finance bank that might give business loans
        if (bankName.toLowerCase().includes('small') || bankName.toLowerCase().includes('finance') || 
            bankName.toLowerCase().includes('business') || bankName.toLowerCase().includes('loan')) {
          // Treat as unsecured business loan
          bankData.unsecured_loans += currentBalance;
          bankData.unsecured_accounts_count += 1;
          console.log(`  ✅ Classified as UNSECURED BUSINESS LOAN (Small Finance Bank) - Added ${currentBalance} to unsecured loans`);
        } else {
          bankData.gold_loan_accounts_count += 1;
          console.log(`  ✅ Classified as GOLD LOAN - Excluded from business loans`);
        }
      } else {
        // Unknown account type - treat as other
        console.log(`  ⚠️ Unknown account type: ${accountType} - treating as other`);
      }
      // Note: Personal loans would have a different account type code
    });
    
    // Process inquiries to count by bank
    if (!Array.isArray(inquiries) || inquiries.length === 0) {
      console.log('No inquiries found or inquiries is not an array');
      console.log('Inquiries value:', inquiries);
      console.log('Inquiries type:', typeof inquiries);
    } else {
      console.log(`Processing ${inquiries.length} inquiries`);
    }
    
    inquiries.forEach((inquiry, index) => {
      console.log(`Processing inquiry ${index + 1}:`, inquiry);
      
      // Handle different data structures for inquiries
      let inquiryData = inquiry.Inquiry || inquiry.inquiry || inquiry;
      let bankName = inquiryData?.subscriberName || inquiryData?.subscriber_name || 'Unknown Bank';
      
      console.log(`Inquiry ${index + 1} data:`, {
        bankName,
        inquiryKeys: Object.keys(inquiryData || {}),
        inquiryKeys: Object.keys(inquiry || {})
      });
      
      if (!bankMap.has(bankName)) {
        bankMap.set(bankName, {
          bank_name: bankName,
          total_liability: 0,
          secured_loans: 0,
          unsecured_loans: 0,
          high_balance: 0,
          high_credit: 0, // High credit for business loans only
          current_balance: 0,
          inquiries_count: 0,
          accounts_count: 0,
          secured_accounts_count: 0,
          unsecured_accounts_count: 0,
          credit_card_accounts_count: 0,
          gold_loan_accounts_count: 0,
        });
      }
      
      bankMap.get(bankName).inquiries_count += 1;
    });
    
    const bankWiseLiabilities = Array.from(bankMap.values());
    
    // Calculate inquiry counts by time periods
    const now = new Date();
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
    
    let inquiriesLast1Month = 0;
    let inquiriesLast3Months = 0;
    let inquiriesLast6Months = 0;
    
    inquiries.forEach(inquiry => {
      // Parse inquiry date properly - handle different data structures
      let inquiryData = inquiry.Inquiry || inquiry.inquiry || inquiry;
      let inquiryDateStr = inquiryData?.inquiryDate || inquiryData?.inquiry_date;
      
      if (!inquiryDateStr) {
        console.log('No inquiry date found for inquiry:', inquiry);
        return;
      }
      
      const inquiryDate = new Date(inquiryDateStr.split('+')[0]); // Remove timezone offset
      
      if (inquiryDate >= oneMonthAgo) {
        inquiriesLast1Month++;
      }
      if (inquiryDate >= threeMonthsAgo) {
        inquiriesLast3Months++;
      }
      if (inquiryDate >= sixMonthsAgo) {
        inquiriesLast6Months++;
      }
    });
    
    // Calculate credit analysis fields
    let totalHighCredit = 0;
    let totalLiabilities = 0;
    let hasNPA = false;
    let hasSMA = false;
    let hasWriteOff = false;
    let maxDelay = 0;
    let totalPayments = 0;
    let timelyPayments = 0;
    
    console.log('=== Credit Analysis Debug ===');
    console.log('Total tradelines:', tradeLines.length);
    
    tradeLines.forEach((tradeLine, index) => {
      // Handle different data structures
      let tradeline = tradeLine.Tradeline || tradeLine.tradeline || tradeLine;
      let grantedTrade = tradeline?.GrantedTrade || tradeline?.granted_trade;
      let accountType = tradeLine?.accountTypeSymbol || tradeLine?.account_type_symbol || tradeline?.accountTypeSymbol || tradeline?.account_type_symbol;
      let currentBalance = parseFloat(tradeline?.currentBalance || tradeline?.current_balance || 0) || 0;
      let highBalance = parseFloat(tradeline?.highBalance || tradeline?.high_balance || 0) || 0;
      let bankName = tradeline?.creditorName || tradeline?.creditor_name || 'Unknown';
      
      console.log(`Tradeline ${index + 1}:`);
      console.log(`  Bank: ${bankName}`);
      console.log(`  Account Type: ${accountType}`);
      console.log(`  Current Balance: ${currentBalance}`);
      console.log(`  High Balance: ${highBalance}`);
      console.log(`  Excluded from business loans: ${accountType === '10' || accountType === '05' ? 'YES' : 'NO'}`);
      
      // Include both secured and unsecured loans in high credit and liabilities
      // Include: All loan types except Credit Cards (10) and Gold Loans (05, 07)
      // Special case: Account type 05 from small finance banks might be business loans
      let shouldInclude = false;
      
      if (accountType !== '10' && accountType !== '07') {
        if (accountType === '05') {
          // Check if this might be a business loan disguised as gold loan
          if (bankName.toLowerCase().includes('small') || bankName.toLowerCase().includes('finance') || 
              bankName.toLowerCase().includes('business') || bankName.toLowerCase().includes('loan')) {
            shouldInclude = true;
            console.log(`  ✅ Added to business loans (Small Finance Bank) - High: ${highBalance}, Current: ${currentBalance}`);
          } else {
            console.log(`  ❌ Excluded from business loans (Gold Loan)`);
          }
        } else {
          // All other loan types except Credit Cards and Gold Loans
          shouldInclude = true;
          console.log(`  ✅ Added to business loans - High: ${highBalance}, Current: ${currentBalance}`);
        }
      } else {
        console.log(`  ❌ Excluded from business loans (Credit Card/Gold Loan)`);
      }
      
      if (shouldInclude) {
        totalHighCredit += highBalance;
        totalLiabilities += currentBalance;
      }
      
      // Check for write-offs
      const writeOffAmount = parseFloat(tradeline?.writtenOffAmtTotal || tradeline?.written_off_amt_total || 0);
      if (writeOffAmount > 0) {
        hasWriteOff = true;
      }
      
      // Check payment status for NPA/SMA
      const payStatusHistory = grantedTrade?.PayStatusHistory || grantedTrade?.pay_status_history;
      if (payStatusHistory?.MonthlyPayStatus || payStatusHistory?.monthly_pay_status) {
        const monthlyPayStatus = payStatusHistory.MonthlyPayStatus || payStatusHistory.monthly_pay_status;
        const status = parseInt(monthlyPayStatus?.status || monthlyPayStatus?.status_code || 0);
        if (status > 90) hasNPA = true;
        if (status > 0 && status <= 90) hasSMA = true;
        if (status > maxDelay) maxDelay = status;
        
        totalPayments++;
        if (status === 0) timelyPayments++;
      }
    });
    
    console.log(`Final totals:`);
    console.log(`  Total High Credit (business loans only): ${totalHighCredit}`);
    console.log(`  Total Liabilities (business loans only): ${totalLiabilities}`);
    console.log('=== End Debug ===');
    
    const timelyPaymentPercentage = totalPayments > 0 ? (timelyPayments / totalPayments) * 100 : 100;
    
    // Calculate totals from bank-wise breakdowns
    const totalSecuredLoans = bankWiseLiabilities.reduce((sum, bank) => sum + bank.secured_loans, 0);
    const totalUnsecuredLoans = bankWiseLiabilities.reduce((sum, bank) => sum + bank.unsecured_loans, 0);
    const totalCreditAccountsCount = bankWiseLiabilities.reduce((sum, bank) => sum + bank.accounts_count, 0);
    const totalInquiriesCount = bankWiseLiabilities.reduce((sum, bank) => sum + bank.inquiries_count, 0);
    const totalHighCreditFromBanks = bankWiseLiabilities.reduce((sum, bank) => sum + bank.high_credit, 0);
    const totalLiabilitiesFromBanks = bankWiseLiabilities.reduce((sum, bank) => sum + bank.total_liability, 0);

    console.log('=== Final Calculation Summary ===');
    console.log('Total High Credit (credit analysis):', totalHighCredit);
    console.log('Total Liabilities (credit analysis):', totalLiabilities);
    console.log('Total High Credit (bank-wise):', totalHighCreditFromBanks);
    console.log('Total Liabilities (bank-wise):', totalLiabilitiesFromBanks);
    console.log('Total Secured Loans:', totalSecuredLoans);
    console.log('Total Unsecured Loans:', totalUnsecuredLoans);
    console.log('Total Credit Accounts Count:', totalCreditAccountsCount);
    console.log('Total Inquiries Count:', totalInquiriesCount);
    console.log('=== End Summary ===');

    return {
      // CIBIL Score Information
      cibil_score: cibilScore,
      population_rank: populationRank,
      score_model: scoreModel,
      
      // Employment Information
      occupation: occupation,
      monthly_income: monthlyIncome,
      income_frequency: incomeFrequency,
      
      // Address Information
      address: addressInfo,
      
      // Asset Metadata
      asset_id: assetId,
      reference_key: referenceKey,
      bureau: 'CIBIL',
      report_date: new Date(),
      
      // Bank-wise breakdowns
      bank_wise_liabilities: bankWiseLiabilities,
      
      // Credit analysis fields (excluding credit cards and gold loans)
      bounces_last_3_months: 0, // Would need payment history analysis
      bounces_last_6_months: 0,
      bounces_last_12_months: 0,
      inquiries_last_1_month: inquiriesLast1Month,
      inquiries_last_3_months: inquiriesLast3Months,
      inquiries_last_6_months: inquiriesLast6Months,
      npa_tagging: hasNPA ? 'YES' : 'NO',
      sma_tagging: hasSMA ? 'YES' : 'NO',
      write_off_tagging_last_12_months: hasWriteOff ? 'YES' : 'NO',
      high_credit_all_loans: totalHighCreditFromBanks, // Only business loans (excluding credit cards and gold loans)
      total_liabilities: totalLiabilitiesFromBanks, // Total current balance of business loans
      total_secured_loans: totalSecuredLoans, // Total secured loan amounts
      total_unsecured_loans: totalUnsecuredLoans, // Total unsecured loan amounts
      credit_accounts_count: totalCreditAccountsCount, // Total number of credit accounts
      inquiries_count: totalInquiriesCount, // Total number of inquiries
      maximum_delay_emi_payment: maxDelay,
      timely_emi_payment_percentage: timelyPaymentPercentage,
    };
  } catch (error) {
    console.error('Error calculating CIBIL analysis:', error);
    return {
      // CIBIL Score Information (defaults)
      cibil_score: 0,
      population_rank: 0,
      score_model: 'CIBILTUSC3',
      
      // Employment Information (defaults)
      occupation: '',
      monthly_income: 0,
      income_frequency: '',
      
      // Address Information (defaults)
      address: {
        street: '',
        city: '',
        postal_code: '',
        region: '',
      },
      
      // Asset Metadata (defaults)
      asset_id: '',
      reference_key: '',
      bureau: 'CIBIL',
      report_date: new Date(),
      
      // Bank-wise breakdowns
      bank_wise_liabilities: [],
      bounces_last_3_months: 0,
      bounces_last_6_months: 0,
      bounces_last_12_months: 0,
      inquiries_last_1_month: 0,
      inquiries_last_3_months: 0,
      inquiries_last_6_months: 0,
      npa_tagging: 'NO',
      sma_tagging: 'NO',
      write_off_tagging_last_12_months: 'NO',
      high_credit_all_loans: 0,
      total_liabilities: 0,
      total_secured_loans: 0,
      total_unsecured_loans: 0,
      credit_accounts_count: 0,
      inquiries_count: 0,
      maximum_delay_emi_payment: 0,
      timely_emi_payment_percentage: 100,
    };
  }
}; 