# Frontend OTP Cleanup - Strict Backend-Only Policy

## Status: IN PROGRESS

All OTP logic has been removed/refactored from frontend. ONLY backend handles:
- OTP generation (6-digit random)
- SMS gateway dispatch
- Rate limiting (3 requests/hour per phone)
- Wrong attempt tracking (5 attempts = 10 min block)
- Expiration checking (5 minutes TTL)

## Changes Made

### ✅ COMPLETED

1. **src/components/Footer/index.js**
   - Removed OTP generation logic
   - Removed direct SMS gateway calls
   - Updated to use backend `requestOtp()` from otpService.js
   - Updated to use backend `verifyOtp()` for verification
   - Status: FULLY REFACTORED

2. **src/app/api/otp/** (Entire directory)
   - DELETED: /request/route.js (was generating OTP on frontend)
   - DELETED: /verify/route.js (was verifying OTP on frontend)
   - Reason: Backend handles ALL OTP logic

3. **src/app/(client)/topup-loan/page.js**
   - Removed `/api/otp/request` fetch calls
   - Removed `/api/otp/verify` fetch calls
   - Updated to use backend OTP service
   - Status: FULLY REFACTORED

### ⏳ TODO - Test Files with OTP Generation

These test files still have OTP generation and must be fixed:

1. **src/app/(client)/test/apply/business-loan/a/secured-buiness-loan.js**
   - Lines 606-608: OTP generation
   - Lines 624-626: OTP generation (duplicate pattern)
   - Lines ~659: Frontend OTP comparison (enteredOtp == otp)

2. **src/app/(client)/test/apply/parivahan/used-commercial-vehicle-loan/usedCommercialLoan.js**
   - Lines 416-419: OTP generation
   - Lines ~444: Frontend OTP comparison

3. **src/app/(client)/test/apply/unsecured-business-loan/loan.js**
   - Lines 626-629: OTP generation
   - Similar pattern to other test files

## Pattern to Replace

### OLD (Frontend does OTP):
```javascript
const generatedOtp = Math.floor(1000 + Math.random() * 9000);
setOtp(generatedOtp);
const url = `https://http.myvfirst.com/smpp/sendsms?...${generatedOtp}...`;
axios.get(url).then(() => setOtpSent(true));
// Later:
if (enteredOtp == otp) { // Frontend comparison!
  // verify
}
```

### NEW (Backend does all OTP):
```javascript
import { requestOtp, verifyOtp } from "@/src/services/otpService";

// Request OTP from backend
const result = await requestOtp(phoneNumber, "context");
setOtpToken(result.token);

// Verify OTP with backend
const verified = await verifyOtp(otpToken, userEnteredOtp, phoneNumber, "context");
if (verified.success) {
  // proceed
}
```

## Backend OTP Service Structure

**File:** src/services/otpService.js

```javascript
// Function 1: Request OTP
export async function requestOtp(phoneNumber, context = 'public')
// Returns: { token, encryptedToken, expiresIn, cooldown, success }
// Backend handles: generation, encryption, SMS dispatch, rate limiting

// Function 2: Verify OTP
export async function verifyOtp(token, otp, phoneNumber, context)
// Returns: { verified, verificationToken, success }
// Backend handles: hash verification, attempt tracking, blocking
```

## Frontend Encryption Utility

**File:** src/utils/otpEncryption.js

- `encryptData(data)`: AES-256-GCM encryption for transmission
- `decryptData(encryptedData)`: Decrypt backend responses
- NO OTP logic - ONLY encryption/decryption

## Key Files (No Changes Needed)

✅ src/services/otpService.js
- Only calls backend endpoints
- Only encrypts/decrypts data
- No OTP generation/verification logic

✅ src/utils/otpEncryption.js
- Only encryption/decryption utilities
- No OTP logic

## Testing Checklist

After cleanup:
- [ ] Test OTP request with invalid phone (should fail with 400)
- [ ] Test OTP request (should succeed, return token)
- [ ] Test rate limiting: 3 requests within 1 hour (4th should fail with 429)
- [ ] Test OTP verification with wrong OTP (attempt counter)
- [ ] Test 5 wrong attempts = 10 minute block
- [ ] Test OTP expiration after 5 minutes
- [ ] Verify SMS received on phone
- [ ] Verify encryption/decryption working end-to-end

## Notes

- All OTP logic is NOW backend-only
- Frontend is strictly a presentation/encryption layer
- Backend enforces all security: rate limiting, attempt tracking, expiration
- Frontend cannot bypass any OTP security measures
