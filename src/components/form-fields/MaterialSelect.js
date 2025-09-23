import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#e0e0e0',
    },
    '&:hover fieldset': {
      borderColor: '#1976d2',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#1976d2',
      borderWidth: '2px',
    },
    '& .MuiSelect-select': {
      fontSize: '16px', // Set font size to 16px for select fields
    },
  },
  '& .MuiInputLabel-root': {
    '&.Mui-focused': {
      color: '#1976d2',
    },
    // Ensure label doesn't get cut off
    transform: 'translate(14px, 16px) scale(1)',
    '&.MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
  },
  // Add margin to prevent label cutoff
  marginTop: '8px',
  marginBottom: '8px',
}));

const MaterialSelect = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder,
  error,
  disabled = false,
  required = false,
  fullWidth = true,
  size = "medium",
  variant = "outlined",
  ...props
}) => {
  return (
    <StyledFormControl 
      fullWidth={fullWidth} 
      error={!!error}
      required={required}
      disabled={disabled}
    >
      <InputLabel>{label}</InputLabel>
      <Select
        name={name}
        value={value}
        onChange={onChange}
        label={label}
        size={size}
        variant={variant}
        {...props}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {error && (
        <FormHelperText error>{error}</FormHelperText>
      )}
    </StyledFormControl>
  );
};

export default MaterialSelect;
