// Debug utility for CIBIL data structure analysis
export const debugCibilData = (cibilData) => {
  console.log('=== CIBIL DEBUG UTILITY ===');
  
  // Check if data exists
  if (!cibilData) {
    console.log('❌ No cibilData provided');
    return;
  }
  
  console.log('✅ cibilData exists');
  console.log('cibilData keys:', Object.keys(cibilData));
  
  // Check primary path
  const primaryPath = cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport;
  console.log('Primary path result:', !!primaryPath);
  
  if (primaryPath) {
    console.log('✅ Primary path successful');
    console.log('TrueLinkCreditReport keys:', Object.keys(primaryPath));
    
    // Check trade lines
    const tradeLines = primaryPath?.TradeLinePartition;
    console.log('TradeLinePartition exists:', !!tradeLines);
    console.log('TradeLinePartition type:', typeof tradeLines);
    console.log('TradeLinePartition is array:', Array.isArray(tradeLines));
    
    if (Array.isArray(tradeLines) && tradeLines.length > 0) {
      console.log('✅ Trade lines found:', tradeLines.length);
      console.log('First trade line:', tradeLines[0]);
      
      // Check first trade line structure
      const firstTradeLine = tradeLines[0];
      console.log('First trade line keys:', Object.keys(firstTradeLine));
      
      if (firstTradeLine.Tradeline) {
        console.log('✅ Tradeline found in first trade line');
        console.log('Tradeline keys:', Object.keys(firstTradeLine.Tradeline));
        console.log('Creditor name:', firstTradeLine.Tradeline.creditorName);
        console.log('Current balance:', firstTradeLine.Tradeline.currentBalance);
        console.log('High balance:', firstTradeLine.Tradeline.highBalance);
      } else {
        console.log('❌ No Tradeline found in first trade line');
        console.log('Available keys:', Object.keys(firstTradeLine));
      }
    } else {
      console.log('❌ No trade lines found or not an array');
    }
    
    // Check inquiries
    const inquiries = primaryPath?.InquiryPartition;
    console.log('InquiryPartition exists:', !!inquiries);
    console.log('InquiryPartition type:', typeof inquiries);
    console.log('InquiryPartition is array:', Array.isArray(inquiries));
    
    if (Array.isArray(inquiries) && inquiries.length > 0) {
      console.log('✅ Inquiries found:', inquiries.length);
      console.log('First inquiry:', inquiries[0]);
    } else {
      console.log('❌ No inquiries found or not an array');
    }
  } else {
    console.log('❌ Primary path failed, checking alternatives...');
    
    // Check alternative paths
    const alt1 = cibilData?.data?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport;
    const alt2 = cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.TrueLinkCreditReport;
    const alt3 = cibilData?.TrueLinkCreditReport;
    const alt4 = cibilData?.data?.TrueLinkCreditReport;
    
    console.log('Alternative 1 (data.GetCustomerAssetsResponse...):', !!alt1);
    console.log('Alternative 2 (GetCustomerAssetsResponse...):', !!alt2);
    console.log('Alternative 3 (TrueLinkCreditReport):', !!alt3);
    console.log('Alternative 4 (data.TrueLinkCreditReport):', !!alt4);
    
    if (alt1) console.log('✅ Alternative 1 successful');
    if (alt2) console.log('✅ Alternative 2 successful');
    if (alt3) console.log('✅ Alternative 3 successful');
    if (alt4) console.log('✅ Alternative 4 successful');
  }
  
  console.log('=== END CIBIL DEBUG ===');
};
