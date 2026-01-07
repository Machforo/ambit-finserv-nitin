/**
 * OTP API Service - Frontend wrapper for backend OTP endpoints
 * Handles encryption/decryption and API communication with backend
 */

import {
  encryptData,
  decryptData,
  hashPhoneNumber,
  hashOTP,
} from "../utils/otpEncryption";
import { apiBaseUrl } from "../apis/urls";
import React from "react";

// ============ CONFIGURATION ============
const BACKEND_BASE_URL = `${apiBaseUrl}/api/v1`; // Dynamically use configured API base URL
const OTP_REQUEST_ENDPOINT = "/otp/request";
const OTP_VERIFY_ENDPOINT = "/otp/verify";

// Log configuration on service load
if (typeof window !== "undefined") {
  // console.log('📱 OTP Service Initialized');
  // console.log('   Backend URL:', BACKEND_BASE_URL);
  // console.log('   Request Endpoint:', OTP_REQUEST_ENDPOINT);
  // console.log('   Verify Endpoint:', OTP_VERIFY_ENDPOINT);
}

/**
 * Request OTP from backend
 * @param {string} phoneNumber - 10-digit phone number
 * @param {string} context - Context for OTP (default: 'public')
 * @returns {Promise<{token: string, expiresIn: number, cooldown: number}>}
 */
export async function requestOtp(phoneNumber, context = "public") {
  try {
    // console.group('🔵 [OTP REQUEST START]');
    // console.log('Step 1: Input Validation');
    // console.log('   Phone Number:', phoneNumber);
    // console.log('   Context:', context);

    // Validate phone number
    const normalizedPhone = phoneNumber
      .replace(/^\+91/, "")
      .replace(/\s+/g, "")
      .trim();
    // console.log('   Normalized Phone:', normalizedPhone);

    if (!/^\d{10}$/.test(normalizedPhone)) {
      console.error("   ❌ Invalid phone format");
      console.groupEnd();
      throw new Error("Invalid phone number. Must be 10 digits.");
    }

    // console.log('Step 2: Hashing Phone Number');
    const phoneHash = await hashPhoneNumber(normalizedPhone);
    // console.log('   Phone Hash:', phoneHash.substring(0, 20) + '...');

    // console.log('Step 3: Encrypting Phone Number');
    const encryptedPhone = await encryptData({ phone: normalizedPhone });
    // console.log('   Encrypted Phone Keys:', Object.keys(encryptedPhone));

    const requestPayload = {
      phoneHash,
      encryptedPhone,
      context,
    };

    // console.log('Step 4: Preparing Request');
    // console.log('   Endpoint:', BACKEND_BASE_URL + OTP_REQUEST_ENDPOINT);
    // console.log('   Method: POST');
    // console.log('   Payload Keys:', Object.keys(requestPayload));

    // console.log('Step 5: Sending Request to Backend');
    const response = await fetch(`${BACKEND_BASE_URL}${OTP_REQUEST_ENDPOINT}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestPayload),
    });

    // console.log('Step 6: Response Received');
    console.log("   Status:", response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("   ❌ Error Response:", errorData);
      const error = new Error(
        errorData.message || `Failed to request OTP: ${response.status}`
      );
      error.status = response.status;
      error.retryAfter = errorData.retryAfter;
      console.groupEnd();
      throw error;
    }

    const data = await response.json();
    // console.log('Step 7: Success Response');
    // console.log('   Token:', data.token ? data.token.substring(0, 20) + '...' : 'N/A');
    // console.log('   Expires In:', data.expiresIn, 'ms');
    // console.log('   Cooldown:', data.cooldown, 'ms');

    console.log("✅ OTP Requested Successfully");
    console.groupEnd();

    return {
      token: data.token,
      encryptedToken: data.encryptedToken,
      expiresIn: data.expiresIn,
      cooldown: data.cooldown,
      success: data.success,
    };
  } catch (error) {
    console.error("   ❌ Exception:", error.message);
    console.groupEnd();
    throw new Error(`OTP Request Error: ${error.message}`);
  }
}

/**
 * Verify OTP with backend
 * @param {string} token - Token received from requestOtp
 * @param {string} otp - 6-digit OTP entered by user
 * @param {string} phoneNumber - Phone number (optional, for validation)
 * @param {string} context - Context for OTP (default: 'public')
 * @returns {Promise<{verified: boolean, verificationToken: object}>}
 */
export async function verifyOtp(
  token,
  otp,
  phoneNumber = null,
  context = "public"
) {
  try {
    // console.group('🔵 [OTP VERIFY START]');
    // console.log('Step 1: Input Validation');
    // console.log('   Token:', token ? token.substring(0, 20) + '...' : 'MISSING');
    // console.log('   OTP:', otp ? '****' + otp.substring(4) : 'MISSING');
    // console.log('   Phone Number:', phoneNumber || 'N/A');
    // console.log('   Context:', context);

    // Validate OTP format
    if (!/^\d{6}$/.test(otp)) {
      console.error("   ❌ Invalid OTP format (not 6 digits)");
      console.groupEnd();
      throw new Error("OTP must be 6 digits.");
    }

    // console.log('Step 2: Hashing OTP');
    const otpHash = await hashOTP(otp, token);
    // console.log('   OTP Hash:', otpHash.substring(0, 20) + '...');

    let phoneHash = null;
    if (phoneNumber) {
      // console.log('Step 3: Hashing Phone Number');
      const normalizedPhone = phoneNumber
        .replace(/^\+91/, "")
        .replace(/\s+/g, "")
        .trim();
      phoneHash = await hashPhoneNumber(normalizedPhone);
      // console.log('   Phone Hash:', phoneHash.substring(0, 20) + '...');
    }

    const requestPayload = {
      token,
      otpHash,
      context,
    };
    if (phoneHash) requestPayload.phoneHash = phoneHash;

    // console.log('Step 4: Preparing Request');
    // console.log('   Endpoint:', BACKEND_BASE_URL + OTP_VERIFY_ENDPOINT);
    // console.log('   Method: POST');
    // console.log('   Payload Keys:', Object.keys(requestPayload));

    // console.log('Step 5: Sending Request to Backend');
    const response = await fetch(`${BACKEND_BASE_URL}${OTP_VERIFY_ENDPOINT}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestPayload),
    });

    // console.log('Step 6: Response Received');
    console.log("   Status:", response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.warn("   ⚠️ Verification Failed");
      console.log("   Error:", errorData.message);
      console.log("   Attempts Remaining:", errorData.attemptsRemaining);
      console.log("   Retry After:", errorData.retryAfter, "seconds");

      const error = new Error(
        errorData.message || `Failed to verify OTP: ${response.status}`
      );
      error.status = response.status;
      error.attemptsRemaining = errorData.attemptsRemaining;
      error.retryAfter = errorData.retryAfter;
      console.groupEnd();
      throw error;
    }

    const data = await response.json();
    // console.log('Step 7: Success Response');
    // console.log('   Verified:', data.verified || data.success);
    console.log("✅ OTP Verified Successfully");
    console.groupEnd();

    // Decrypt verification token if present
    let decryptedVerificationData = null;
    if (data.verificationToken) {
      try {
        decryptedVerificationData = await decryptData(data.verificationToken);
      } catch (decryptError) {
        console.warn("⚠️ Failed to decrypt verification token:", decryptError);
      }
    }

    return {
      verified: data.verified || data.success,
      verificationToken: data.verificationToken,
      decryptedVerificationData,
      success: data.success,
    };
  } catch (error) {
    console.error("   ❌ Exception:", error.message);
    console.groupEnd();
    throw error;
  }
}

