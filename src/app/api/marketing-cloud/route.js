import { NextResponse } from 'next/server';

// Helper function to get or create deterministic lead_id from backend
// This ensures one phone number always maps to one lead_id (prevents duplicates)
async function getLeadIdFromBackend(mobileNumber) {
  try {
    // Normalize phone number (remove +91 prefix if present)
    const normalizedPhone = mobileNumber.replace(/^\+91/, '').replace(/\s+/g, '').trim();
    



    // console.log('=== LEAD ID GENERATION START ===');
    // console.log('📞 Normalized phone number:', normalizedPhone);
    
    // Get backend URL from environment variables
    // In production, set NEXT_PUBLIC_BACKEND_URL or BACKEND_URL environment variable
    const backendUrl = process.env.BACKEND_URL || 
                       process.env.NEXT_PUBLIC_BACKEND_URL || 
                       (process.env.NODE_ENV === 'production' 
                         ? 'https://ambit-finserv-backend.vercel.app' 
                         : 'http://localhost:8000');
    
    console.log('🔗 Backend URL:', backendUrl);
    console.log('📡 Calling backend API: /api/v1/loanApplications/getLeadIdByPhone');
    
    const response = await fetch(`${backendUrl}/api/v1/loanApplications/getLeadIdByPhone`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mobile_number: normalizedPhone,
      }),
    });







    console.log('📥 Backend API response status:', response.status);

    if (response.ok) {
      const data = await response.json();
@@ -41,15 +50,15 @@ async function getLeadIdFromBackend(mobileNumber) {
      return data.lead_id;
    } else {
      const errorText = await response.text();
      console.error('❌ Backend API error response:', response.status);
      console.error('❌ Error details:', errorText);
      // console.log('=== LEAD ID GENERATION FAILED ===');
      throw new Error(`Backend API returned ${response.status}: ${errorText}`);
    }
  } catch (error) {
    console.error('❌ CRITICAL ERROR: Failed to get lead_id from backend');
    console.error('❌ Error message:', error.message);
    console.error('❌ Error stack:', error.stack);
    // console.log('=== LEAD ID GENERATION ERROR ===');
    throw error; // Re-throw to prevent sending data without lead_id
  }
