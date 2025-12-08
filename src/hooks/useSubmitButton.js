import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Custom hook to prevent multiple form submissions
 * Disables the submit button on click and re-enables it after 3 seconds
 * 
 * Usage:
 *   const { isSubmitting, handleSubmit } = useSubmitButton();
 *   const wrappedHandleSubmit = handleSubmit(originalHandleSubmit);
 * 
 * @returns {Object} { isSubmitting, handleSubmit }
 *   - isSubmitting: boolean indicating if button should be disabled
 *   - handleSubmit: function that wraps your submit handler with disable/enable logic
 */
const useSubmitButton = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timeoutRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const handleSubmit = useCallback((originalHandler) => {
    return async (...args) => {
      // Prevent multiple submissions using ref for immediate check
      if (isSubmittingRef.current) {
        console.log('⚠️ Submit button already clicked, ignoring duplicate click');
        return;
      }

      // Disable button immediately
      isSubmittingRef.current = true;
      setIsSubmitting(true);
      console.log('🔒 Submit button disabled');

      try {
        // Call the original submit handler
        if (originalHandler) {
          await originalHandler(...args);
        }
      } catch (error) {
        console.error('❌ Error in form submission:', error);
        // Re-enable button on error immediately
        isSubmittingRef.current = false;
        setIsSubmitting(false);
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        throw error;
      } finally {
        // Re-enable button after 3 seconds (only if no error occurred)
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          isSubmittingRef.current = false;
          setIsSubmitting(false);
          console.log('🔓 Submit button re-enabled after 3 seconds');
        }, 3000);
      }
    };
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    isSubmitting,
    handleSubmit,
  };
};

export default useSubmitButton;

