"use client";
import { useEffect, useState } from "react";

const CreditScoreGauge = ({getScore}) => {
  const score = getScore;
  const minScore = 300;
  const maxScore = 900;
  const rating = "Good";

  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const percentage = ((score - minScore) / (maxScore - minScore)) * 100;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowScore(true);
    }, 500);

    const animationDuration = 1500;
    const steps = 60;
    const increment = percentage / steps;
    let currentPercentage = 0;

    const intervalId = setInterval(() => {
      currentPercentage += increment;
      if (currentPercentage >= percentage) {
        setAnimatedPercentage(percentage);
        clearInterval(intervalId);
      } else {
        setAnimatedPercentage(currentPercentage);
      }
    }, animationDuration / steps);

    return () => {
      clearTimeout(timer);
      clearInterval(intervalId);
    };
  }, [percentage]);

  const angle = (animatedPercentage / 100) * Math.PI;
  const centerX = 100;
  const centerY = 90;
  const radius = 80;

  const indicatorX = centerX - Math.cos(angle) * radius;
  const indicatorY = centerY - Math.sin(angle) * radius;

  return (
    <div className="max-w-xl mx-auto p-6 mb-6 ">
      <div className="relative">
        <div className="relative h-32 w-full">
          <svg viewBox="0 0 200 130" className="w-full">
            {/* Gradient definitions */}
            <defs>
              <linearGradient
                id="scoreGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                // y1="0%"
              >
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="25%" stopColor="#f87171" />
                <stop offset="50%" stopColor="#facc15" />
                <stop offset="75%" stopColor="#a3e635" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>

              <radialGradient
                id="semicircleGradient"
                cx="50%"
                cy="90"
                r="80"
                fx="50%"
                fy="90"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#ffffff" stopOpacity="0.6" />
                <stop
                  offset="80%"
                  stopColor={
                    percentage < 20
                      ? "#ef4444"
                      : percentage < 40
                      ? "#f87171"
                      : percentage < 60
                      ? "#facc15"
                      : percentage < 80
                      ? "#a3e635"
                      : "#22c55e"
                  }
                  stopOpacity="0.2"
                />
                <stop
                  offset="100%"
                  stopColor={
                    percentage < 20
                      ? "#ef4444"
                      : percentage < 40
                      ? "#f87171"
                      : percentage < 60
                      ? "#facc15"
                      : percentage < 80
                      ? "#a3e635"
                      : "#22c55e"
                  }
                  stopOpacity="0.1"
                />
              </radialGradient>

              {/* Animation keyframes */}
              <style>
                {`
                @keyframes pulseAnimation {
                  0% { r: 6; opacity: 1; }
                  50% { r: 8; opacity: 0.8; }
                  100% { r: 6; opacity: 1; }
                }
                @keyframes fadeIn {
                  from { opacity: 0; }
                  to { opacity: 1; }
                }
                .pulse {
                  animation: pulseAnimation 1.5s infinite ease-in-out;
                }
                .fade-in {
                  animation: fadeIn 1s forwards;
                  opacity: 0;
                }
                `}
              </style>
            </defs>

            <path
              d="M20,90 A 80,80 0 0,1 180,90 L 20,90 Z"
              fill="url(#semicircleGradient)"
            />

            {/* Background Arc */}
            <path
              d="M20,90 A 80,80 0 0,1 180,90"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Colored Progress Arc */}
            <path
              d="M20,90 A 80,80 0 0,1 180,90"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="252"
              strokeDashoffset={252 - (252 * animatedPercentage) / 100}
              style={{ transition: "stroke-dashoffset 0.1s ease" }}
            />

            {/* Score and Rating inside the semicircle */}
            {showScore && (
              <>
                <text
                  x="100"
                  y="55"
                  fontSize="22"
                  fontWeight="bold"
                  fill="#374151"
                  textAnchor="middle"
                  className="fade-in"
                >
                  {score}
                </text>
                <text
                  x="100"
                  y="75"
                  fontSize="14"
                  fill={
                    percentage < 20
                      ? "#ef4444"
                      : percentage < 40
                      ? "#f87171"
                      : percentage < 60
                      ? "#facc15"
                      : percentage < 80
                      ? "#a3e635"
                      : "#22c55e"
                  }
                  textAnchor="middle"
                  className="fade-in"
                  style={{ animationDelay: "0.5s" }}
                >
                  {rating}
                </text>
              </>
            )}

            <circle
              cx={indicatorX}
              cy={indicatorY}
              r="6"
              fill="white"
              stroke="#d1d5db"
              strokeWidth="2"
              className="pulse"
            />

            <polygon
              points={`${indicatorX - 6},${indicatorY - 9} ${indicatorX - 6},${
                indicatorY - 20
              } ${indicatorX - 17},${indicatorY - 10}`}
              fill="#374151"
              transform={`rotate(${
                90 - (angle * 230) / Math.PI
              }, ${indicatorX}, ${indicatorY})`}
              style={{
                transition: "transform 0.1s ease",
              }}
            />

            {/* Min and Max Score */}
            <text x="15" y="110" fontSize="10" fill="#6b7280">
              {minScore}
            </text>
            <text x="180" y="110" fontSize="10" fill="#6b7280">
              {maxScore}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default CreditScoreGauge;
