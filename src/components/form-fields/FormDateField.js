import React from 'react';
import { TextField, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledTextField = styled(TextField)(({ theme, hasError }) => ({
  width: '100%',
  '& .MuiOutlinedInput-root': {
    height: '48px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    '& fieldset': {
      borderColor: hasError ? '#d32f2f' : '#e0e0e0',
      borderWidth: '1px',
    },
    '&:hover fieldset': {
      borderColor: hasError ? '#d32f2f' : '#e0e0e0',
    },
    '&.Mui-focused fieldset': {
      borderColor: hasError ? '#d32f2f' : '#f30402',
      borderWidth: '2px',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#666666',
    fontSize: '14px',
    fontWeight: 500,
    '&.Mui-focused': {
      color: hasError ? '#d32f2f' : '#f30402',
    },
  },
  '& .MuiInputBase-input': {
    fontSize: '14px',
    color: '#333333',
    padding: '16px 16px',
    '&::placeholder': {
      color: '#999999',
      opacity: 1,
    },
  },
  '& .MuiFormHelperText-root': {
    margin: '4px 0 0 0',
    fontSize: '12px',
    color: hasError ? '#d32f2f' : '#666666',
  },
  // Remove calendar icon from date input
  '& input[type="date"]::-webkit-calendar-picker-indicator': {
    display: 'none',
    WebkitAppearance: 'none',
  },
  '& input[type="date"]::-webkit-inner-spin-button': {
    display: 'none',
    WebkitAppearance: 'none',
  },
  '& input[type="date"]::-webkit-clear-button': {
    display: 'none',
    WebkitAppearance: 'none',
  },
  '& input[type="date"]::-webkit-datetime-edit': {
    padding: '0',
  },
}));

const FormDateField = ({
  label,
  name,
  value,
  onChange,
  required = false,
  disabled = false,
  error = '',
  minAge = 0,
  maxAge = 100,
  ...props
}) => {
  const hasError = Boolean(error);
  
  // Calculate min and max dates based on age requirements
  const today = new Date();
  const minDate = new Date();
  const maxDate = new Date();
  
  if (minAge > 0) {
    minDate.setFullYear(today.getFullYear() - maxAge);
  }
  if (maxAge > 0) {
    maxDate.setFullYear(today.getFullYear() - minAge);
  }

  return (
    <div style={{ width: '100%' }}>
      <StyledTextField
        fullWidth
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        type="date"
        required={required}
        disabled={disabled}
        hasError={hasError}
        variant="outlined"
        size="medium"
        inputProps={{
          min: minDate.toISOString().split('T')[0],
          max: maxDate.toISOString().split('T')[0],
        }}
        {...props}
      />
      {hasError && (
        <FormHelperText error style={{ marginLeft: '4px' }}>
          {error}
        </FormHelperText>
      )}
    </div>
  );
};

export default FormDateField;
