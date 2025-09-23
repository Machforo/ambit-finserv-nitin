import React from 'react';
import { 
  FormControlLabel, 
  Checkbox, 
  Typography, 
  Box 
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  '&.Mui-checked': {
    color: '#f30402',
  },
  '&:hover': {
    backgroundColor: 'rgba(243, 4, 2, 0.04)',
  },
  '& .MuiSvgIcon-root': {
    fontSize: '20px',
  },
}));

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  alignItems: 'flex-start',
  margin: '0',
  '& .MuiFormControlLabel-label': {
    fontSize: '14px',
    lineHeight: '1.5',
    color: '#333333',
    marginTop: '2px',
  },
}));

const FormCheckbox = ({
  label,
  name,
  checked,
  onChange,
  required = false,
  disabled = false,
  onClick,
  children,
  ...props
}) => {
  return (
    <Box sx={{ width: '100%', mb: 2 }}>
      <StyledFormControlLabel
        control={
          <StyledCheckbox
            name={name}
            checked={checked}
            onChange={onChange}
            required={required}
            disabled={disabled}
            {...props}
          />
        }
        label={
          <Typography variant="body2" component="span">
            {label}
            {children}
          </Typography>
        }
        onClick={onClick}
      />
    </Box>
  );
};

export default FormCheckbox;
