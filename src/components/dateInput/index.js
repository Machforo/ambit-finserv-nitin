'use client';
import DatePicker from 'react-multi-date-picker';
import styles from './index.module.scss';
import { useState, useRef } from 'react';

const DateInput = ({
  inputWrapper = {},
  disabled = false,
  error = '',
  label = 'Select date',
  containerStyle,
  required = false,
  onChange = () => {},
  value,
  placeholder = 'Please select date',
  renderError = () => {},
}) => {
  const datePickerRef = useRef();
  const [selectedDates, setSelectedDates] = useState(value);

  const handleChange = (date) => {
    setSelectedDates(date);
    onChange(date);
  };

  return (
    <div style={containerStyle} className={styles['inputWrapper']}>
      <label className="text-base font-semibold ">
        {label} {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      <div style={inputWrapper} className="w-full">
        <DatePicker
          placeholder={placeholder}
          format="D MMM YYYY"
          disabled={disabled}
          editable={false}
          inputClass="border border-gray-300 shadow-md px-5 py-2 outline-none focus:border-[#50D8AF] rounded mt-2 w-full"
          containerClassName={styles['dateInput'] + ' w-full'}
          dateSeparator=" - "
          value={selectedDates}
          onChange={(date) => handleChange(date)}
          ref={datePickerRef}
          multiple={false}
          required={required}
        />
      </div>
      {renderError()}
      {error && <p className={styles['error-text']}>{error}</p>}
    </div>
  );
};

export default DateInput;
