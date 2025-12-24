"use client";
import React from "react";

const Button = ({
  title = "Apply Now",
  onClick = () => { },
  containerStyle,
  renderIcon = () => { },
  classNames = "",
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      style={{
        ...containerStyle,
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
      onClick={onClick}
      disabled={disabled}
      className={`bg-[#f30402] rounded-md px-4 py-1.5 text-white font-semibold flex items-center gap-2 ${disabled ? 'opacity-50' : ''} ${classNames}`}
    >
      {title}
      {renderIcon()}
    </button>
  );
};

export default Button;
