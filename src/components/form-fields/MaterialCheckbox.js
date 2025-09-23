import React from 'react';
import { FormControlLabel, Checkbox, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  '&.Mui-checked': {
    color: '#1976d2',
  },
  '&.MuiCheckbox-root': {
    color: '#666',
  },
  '&.Mui-focusVisible': {
    color: '#1976d2',
  },
}));

const MaterialCheckbox = ({
  label,
  name,
  checked,
  onChange,
  error,
  required = false,
  disabled = false,
  ...props
}) => {
  return (
    <div>
      <FormControlLabel
        control={
          <StyledCheckbox
            name={name}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            required={required}
            {...props}
          />
        }
        label={label}
      />
      {error && (
        <FormHelperText error>{error}</FormHelperText>
      )}
    </div>
  );
};

export default MaterialCheckbox;