@@ -68,7 +77,7 @@ export async function POST(request) {

    if (!formData) {
      return NextResponse.json(
        { success: false, error: 'Form data is required' },
        { status: 400 }
      );
    }
@@ -106,25 +115,28 @@ export async function POST(request) {
      finalFirstName = firstName;
      finalLastName = lastName;
    } else if (first_name) {
      const nameParts = first_name.trim().split(' ');
      finalFirstName = nameParts[0] || '';
      finalLastName = nameParts.slice(1).join(' ') || '';
    } else {
      finalFirstName = '';
      finalLastName = '';
    }

    // Validate required fields
    if (!finalFirstName || !email || !mobile_number) {
      console.error('Missing required fields:', {
        firstName: finalFirstName,
        lastName: finalLastName,
        email: email,
        mobile_number: mobile_number,
        originalData: formData
      });
      return NextResponse.json(
        { success: false, error: 'Missing required fields: firstName, email, mobile_number' },



        { status: 400 }
      );
    }
@@ -134,8 +146,10 @@ export async function POST(request) {
      clientId: "kgu1aolnkua7bc8owxjsfm3q",
      clientSecret: "BWxwXblOXFxNnInQbxxuOsph",
      accountId: "542000870",
      authUrl: "https://mcdbs97s7cvnmmfhv5knp640-4t8.auth.marketingcloudapis.com/v2/token",
      dataExtensionUrl: "https://mcdbs97s7cvnmmfhv5knp640-4t8.rest.marketingcloudapis.com/hub/v1/dataevents/key:Nudge_Pool_Journey_DE/rowset",


    };

    // Step 1: Authenticate with Marketing Cloud
@@ -144,9 +158,9 @@ export async function POST(request) {
    // console.log('🔗 Auth URL:', MARKETING_CLOUD_CONFIG.authUrl);

    const authResponse = await fetch(MARKETING_CLOUD_CONFIG.authUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        grant_type: "client_credentials",
@@ -160,11 +174,13 @@ export async function POST(request) {

    if (!authResponse.ok) {
      const errorText = await authResponse.text();
      console.error('❌ Marketing Cloud authentication failed');
      console.error('❌ Status:', authResponse.status);
      console.error('❌ Error:', errorText);
      // console.log('=== MARKETING CLOUD AUTHENTICATION FAILED ===');
      throw new Error(`Authentication failed: ${authResponse.status} - ${errorText}`);


    }

    const authData = await authResponse.json();
@@ -173,185 +189,203 @@ export async function POST(request) {
    // console.log('=== MARKETING CLOUD AUTHENTICATION SUCCESS ===');

    if (!authData.access_token) {
      console.error('❌ CRITICAL: No access token received from Marketing Cloud');
      throw new Error('No access token received from Marketing Cloud');


    }

    // Step 2: Get or create deterministic lead_id - CRITICAL: No data sent without lead_id
    // Priority: 1. Use provided lead_id, 2. Get/create from backend (deterministic - ensures no duplicates)
    // IMPORTANT: We NEVER send data to Marketing Cloud without a valid lead_id
    
    // console.log('=== LEAD ID VALIDATION START ===');
    // console.log('🔍 Checking for lead_id in request...');
    // console.log('📋 Provided lead_id:', lead_id || 'NOT PROVIDED');
    // console.log('📞 Mobile number:', mobile_number);
    
    let leadId = lead_id;
    let leadIdSource = 'from frontend';
    
    // If lead_id not provided, MUST get it from backend (deterministic generation)
    if (!leadId) {
      if (!mobile_number) {
        console.error('❌ CRITICAL: Cannot generate lead_id - mobile_number is missing');


        // console.log('=== LEAD ID VALIDATION FAILED ===');
        return NextResponse.json(
          { 
            success: false, 
            error: 'Cannot proceed: mobile_number is required to generate lead_id' 

          },
          { status: 400 }
        );
      }
      
      // console.log('⚠️  Lead_ID not provided - fetching/generating deterministic lead_id from backend');
      // console.log('🔄 This ensures one phone number = one lead_id (prevents duplicates)');
      
      try {
        leadId = await getLeadIdFromBackend(mobile_number);
        leadIdSource = 'from backend (deterministic)';
        
        if (!leadId) {
          throw new Error('Backend returned null lead_id');
        }
      } catch (error) {
        console.error('❌ CRITICAL ERROR: Failed to get/create lead_id from backend');
        console.error('❌ Error:', error.message);


        // console.log('🛑 BLOCKING: Cannot send data to Marketing Cloud without lead_id');
        // console.log('=== LEAD ID VALIDATION FAILED ===');
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to generate lead_id. Cannot send data to Marketing Cloud without lead_id.',
            details: error.message 

          },
          { status: 500 }
        );
      }
    }
    
    // Final validation: Ensure we have a valid lead_id before proceeding
    if (!leadId || leadId.trim() === '') {
      // console.error('❌ CRITICAL: Lead_ID is empty or invalid');
      // console.log('🛑 BLOCKING: Cannot send data to Marketing Cloud without valid lead_id');
      // console.log('=== LEAD ID VALIDATION FAILED ===');
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid lead_id. Cannot send data to Marketing Cloud.' 
        },
        { status: 400 }
      );
    }
    
    // console.log('✅ Lead_ID validated successfully');
    // console.log('🆔 Lead_ID value:', leadId);
    // console.log('📍 Lead_ID source:', leadIdSource);
    // console.log('✅ Proceeding to Marketing Cloud integration...');
    // console.log('=== LEAD ID VALIDATION SUCCESS ===');
    
    // Log All_Docs_Collected value for debugging
    // console.log('All_Docs_Collected value from formData:', All_Docs_Collected);
    
    // Helper function to format date as YYYY-MM-DD
    const formatDateYYYYMMDD = (dateString) => {
      if (!dateString) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      }
      const date = new Date(dateString);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    // Helper function to format date as DD-MM-YYYY
    const formatDateDDMMYYYY = (dateString) => {
      if (!dateString) return new Date().toLocaleDateString('en-GB');
      const date = new Date(dateString);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    };
    
    // Helper function to format time as 24-hour format
    const formatTime24Hour = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      return `${hours}:${minutes}:${seconds}`;
    };
    
    // Format Date_of_Birth as DD-MM-YYYY
    const formattedDOB = formatDateDDMMYYYY(dob);
    
    // Get current date formatted as DD-MM-YYYY
    const currentDate = formatDateDDMMYYYY(new Date().toISOString());
    
    // Get current time in 24-hour format
    const currentTime = formatTime24Hour();
    
    // Format eligibility date (30 days from now) as DD-MM-YYYY
    const eligibilityDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const formattedEligibilityDate = formatDateDDMMYYYY(eligibilityDate.toISOString());
    


    // Format next communication date (9 days from now) as DD-MM-YYYY
    const nextCommDate = new Date(Date.now() + 9 * 24 * 60 * 60 * 1000);
    const formattedNextCommDate = formatDateDDMMYYYY(nextCommDate.toISOString());
    


    // Step 3: Prepare data extension payload
    const dataExtensionPayload = [
      {
        "keys": {
          "Lead_ID": leadId
        },
        "values": {
          "FirstName": finalFirstName,
          "LastName": finalLastName,
          "Date_of_Birth": formatDateYYYYMMDD(dob),
          "Mobile_Number": mobile_number, // Keep +91 prefix for Marketing Cloud
          "OTP": otp || "",
          "Email": email,
          "Pincode": pin_code || "",
          "City_Name": city_name || "",
          "State_Name": state_name || "",
          "Loan_Amount": loan_amount || "",
          "Constitution": constitution || "",
          "Ownership_Proof": ownership_proof || "",
          "Number_of_Years_in_Business": number_of_years_in_business || "",
          "Annual_Business_Turnover": business_annual_turnover || "",
          "Business_Registered_On_the_GST_Portal": is_gst_registered || "",
          "Pool_Tagging": "Business Loan",
          "Contactability": "Contactable",
          "Consent_Cibil_Comm_Check": "Yes",
          "UTM_Source": utm_source || "",
          "UTM_Medium": utm_medium || "",
          "UTM_Campaign": utm_campaign || "",
          "Time": new Date().toTimeString().split(' ')[0],
          "Date": formatDateYYYYMMDD(new Date().toISOString()),
          "Existing_Client": "No",
          "DNC_Registered": "No",
          "All_Docs_Collected": All_Docs_Collected || "No", // Use passed value or default to "No"
          "Stop_Nurture_Pool_Sequence": "No",
          "Eligibility_Date": new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
          "Lead_Stage": "Nurture Pool",
          "Product": "Secured Business Loan",
          "Urgency": "Hot",
          "Last_Communication_Date": new Date().toISOString(),
          "Next_Communication_Date": new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(), // 9 days from now
          "Last_Communication_Channel": "Email",
          "Communication_Sequence": "Nurture Pool",
          "Lead_Tagging": "Credit Reject",
          "Local": "IN",
          "Token_ID": Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
          "Eligibility": "Pending" // This will be "No" as requested
        }
      }






    ];

    // console.log('=== MARKETING CLOUD DATA PREPARATION ===');
