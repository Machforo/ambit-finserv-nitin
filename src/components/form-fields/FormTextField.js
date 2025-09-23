import React from 'react';
import { TextField, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledTextField = styled(TextField)(({ theme, hasError }) => ({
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
}));

const FormTextField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  disabled = false,
  error = '',
  onInput,
  maxLength,
  ...props
}) => {
  const hasError = Boolean(error);

  return (
    <div style={{ width: '100%' }}>
      <StyledTextField
        fullWidth
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        required={required}
        disabled={disabled}
        hasError={hasError}
        onInput={onInput}
        inputProps={{
          maxLength: maxLength,
        }}
        variant="outlined"
        size="medium"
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

export default FormTextField;
