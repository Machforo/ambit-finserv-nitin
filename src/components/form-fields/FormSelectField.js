import React from 'react';
import { 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  FormHelperText 
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledFormControl = styled(FormControl)(({ theme, hasError }) => ({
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
  '& .MuiSelect-select': {
    fontSize: '14px',
    color: '#333333',
    padding: '16px 16px',
  },
  '& .MuiFormHelperText-root': {
    margin: '4px 0 0 0',
    fontSize: '12px',
    color: hasError ? '#d32f2f' : '#666666',
  },
  '& .MuiMenuItem-root': {
    fontSize: '14px',
    padding: '12px 16px',
  },
}));

const FormSelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  error = '',
  placeholder = 'Select an option',
  ...props
}) => {
  const hasError = Boolean(error);

  return (
    <StyledFormControl hasError={hasError}>
      <InputLabel id={`${name}-label`}>
        {label}
      </InputLabel>
      <Select
        labelId={`${name}-label`}
        name={name}
        value={value}
        onChange={onChange}
        label={label}
        required={required}
        disabled={disabled}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 300,
            },
          },
        }}
        {...props}
      >
        <MenuItem value="" disabled>
          <span style={{ color: '#999999', fontStyle: 'normal' }}>{placeholder}</span>
        </MenuItem>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {hasError && (
        <FormHelperText error style={{ marginLeft: '4px' }}>
          {error}
        </FormHelperText>
      )}
    </StyledFormControl>
  );
};

export default FormSelectField;
