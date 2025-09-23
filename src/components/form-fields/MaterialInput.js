import React from 'react';
import { TextField, FormControl, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledTextField = styled(TextField)(({ theme }) => ({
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
    '& input': {
      fontSize: '16px', // Set font size to 16px for all input fields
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

const MaterialInput = ({
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  onInput,
  error,
  disabled = false,
  maxLength,
  required = false,
  fullWidth = true,
  size = "medium",
  variant = "outlined",
  ...props
}) => {
  return (
    <FormControl fullWidth={fullWidth} error={!!error}>
      <StyledTextField
        label={label}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onInput={onInput}
        disabled={disabled}
        inputProps={{
          maxLength: maxLength,
        }}
        required={required}
        size={size}
        variant={variant}
        {...props}
      />
      {error && (
        <FormHelperText error>{error}</FormHelperText>
      )}
    </FormControl>
  );
};

export default MaterialInput;
