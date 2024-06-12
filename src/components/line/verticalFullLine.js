import React from "react";

const VerticalLine = ({ containerStyle = {} }) => {
  return (
    <div
      style={{
        ...containerStyle,
        borderRight: "2px solid #000",
        height: "100%",
        marginRight: "-2px",
      }}
    ></div>
  );
};

export default VerticalLine;
