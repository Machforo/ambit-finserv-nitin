import React from 'react';
import { 
  FormControl, 
  FormLabel, 
  RadioGroup, 
  FormControlLabel, 
  Radio, 
  FormHelperText 
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledFormControl = styled(FormControl)(({ theme, hasError }) => ({
  width: '100%',
  '& .MuiFormLabel-root': {
    color: '#333333',
    fontSize: '14px',
    fontWeight: 600,
    marginBottom: '12px',
    '&.Mui-focused': {
      color: hasError ? '#d32f2f' : '#f30402',
    },
  },
  '& .MuiFormHelperText-root': {
    margin: '4px 0 0 0',
    fontSize: '12px',
    color: hasError ? '#d32f2f' : '#666666',
  },
}));

const StyledRadioGroup = styled(RadioGroup)(({ theme }) => ({
  '& .MuiFormControlLabel-root': {
    margin: '0',
    '&:not(:last-child)': {
      marginBottom: '8px',
    },
  },
}));

const StyledRadio = styled(Radio)(({ theme }) => ({
  '&.Mui-checked': {
    color: '#f30402',
  },
  '&:hover': {
    backgroundColor: 'rgba(243, 4, 2, 0.04)',
  },
}));

const ProminentRadioGroup = styled('div')(({ theme }) => ({
  display: 'flex',
  border: '2px solid #f30402',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(243, 4, 2, 0.15)',
  backgroundColor: '#ffffff',
  '& .radio-option': {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    borderRight: '1px solid #f30402',
    userSelect: 'none',
    position: 'relative',
    '&:last-child': {
      borderRight: 'none',
    },
    '&:hover': {
      backgroundColor: '#fef2f2',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(243, 4, 2, 0.2)',
    },
    '&.selected': {
      backgroundColor: '#fef2f2',
      fontWeight: '700',
    },
    '&:active': {
      transform: 'translateY(0px)',
      boxShadow: '0 2px 8px rgba(243, 4, 2, 0.15)',
    },
  },
  '& .radio-input': {
    marginRight: '8px',
    pointerEvents: 'none',
    '& .MuiRadio-root': {
      color: '#f30402',
      pointerEvents: 'none',
      '&.Mui-checked': {
        color: '#f30402',
      },
      '&:hover': {
        backgroundColor: 'transparent',
      },
    },
  },
  '& .radio-label': {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333333',
    userSelect: 'none',
    pointerEvents: 'none',
  },
}));

const FormRadioGroup = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  error = '',
  prominent = false,
  ...props
}) => {
  const hasError = Boolean(error);

  if (prominent) {
    return (
      <StyledFormControl hasError={hasError}>
        <FormLabel component="legend" required={required}>
          {label}
        </FormLabel>
        <ProminentRadioGroup>
          {options.map((option) => (
            <div
              key={option.value}
              className={`radio-option ${value === option.value ? 'selected' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Create a synthetic event to simulate radio button change
                const syntheticEvent = {
                  target: {
                    name: name,
                    value: option.value
                  }
                };
                onChange(syntheticEvent);
              }}
            >
              <div className="radio-input">
                <Radio
                  name={name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={() => {}} // Empty onChange to prevent any interaction
                  disabled={true} // Disable the radio button completely
                  size="medium"
                  sx={{ 
                    pointerEvents: 'none',
                    '&.Mui-disabled': {
                      color: value === option.value ? '#f30402' : '#ccc',
                      opacity: 1
                    }
                  }}
                />
              </div>
              <span className="radio-label">{option.label}</span>
            </div>
          ))}
        </ProminentRadioGroup>
        {hasError && (
          <FormHelperText error style={{ marginLeft: '4px' }}>
            {error}
          </FormHelperText>
        )}
      </StyledFormControl>
    );
  }

  return (
    <StyledFormControl hasError={hasError}>
      <FormLabel component="legend" required={required}>
        {label}
      </FormLabel>
      <StyledRadioGroup
        name={name}
        value={value}
        onChange={onChange}
        {...props}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<StyledRadio disabled={disabled} />}
            label={option.label}
            disabled={disabled}
          />
        ))}
      </StyledRadioGroup>
      {hasError && (
        <FormHelperText error style={{ marginLeft: '4px' }}>
          {error}
        </FormHelperText>
      )}
    </StyledFormControl>
  );
};

export default FormRadioGroup;
