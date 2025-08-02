import React, { useState, useEffect, useRef } from 'react';
import DatePicker from 'react-multi-date-picker';
import { Calendar } from 'react-multi-date-picker';
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

const EnhancedDatePicker = ({
  value,
  onChange,
  placeholder = "Date of Birth",
  error = "",
  disabled = false,
  minAge = 21,
  maxAge = 60,
  label = "Date of Birth"
}) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const datePickerRef = useRef();
  const inputRef = useRef(null);

  // Calculate min and max dates based on age requirements
  const today = new Date();
  const minDate = new Date(today.getFullYear() - maxAge, today.getMonth(), today.getDate());
  const maxDate = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate());

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Initialize from value prop
  useEffect(() => {
    if (value) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        setSelectedDate(date);
        if (isMobile) {
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear().toString();
          setInputValue(`${day}/${month}/${year}`);
        }
      }
    }
  }, [value, isMobile]);

  useEffect(() => {
    if (value) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        setSelectedDate(date);
      }
    }
  }, [value]);

  const handleDateChange = (date) => {
    if (date) {
      const selectedDateObj = new Date(date);
      setSelectedDate(selectedDateObj);
      
      // Format date as YYYY-MM-DD for form submission
      const year = selectedDateObj.getFullYear();
      const month = String(selectedDateObj.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDateObj.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      
      // Call the parent onChange with the formatted date
      onChange({ target: { name: 'dob', value: formattedDate } });
    }
  };

  // Mobile input handling functions
  const formatInput = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Format based on number of digits
    if (digits.length === 0) {
      return '';
    } else if (digits.length <= 2) {
      return digits;
    } else if (digits.length <= 4) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else if (digits.length <= 8) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
    }
  };

  const validateDate = (formattedValue) => {
    if (formattedValue.length < 8) {
      return { isValid: false, message: 'Please enter a complete date' };
    }

    const parts = formattedValue.split('/');
    if (parts.length !== 3) {
      return { isValid: false, message: 'Please use DD/MM/YYYY format' };
    }

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    if (day < 1 || day > 31 || month < 1 || month > 12) {
      return { isValid: false, message: 'Invalid date' };
    }

    const date = new Date(year, month - 1, day);
    if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
      return { isValid: false, message: 'Invalid date' };
    }

    const today = new Date();
    let age = today.getFullYear() - year;
    const monthDiff = today.getMonth() - (month - 1);
    const dayDiff = today.getDate() - day;

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    if (age < minAge || age > maxAge) {
      return { isValid: false, message: `Age should be between ${minAge} and ${maxAge} years` };
    }

    return { isValid: true };
  };

  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    const formattedValue = formatInput(rawValue);
    
    // Update the input value immediately
    e.target.value = formattedValue;
    setInputValue(formattedValue);
    
    if (formattedValue.length === 10) {
      const validation = validateDate(formattedValue);
      setIsValid(validation.isValid);
      if (validation.isValid) {
        const parts = formattedValue.split('/');
        const dateString = `${parts[2]}-${parts[1]}-${parts[0]}`;
        onChange({ target: { name: 'dob', value: dateString } });
      }
    } else {
      setIsValid(true);
    }
  };

  const handleKeyDown = (e) => {
    // Only handle backspace for slash removal, allow all other keys
    if (e.key === 'Backspace') {
      const currentValue = e.target.value;
      const cursorPosition = e.target.selectionStart;
      
      // If cursor is right after a slash, remove the slash and the digit before it
      if (currentValue[cursorPosition - 1] === '/') {
        e.preventDefault();
        const newValue = currentValue.slice(0, cursorPosition - 2) + currentValue.slice(cursorPosition);
        setInputValue(newValue);
        // Set cursor position after removing slash and digit
        setTimeout(() => {
          e.target.setSelectionRange(cursorPosition - 2, cursorPosition - 2);
        }, 0);
      }
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (inputValue.length === 10) {
      const validation = validateDate(inputValue);
      setIsValid(validation.isValid);
    }
  };

  const getBorderColor = () => {
    if (error) return 'border-red-500';
    if (isMobile) {
      if (isValid && inputValue.length === 10) return 'border-green-500';
      if (isFocused) return 'border-red-500';
    } else {
      if (selectedDate) return 'border-green-500';
    }
    return 'border-gray-300';
  };

  const getBackgroundColor = () => {
    if (disabled) return 'bg-gray-100';
    return 'bg-white';
  };

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      <div className="relative">
        {isMobile ? (
          // Mobile: Input-based date picker
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            value={inputValue}
            onChange={(e) => {
              let value = e.target.value;
              const digits = value.replace(/\D/g, '');
              
              // Auto-formatting: add slashes after 2 and 4 digits
              if (digits.length >= 2 && !value.includes('/')) {
                value = digits.slice(0, 2) + '/';
                if (digits.length >= 4) {
                  value += digits.slice(2, 4) + '/';
                  if (digits.length >= 6) {
                    value += digits.slice(4, 8);
                  } else {
                    value += digits.slice(4);
                  }
                } else {
                  value += digits.slice(2);
                }
              } else if (value.includes('/')) {
                // Handle existing slashes - add second slash after month
                const parts = value.split('/');
                if (parts.length >= 2 && parts[1] && parts[1].length >= 2 && !value.includes('/', value.indexOf('/') + 1)) {
                  // Add second slash after month
                  const beforeSlash = value.substring(0, value.indexOf('/') + 1);
                  const afterSlash = value.substring(value.indexOf('/') + 1);
                  const monthDigits = afterSlash.replace(/\D/g, '').slice(0, 2);
                  value = beforeSlash + monthDigits + '/';
                  if (afterSlash.replace(/\D/g, '').length > 2) {
                    value += afterSlash.replace(/\D/g, '').slice(2);
                  }
                }
              }
              
              setInputValue(value);
              
              // Validation
              if (value.length >= 8) {
                const validation = validateDate(value);
                setIsValid(validation.isValid);
                if (validation.isValid) {
                  const parts = value.split('/');
                  if (parts.length === 3) {
                    const day = parts[0].padStart(2, '0');
                    const month = parts[1].padStart(2, '0');
                    const year = parts[2];
                    const dateString = `${year}-${month}-${day}`;
                    onChange({ target: { name: 'dob', value: dateString } });
                  }
                }
              } else {
                setIsValid(true);
              }
            }}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full px-3 py-[10px] border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200 ${getBorderColor()} ${getBackgroundColor()} ${
              disabled ? 'cursor-not-allowed' : 'cursor-text'
            }`}
          />
        ) : (
          // Desktop: Calendar-based date picker
          <DatePicker
            ref={datePickerRef}
            value={selectedDate}
            onChange={handleDateChange}
            placeholder={placeholder}
            disabled={disabled}
            format="DD/MM/YYYY"
            calendarPosition="bottom-center"
            inputClass={`w-full px-3 py-[10px] border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200 ${getBorderColor()} ${getBackgroundColor()} ${
              disabled ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
            containerClassName="w-full"
            calendarClassName="shadow-lg border border-gray-200 rounded-lg"
            // Enhanced calendar options for better UX
            showOtherDays={false}
            weekDays={["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]}
            months={[
              "January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December"
            ]}
            // Year dropdown for easy year selection
            yearDropdownItemNumber={maxAge - minAge + 1}
            scrollableYearDropdown={true}
            // Date range restrictions
            minDate={minDate}
            maxDate={maxDate}
            // Make calendar appear only on focus
            open={false}
            onOpenPickNewDate={false}
          />
        )}
        
        {/* Success indicator */}
        {((isMobile && isValid && inputValue.length === 10) || (!isMobile && selectedDate)) && !error && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Error message */}
      {(error || (isMobile && !isValid && inputValue.length === 10)) && (
        <p className="mt-1 text-xs text-red-500">
          {error || (inputValue.length === 10 ? validateDate(inputValue).message : '')}
        </p>
      )}

      {/* Help text */}
      {!error && ((isMobile && !inputValue) || (!isMobile && !selectedDate)) && (
        <p className="mt-1 text-xs text-gray-500">
          {isMobile ? `Format: DD/MM/YYYY (Age must be between ${minAge} and ${maxAge} years)` : `Age must be between ${minAge} and ${maxAge} years`}
        </p>
      )}
    </div>
  );
};

export default EnhancedDatePicker; 