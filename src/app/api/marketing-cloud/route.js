import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { formData } = body;

    if (!formData) {
      return NextResponse.json(
        { success: false, error: 'Form data is required' },
        { status: 400 }
      );
    }

    // Extract required fields
    const {
      firstName,
      lastName,
      email,
      mobile_number,
      loan_amount,
      constitution,
      number_of_years_in_business,
      business_annual_turnover,
      is_gst_registered,
      eligibility = "No",
      utm_source,
      utm_medium,
      utm_campaign,
      otp,
      ...otherFields
    } = formData;

    // Validate required fields
    if (!firstName || !lastName || !email || !mobile_number) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Marketing Cloud API configuration
    const MARKETING_CLOUD_CONFIG = {
      // These should be environment variables in production
      clientId: process.env.MARKETING_CLOUD_CLIENT_ID || 'your_client_id',
      clientSecret: process.env.MARKETING_CLOUD_CLIENT_SECRET || 'your_client_secret',
      authUrl: process.env.MARKETING_CLOUD_AUTH_URL || 'https://auth.exacttargetapis.com/v1/requestToken',
      apiUrl: process.env.MARKETING_CLOUD_API_URL || 'https://www.exacttargetapis.com/messaging/v1/messageDefinitionSends/key:your_key/send',
      listId: process.env.MARKETING_CLOUD_LIST_ID || 'your_list_id',
    };

    // Prepare Marketing Cloud payload
    const marketingCloudPayload = {
      To: {
        Address: email,
        SubscriberKey: email,
        ContactAttributes: {
          SubscriberAttributes: {
            FirstName: firstName,
            LastName: lastName,
            Phone: mobile_number,
            LoanAmount: loan_amount || '',
            Constitution: constitution || '',
            YearsInBusiness: number_of_years_in_business || '',
            AnnualTurnover: business_annual_turnover || '',
            GSTRegistered: is_gst_registered || '',
            Eligibility: eligibility,
            UTMSource: utm_source || '',
            UTMMedium: utm_medium || '',
            UTMCampaign: utm_campaign || '',
            OTP: otp || '',
            FormType: 'Secured Business Loan',
            SubmissionDate: new Date().toISOString(),
            ...otherFields
          }
        }
      },
      From: {
        Address: process.env.MARKETING_CLOUD_FROM_EMAIL || 'noreply@ambit.co',
        Name: 'Ambit Finvest'
      },
      Subject: 'Thank you for your loan application - Ambit Finvest'
    };

    // For now, we'll simulate the API call since we don't have the actual credentials
    // In production, you would make the actual Marketing Cloud API call here
    
    console.log('Marketing Cloud API Payload:', JSON.stringify(marketingCloudPayload, null, 2));
    
    // Simulate API response
    const simulatedResponse = {
      success: true,
      message: 'Data sent to Marketing Cloud successfully',
      subscriberKey: email,
      timestamp: new Date().toISOString()
    };

    // In production, replace this with actual Marketing Cloud API call:
    /*
    const authResponse = await fetch(MARKETING_CLOUD_CONFIG.authUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        clientId: MARKETING_CLOUD_CONFIG.clientId,
        clientSecret: MARKETING_CLOUD_CONFIG.clientSecret,
      }),
    });

    const authData = await authResponse.json();
    
    if (!authData.accessToken) {
      throw new Error('Failed to authenticate with Marketing Cloud');
    }

    const apiResponse = await fetch(MARKETING_CLOUD_CONFIG.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authData.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(marketingCloudPayload),
    });

    const apiData = await apiResponse.json();
    */

    return NextResponse.json(simulatedResponse);

  } catch (error) {
    console.error('Marketing Cloud API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to send data to Marketing Cloud',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
