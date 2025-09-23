"use client";
import React, { useState, useEffect } from "react";
import { Progress, Spin } from "antd";
import Lottie from "lottie-react";
import loadingAnimation from "@/src/components/lotti-animation/lottiAnimation.json";

const FullScreenLoader = ({
  loading,
  text = "Loading...",
  isCibil = false,
}) => {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    let interval;
    if (loading) {
      setPercentage(0);
      interval = setInterval(() => {
        setPercentage((prev) => {
          const next = prev + 10;
          return next > 100 ? 100 : next;
        });
      }, 300);
    } else {
      clearInterval(interval);
      setPercentage(0);
    }

    return () => clearInterval(interval);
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
        backgroundColor: !isCibil ? "#000000BF" : "#fff",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {!isCibil ? (
        <Spin size="large" style={{ color: "#AA8453" }} />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "-20px",
          }}
        >
          <Lottie
            animationData={loadingAnimation}
            loop
            style={{ width: 400, height: 400 }}
          />
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              color: "#dc2626",
            }}
          >
            {text || "Loading..."}
          </h2>
        </div>
      )}

      {!isCibil ? (
        <>
          <p style={{ marginTop: 16, fontSize: 18, color: "#fff" }}>{text}</p>
          <Progress
            percent={percentage}
            strokeColor="#AA8453"
            style={{ marginTop: 16, width: 280, color: "#fff" }}
          />
        </>
      ) : null}
    </div>
  );
};

export default FullScreenLoader;
