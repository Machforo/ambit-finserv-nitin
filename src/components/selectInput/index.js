'use client';
import React, { useEffect, useState } from 'react';

const SimpleSelect = ({
  value = '',
  label = '',
  errors = '',
  placeholder = '',
  options = [],
  inputProps = {},
  onChange = () => {},
  required = false,
  name = '',
}) => {
  const [selectedValue, setSelectedValue] = useState(value);

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const handleChange = (e) => {
    setSelectedValue(e.target.value);
    onChange(e);
  };

  return (
    <div className="w-full mt-2">
      {label && (
        <label className="text-base font-semibold">
          {label} {required && <span style={{ color: 'red' }}>*</span>}
        </label>
      )}
      <select
        name={name}
        value={selectedValue}
        className="w-full border border-gray-300 shadow-md px-5 py-2 outline-none focus:border-[#2c3e50] rounded mt-2"
        {...inputProps}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SimpleSelect;