/**
 * Hook for managing OTP flow in React components
 * Usage: const { requestOtpHandler, verifyOtpHandler, loading, error } = useOtp();
 */
export function useOtp() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [token, setToken] = React.useState(null);
  const [expiresIn, setExpiresIn] = React.useState(null);
  const [cooldown, setCooldown] = React.useState(0);
  const [attemptsRemaining, setAttemptsRemaining] = React.useState(null);
  const [retryAfter, setRetryAfter] = React.useState(null);

  const requestOtpHandler = async (phoneNumber, context = "public") => {
    try {
      console.log("🟡 useOtp.requestOtpHandler: Starting OTP request");
      setLoading(true);
      setError(null);
      setRetryAfter(null);

      const result = await requestOtp(phoneNumber, context);
      console.log("🟢 useOtp.requestOtpHandler: OTP request successful");
      setToken(result.token);
      setExpiresIn(result.expiresIn);
      setCooldown(result.cooldown);
      setAttemptsRemaining(null);

      return result;
    } catch (err) {
      console.error("🔴 useOtp.requestOtpHandler: Error -", err.message);
      setError(err.message);
      setRetryAfter(err.retryAfter || null);
      setAttemptsRemaining(null);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtpHandler = async (
    otp,
    phoneNumber = null,
    context = "public"
  ) => {
    try {
      console.log("🟡 useOtp.verifyOtpHandler: Starting OTP verification");
      setLoading(true);
      setError(null);

      if (!token) {
        console.error("🔴 useOtp.verifyOtpHandler: No token available");
        throw new Error("OTP not requested yet. Please request OTP first.");
      }

      const result = await verifyOtp(token, otp, phoneNumber, context);
      console.log("🟢 useOtp.verifyOtpHandler: OTP verification successful");
      setAttemptsRemaining(null);
      setRetryAfter(null);
      return result;
    } catch (err) {
      console.error("🔴 useOtp.verifyOtpHandler: Error -", err.message);
      console.log("   Attempts Remaining:", err.attemptsRemaining);
      console.log("   Retry After:", err.retryAfter, "seconds");
      setError(err.message);
      setAttemptsRemaining(err.attemptsRemaining || null);
      setRetryAfter(err.retryAfter || null);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    requestOtpHandler,
    verifyOtpHandler,
    loading,
    error,
    token,
    expiresIn,
    cooldown,
    attemptsRemaining,
    retryAfter,
  };
}
