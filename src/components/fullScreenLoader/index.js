"use client"
import React, { useState, useEffect } from "react";
import { Spin, Progress } from "antd";

const FullScreenLoader = ({ loading, text = "Loading..." }) => {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    let interval;
    if (loading) {
      setPercentage(0); // Reset percentage when loading starts
      interval = setInterval(() => {
        setPercentage((prev) => {
          const next = prev + 10; // Increment by 10%
          return next > 100 ? 100 : next;
        });
      }, 300); // Adjust interval duration as needed
    } else {
      clearInterval(interval); // Clear interval when loading stops
      setPercentage(0); // Reset percentage when loading ends
    }

    return () => clearInterval(interval); // Cleanup on unmount or prop change
  }, [loading]);

  if (!loading) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Spin size="large" style={{ color: "#AA8453" }} />
      <p style={{ marginTop: 16, fontSize: 18, color: "#fff" }}>{text}</p>
      <Progress
        percent={percentage}
        strokeColor="#AA8453"
        style={{ marginTop: 16, width: 280,color:"#fff" }}
        
      />
    </div>
  );
};

export default FullScreenLoader;