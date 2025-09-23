import React from 'react';
import { FormControl, FormLabel, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const RadioContainer = styled('div')(({ theme, variant }) => ({
  border: variant === 'large' ? '2px solid #87CEEB' : '1px solid #e0e0e0',
  borderRadius: variant === 'large' ? '8px' : '6px',
  backgroundColor: '#ffffff',
  padding: variant === 'large' ? '12px' : '8px',
  position: 'relative',
  display: 'flex',
  justifyContent: 'space-between',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '1px',
    height: '100%',
    backgroundColor: '#87CEEB',
    zIndex: 1,
  },
}));

const RadioOption = styled('div')(({ theme, variant, isSelected }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: variant === 'large' ? '8px 12px' : '6px 8px',
  cursor: 'pointer',
  backgroundColor: isSelected ? '#f0f8ff' : 'transparent',
  borderRadius: variant === 'large' ? '6px' : '4px',
  transition: 'all 0.2s ease',
  border: isSelected ? '1px solid #87CEEB' : '1px solid transparent',
  position: 'relative',
  zIndex: 2,
  '&:hover': {
    backgroundColor: isSelected ? '#e6f3ff' : '#f8f9fa',
  },
}));

const RadioButton = styled('div')(({ theme, variant, isSelected }) => ({
  width: variant === 'large' ? '20px' : '16px',
  height: variant === 'large' ? '20px' : '16px',
  borderRadius: '50%',
  border: `2px solid ${isSelected ? '#1976d2' : '#87CEEB'}`,
  backgroundColor: isSelected ? '#1976d2' : '#ffffff',
  marginRight: variant === 'large' ? '12px' : '8px',
  position: 'relative',
  '&::after': isSelected ? {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: variant === 'large' ? '10px' : '8px',
    height: variant === 'large' ? '10px' : '8px',
    borderRadius: '50%',
    backgroundColor: '#ffffff',
  } : {},
}));

const RadioLabel = styled('span')(({ theme, variant, isSelected }) => ({
  fontSize: variant === 'large' ? '1rem' : '0.9rem',
  fontWeight: isSelected ? '600' : '500',
  color: isSelected ? '#1e3a8a' : '#374151',
  cursor: 'pointer',
  userSelect: 'none',
}));

const MaterialRadioGroup = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  required = false,
  variant = 'default',
  ...props
}) => {
  const handleOptionClick = (optionValue) => {
    const event = {
      target: {
        name: name,
        value: optionValue,
      },
    };
    onChange(event);
  };

  return (
    <StyledFormControl error={!!error} required={required}>
      <FormLabel component="legend">{label}</FormLabel>
      <RadioContainer variant={variant}>
        {options.map((option) => (
          <RadioOption
            key={option.value}
            variant={variant}
            isSelected={value === option.value}
            onClick={() => handleOptionClick(option.value)}
          >
            <RadioButton
              variant={variant}
              isSelected={value === option.value}
            />
            <RadioLabel
              variant={variant}
              isSelected={value === option.value}
            >
              {option.label}
            </RadioLabel>
          </RadioOption>
        ))}
      </RadioContainer>
      {error && <FormHelperText>{error}</FormHelperText>}
    </StyledFormControl>
  );
};

const StyledFormControl = styled(FormControl)(({ theme, variant }) => ({
  '& .MuiFormLabel-root': {
    '&.Mui-focused': {
      color: '#1976d2',
    },
    fontSize: variant === 'large' ? '1rem' : '0.9rem',
    fontWeight: variant === 'large' ? '600' : '500',
    marginBottom: variant === 'large' ? '8px' : '6px',
  },
  '& .MuiRadioGroup-root': {
    gap: variant === 'large' ? '16px' : '12px',
  },
  '& .MuiFormControlLabel-root': {
    margin: 0,
    '& .MuiFormControlLabel-label': {
      fontSize: variant === 'large' ? '1rem' : '0.9rem',
      fontWeight: variant === 'large' ? '600' : '500',
    },
  },
  // Add margin to prevent label cutoff
  marginTop: '4px',
  marginBottom: '4px',
}));

export default MaterialRadioGroup;
