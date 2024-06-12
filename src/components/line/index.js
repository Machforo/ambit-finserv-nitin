import React from 'react';

const Line = ({ conatinerStyle = {} }) => {
  return (
    <div
      style={conatinerStyle}
      className="w-[2px] h-[40px] bg-[#c3c1c2] rounded"
    ></div>
  );
};

export default Line;