@@ -367,12 +401,12 @@ export async function POST(request) {
    // console.log('🔗 Endpoint:', MARKETING_CLOUD_CONFIG.dataExtensionUrl);
    // console.log('🆔 Lead_ID being sent:', leadId);
    // console.log('✅ Access token available:', !!authData.access_token);
    
    const apiResponse = await fetch(MARKETING_CLOUD_CONFIG.dataExtensionUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authData.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataExtensionPayload),
    });
@@ -386,7 +420,9 @@ export async function POST(request) {
      // console.error('❌ Status:', apiResponse.status);
      // console.error('❌ Error details:', errorText);
      // console.log('=== MARKETING CLOUD SEND FAILED ===');
      throw new Error(`Marketing Cloud API failed: ${apiResponse.status} - ${errorText}`);


    }

    const apiData = await apiResponse.json();
@@ -398,23 +434,22 @@ export async function POST(request) {

    return NextResponse.json({
      success: true,
      message: 'Data sent to Marketing Cloud successfully',
      leadId: leadId,
      timestamp: new Date().toISOString(),
      marketingCloudResponse: apiData
    });

  } catch (error) {
    console.error('=== MARKETING CLOUD API ERROR ===');
    console.error('❌ Error occurred:', error.message);
    console.error('❌ Error stack:', error.stack);
    console.error('❌ Full error object:', error);
    console.log('=== END ERROR LOG ===');
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to send data to Marketing Cloud',
        details: error.message 
      },
      { status: 500 }
    );
@@ -424,9 +459,9 @@ export async function POST(request) {
export async function OPTIONS() {
  return new NextResponse(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
