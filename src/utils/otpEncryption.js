/**
 * OTP Encryption Utility for Frontend
 * Uses Web Crypto API for AES-GCM encryption
 * Compatible with backend PBKDF2 key derivation
 */

const SECRET_KEY = process.env.NEXT_PUBLIC_OTP_SECRET_KEY || 'ambit-otp-secret-key-change-in-production';

/**
 * Derive a key from the secret using PBKDF2 (matching backend implementation)
 * Backend: crypto.pbkdf2Sync(secretKey, 'salt', 100000, 32, 'sha256')
 */
async function deriveKey(secretKey = SECRET_KEY) {
  const encoder = new TextEncoder();
  const salt = encoder.encode('salt');

  const passwordKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secretKey),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    passwordKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypt data for transmission to backend
 */
export async function encryptData(data) {
  const key = await deriveKey();
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(JSON.stringify(data));
  const iv = crypto.getRandomValues(new Uint8Array(16));

  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    key,
    dataBuffer
  );

  const encryptedArray = new Uint8Array(encrypted);
  const authTag = encryptedArray.slice(-16);
  const ciphertext = encryptedArray.slice(0, -16);

  return {
    encrypted: Array.from(ciphertext).map((b) => b.toString(16).padStart(2, '0')).join(''),
    iv: Array.from(iv).map((b) => b.toString(16).padStart(2, '0')).join(''),
    authTag: Array.from(authTag).map((b) => b.toString(16).padStart(2, '0')).join(''),
  };
}

/**
 * Decrypt data received from backend
 */
export async function decryptData(encryptedData) {
  const key = await deriveKey();
  const decoder = new TextDecoder();

  const iv = new Uint8Array(encryptedData.iv.match(/.{1,2}/g).map((byte) => parseInt(byte, 16)));
  const authTag = new Uint8Array(encryptedData.authTag.match(/.{1,2}/g).map((byte) => parseInt(byte, 16)));
  const ciphertext = new Uint8Array(encryptedData.encrypted.match(/.{1,2}/g).map((byte) => parseInt(byte, 16)));

  const combined = new Uint8Array(ciphertext.length + authTag.length);
  combined.set(ciphertext);
  combined.set(authTag, ciphertext.length);

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    key,
    combined
  );

  return JSON.parse(decoder.decode(decrypted));
}

/**
 * Hash phone number for consistency
 */
export async function hashPhoneNumber(phone) {
  const normalizedPhone = phone.replace(/^\+91/, '').replace(/\s+/g, '').trim();
  const encoder = new TextEncoder();
  const data = encoder.encode(`${normalizedPhone}:${SECRET_KEY}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Hash OTP with token and secret to produce server-comparable hash
 * Returns SHA-256(otp + ':' + token + ':' + SECRET_KEY)
 */
export async function hashOTP(otp, token) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${otp}:${token}:${SECRET_KEY}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

