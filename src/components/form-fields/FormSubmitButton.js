import React from 'react';
import { Button, CircularProgress, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ theme, variant }) => ({
  height: '48px',
  borderRadius: '24px',
  fontSize: '16px',
  fontWeight: '600',
  textTransform: 'none',
  padding: '12px 32px',
  boxShadow: '0 4px 12px rgba(243, 4, 2, 0.3)',
  transition: 'all 0.3s ease',
  
  ...(variant === 'primary' && {
    backgroundColor: '#f30402',
    color: '#ffffff',
    border: '2px solid #f30402',
    '&:hover': {
      backgroundColor: '#d40302',
      borderColor: '#d40302',
      boxShadow: '0 6px 16px rgba(243, 4, 2, 0.4)',
      transform: 'translateY(-1px)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
    '&:disabled': {
      backgroundColor: '#cccccc',
      borderColor: '#cccccc',
      color: '#666666',
      boxShadow: 'none',
      transform: 'none',
    },
  }),
  
  ...(variant === 'secondary' && {
    backgroundColor: 'transparent',
    color: '#f30402',
    border: '2px solid #f30402',
    '&:hover': {
      backgroundColor: '#f30402',
      color: '#ffffff',
      boxShadow: '0 6px 16px rgba(243, 4, 2, 0.4)',
    },
  }),
}));

const FormSubmitButton = ({
  children,
  loading = false,
  disabled = false,
  variant = 'primary',
  fullWidth = false,
  onClick,
  type = 'submit',
  size = 'large',
  ...props
}) => {
  return (
    <Box sx={{ width: fullWidth ? '100%' : 'auto' }}>
      <StyledButton
        variant={variant}
        disabled={disabled || loading}
        fullWidth={fullWidth}
        onClick={onClick}
        type={type}
        size={size}
        {...props}
      >
        {loading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress size={20} color="inherit" />
            <span>Submitting...</span>
          </Box>
        ) : (
          children
        )}
      </StyledButton>
    </Box>
  );
};

export default FormSubmitButton;
