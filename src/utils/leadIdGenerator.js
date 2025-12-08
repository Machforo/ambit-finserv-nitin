/**
 * Frontend deterministic lead_id generator
 * Ensures one phone number always maps to one lead_id
 * Uses localStorage to persist the mapping
 */

const STORAGE_KEY = 'ambit_phone_lead_mapping';

/**
 * Generate a unique 6-digit lead ID
 * @returns {string} 6-digit lead ID
 */
const generateUniqueLeadId = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Get phone-lead mapping from localStorage
 * @returns {Object} Mapping object { phone: lead_id }
 */
const getPhoneLeadMapping = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading phone-lead mapping from localStorage:', error);
    return {};
  }
};

/**
 * Save phone-lead mapping to localStorage
 * @param {Object} mapping - Mapping object { phone: lead_id }
 */
const savePhoneLeadMapping = (mapping) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mapping));
  } catch (error) {
    console.error('Error saving phone-lead mapping to localStorage:', error);
  }
};

/**
 * Normalize phone number (remove +91, spaces, etc.)
 * @param {string} phoneNumber - Phone number
 * @returns {string} Normalized phone number
 */
const normalizePhone = (phoneNumber) => {
  if (!phoneNumber) return '';
  return phoneNumber.replace(/^\+91/, '').replace(/\s+/g, '').trim();
};

/**
 * Get or create a deterministic lead_id for a phone number
 * Ensures one phone number always maps to one lead_id
 * @param {string} mobileNumber - The mobile number
 * @returns {string} The lead_id for this phone number
 */
export const getOrCreateLeadIdForPhone = (mobileNumber) => {
  try {
    // Normalize phone number
    const normalizedPhone = normalizePhone(mobileNumber);
    
    if (!normalizedPhone || normalizedPhone.length < 10) {
      console.error('Invalid phone number:', mobileNumber);
      return generateUniqueLeadId(); // Fallback to random if invalid
    }

    // Get existing mapping
    const mapping = getPhoneLeadMapping();
    
    // Check if mapping already exists
    if (mapping[normalizedPhone]) {
      console.log('✅ Found existing lead_id for phone:', normalizedPhone, '→', mapping[normalizedPhone]);
      return mapping[normalizedPhone];
    }

    // Generate new unique lead_id
    let leadId;
    let isUnique = false;
    let attempts = 0;
    const maxAttempts = 100;

    // Get all existing lead_ids to ensure uniqueness
    const existingLeadIds = new Set(Object.values(mapping));

    while (!isUnique && attempts < maxAttempts) {
      leadId = generateUniqueLeadId();
      
      if (!existingLeadIds.has(leadId)) {
        isUnique = true;
      }
      
      attempts++;
    }

    if (!isUnique) {
      console.error('Unable to generate unique lead ID after maximum attempts');
      // Fallback: use timestamp-based ID
      leadId = Math.floor(100000 + (Date.now() % 900000)).toString();
    }

    // Save new mapping
    mapping[normalizedPhone] = leadId;
    savePhoneLeadMapping(mapping);

    console.log('✅ Generated new lead_id for phone:', normalizedPhone, '→', leadId);
    return leadId;
  } catch (error) {
    console.error('Error in getOrCreateLeadIdForPhone:', error);
    // Fallback to random generation
    return generateUniqueLeadId();
  }
};

/**
 * Get lead_id for a phone number if it exists
 * @param {string} mobileNumber - The mobile number
 * @returns {string|null} The lead_id or null if not found
 */
export const getLeadIdForPhone = (mobileNumber) => {
  try {
    const normalizedPhone = normalizePhone(mobileNumber);
    const mapping = getPhoneLeadMapping();
    return mapping[normalizedPhone] || null;
  } catch (error) {
    console.error('Error in getLeadIdForPhone:', error);
    return null;
  }
};

/**
 * Clear all phone-lead mappings (useful for testing)
 */
export const clearPhoneLeadMapping = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('✅ Cleared phone-lead mapping');
  } catch (error) {
    console.error('Error clearing phone-lead mapping:', error);
  }
};

