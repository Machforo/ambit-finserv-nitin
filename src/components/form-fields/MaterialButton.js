import React from 'react';
import { Button, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ theme, buttonVariant }) => ({
  backgroundColor: buttonVariant === 'large' ? '#f30402' : '#1976d2',
  color: 'white',
  borderRadius: buttonVariant === 'large' ? '35px' : '25px',
  padding: buttonVariant === 'large' ? '16px 48px' : '8px 24px',
  fontSize: buttonVariant === 'large' ? '1.2rem' : '1rem',
  fontWeight: buttonVariant === 'large' ? 'bold' : '600',
  textTransform: 'none',
  minHeight: buttonVariant === 'large' ? '60px' : '40px',
  minWidth: buttonVariant === 'large' ? '200px' : '120px',
  boxShadow: buttonVariant === 'large' ? '0 4px 8px rgba(243, 4, 2, 0.3)' : '0 2px 4px rgba(25, 118, 210, 0.3)',
  '&:hover': {
    backgroundColor: buttonVariant === 'large' ? '#d40302' : '#1565c0',
    boxShadow: buttonVariant === 'large' ? '0 6px 12px rgba(243, 4, 2, 0.4)' : '0 4px 8px rgba(25, 118, 210, 0.4)',
    transform: buttonVariant === 'large' ? 'translateY(-2px)' : 'translateY(-1px)',
  },
  '&:focus': {
    backgroundColor: buttonVariant === 'large' ? '#f30402' : '#1976d2',
    outline: `3px solid ${buttonVariant === 'large' ? '#f30402' : '#1976d2'}`,
    outlineOffset: '2px',
  },
  '&:disabled': {
    backgroundColor: '#ccc',
    color: '#666',
    boxShadow: 'none',
    transform: 'none',
  },
  transition: 'all 0.3s ease',
}));

const MaterialButton = ({
  children,
  loading = false,
  disabled = false,
  type = "button",
  fullWidth = false,
  size = "medium",
  variant = "contained",
  buttonVariant = "default",
  onClick,
  ...props
}) => {
  return (
    <StyledButton
      type={type}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      size={size}
      variant={variant}
      buttonVariant={buttonVariant}
      onClick={onClick}
      {...props}
    >
      {loading ? (
        <CircularProgress size={buttonVariant === 'large' ? 28 : 20} color="inherit" />
      ) : (
        children
      )}
    </StyledButton>
  );
};

export default MaterialButton;
