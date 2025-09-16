"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Card, Typography } from "antd";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Image from "next/image";
import CibilBanner from "../../../../public/cibil-score-banner.png";
import CibilMobileView from "../../../assets/images/cibil-mobile.JPG";
import NewsLetter from "@/src/components/newsLetter";
import FullScreenLoader from "@/src/components/fullScreenLoader";
import { DownloadOutlined } from '@ant-design/icons';

ChartJS.register(ArcElement, Tooltip, Legend);

// Chart.js Plugin for Split Gradient Border
const splitBorderPlugin = {
    id: 'splitBorder',
    beforeDatasetDraw(chart, args, options) {
        const { ctx, config, data, chartArea: { top, bottom, left, right, width, height } } = chart;

        config.data.datasets[0].data.forEach((datapoint, index) => {
            const arc = chart.getDatasetMeta(0).data[index];
            if (!arc) return;

            const startAngle = arc.startAngle;
            const endAngle = arc.endAngle;
            const innerRadius = arc.innerRadius;
            const outerRadius = arc.outerRadius;
            const x = arc.x;
            const y = arc.y;

            const segmentColor = config.data.datasets[0].backgroundColor[index];
            if (!segmentColor) return;

            // Calculate lighter and darker shades (for gradient stops)
            const hexToRgb = (hex) => {
                const match = hex.substring(1).match(/.{2}/g);
                return match ? match.map(hex => parseInt(hex, 16)) : [0, 0, 0];
            };
            const rgbToHex = (r, g, b) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
            const rgb = hexToRgb(segmentColor);
            const lighterRgb = rgb.map(c => Math.min(255, c + 50)); // Slightly less lightening
            const lighterColor = rgbToHex(...lighterRgb);
            const darkerColor = segmentColor;


            // Gradient for Outer Darker Border (3px)
            const outerBorderGradient = ctx.createLinearGradient(left, top, right, bottom); // Or radial gradient if needed
            outerBorderGradient.addColorStop(0, darkerColor);        // Start with darker color
            outerBorderGradient.addColorStop(0.5, segmentColor);    // Blend towards segment color
            outerBorderGradient.addColorStop(1, segmentColor);      // End with segment color

            ctx.beginPath();
            ctx.arc(x, y, outerRadius, startAngle, endAngle, false);
            ctx.arc(x, y, innerRadius, endAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = outerBorderGradient; // Use gradient for outer border fill
            ctx.lineWidth = 0; // No stroke, we are using fill for the border effect
            ctx.fill();


            // Gradient for Inner Lighter Border (7px)
            const innerBorderGradient = ctx.createLinearGradient(left, top, right, bottom); // Or radial
            innerBorderGradient.addColorStop(0, lighterColor);        // Start with lighter color
            innerBorderGradient.addColorStop(0.5, segmentColor);    // Blend towards segment color
            innerBorderGradient.addColorStop(1, segmentColor);      // End with segment color


            ctx.beginPath();
            ctx.arc(x, y, outerRadius - 3, startAngle, endAngle, false); // Adjusted radius inwards
            ctx.arc(x, y, innerRadius + 3, endAngle, startAngle, true); // Adjusted radius outwards
            ctx.closePath();
            ctx.fillStyle = innerBorderGradient; // Use gradient for inner border fill
            ctx.lineWidth = 0;
            ctx.fill();


            // Draw the main segment color on top (inside both borders) - No need to adjust radius further, gradients blend inwards.
            ctx.beginPath();
            ctx.arc(x, y, outerRadius - 10, startAngle, endAngle, false); // Further adjust radius to be inside both borders
            ctx.arc(x, y, innerRadius + 10, endAngle, startAngle, true); // Further adjust radius to be inside both borders
            ctx.closePath();
            ctx.fillStyle = segmentColor;
            ctx.fill();
        });
    }
};


const CibilScorePage = () => {
    const router = useRouter();
    const [animatedScore, setAnimatedScore] = useState(0);
    const [targetScore, setTargetScore] = useState(770);
    const [loading, setLoading] = useState(true);
    const [clientKey, setClientKey] = useState("");
    const [webToken, setWebToken] = useState("");
    const chartRef = useRef(null);
    const [currentDate, setCurrentDate] = useState("");

    useEffect(() => {
        const fetchCibilData = async () => {
            try {
                setLoading(true);
                const params = new URLSearchParams(window.location.search);
                const clientKeyParam = params.get("clientKey");
                if (!clientKeyParam) {
                    console.error("clientKey is missing from URL parameters.");
                    return;
                }
                setClientKey(clientKeyParam);

                // Simulate data fetching - REMOVE IN REAL IMPLEMENTATION
                setTimeout(() => {
                    setTargetScore(770);
                    setLoading(false);
                }, 1000);

                // UNCOMMENT BELOW IN REAL IMPLEMENTATION
                /* ... your fetchCibilData code ... */

                await fetchWebToken(clientKeyParam); // Keep fetching web token logic

            } catch (error) {
                console.error("Error fetching CIBIL data:", error);
                setLoading(false);
            }
        };

        const fetchWebToken = async (clientKey) => {
            try {
                // Simulate web token fetching - REMOVE IN REAL IMPLEMENTATION
                setWebToken("mockWebToken");
                /*
                // UNCOMMENT BELOW IN REAL IMPLEMENTATION
                ... your fetchWebToken code ...
                */
            } catch (error) {
                console.error("Error fetching web token:", error);
            }
        };

        fetchCibilData();

        // Set current date on component mount
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = monthNames[today.getMonth()];
        const year = today.getFullYear();
        setCurrentDate(`${day}-${month}-${year}`);


    }, []);

    useEffect(() => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            if (progress >= targetScore) {
                clearInterval(interval);
                setAnimatedScore(targetScore);
            } else {
                setAnimatedScore(progress);
            }
        }, 20);

        return () => clearInterval(interval);
    }, [targetScore]);

    const scoreCategory = "Very Good";

    const generateScoreSegments = (score) => {
        const baseColors = ["#ff4d4f", "#ffa940", "#fadb14", "#52c41a"]; // Base darker colors
        const segments = [200, 200, 200, 300];
        let filledSegments = [];
        let segmentBackgroundColors = [];

        let remaining = score - 300;
        if (remaining < 0) remaining = 0;

        for (let i = 0; i < segments.length; i++) {
            if (remaining >= segments[i]) {
                filledSegments.push(segments[i]);
                segmentBackgroundColors.push(baseColors[i]);
                remaining -= segments[i];
            } else {
                filledSegments.push(remaining);
                segmentBackgroundColors.push(baseColors[i]);
                remaining = 0;
            }
        }

        while (filledSegments.length < baseColors.length) {
            filledSegments.push(0);
            segmentBackgroundColors.push('#e0e0e0');
        }

        return { filledSegments, backgroundColors: segmentBackgroundColors };
    };

    const { filledSegments, backgroundColors } = generateScoreSegments(animatedScore);


    const scoreData = {
        datasets: [
            {
                data: [...filledSegments, 900 - animatedScore > 0 ? 900 - animatedScore : 0],
                backgroundColor: backgroundColors, // Use baseColors as segment fill
                borderWidth: 0, // Remove default borders
                hoverOffset: 0,
            },
        ],
    };

    const scoreOptions = {
        circumference: 180,
        rotation: 270,
        cutout: "88%",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
            splitBorder: splitBorderPlugin, // Register the plugin
        },
    };

    const calculatePointerRotation = (score) => {
        const scoreRatio = (score - 300) / (900 - 300);
        const angle = scoreRatio * 180;
        return angle;
    };

    const pointerRotation = calculatePointerRotation(animatedScore);


    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-blue-100 to-white min-h-screen">
            <FullScreenLoader loading={loading} />
            <div className="w-full md:pt-[115px] pt-[100px]">
                <Image
                    src={CibilBanner}
                    width={1600}
                    height={400}
                    className="w-full h-auto hidden md:block"
                    alt="CIBIL Score Banner"
                />
                <Image
                    src={CibilMobileView}
                    width={1600}
                    height={400}
                    className="w-full h-auto md:hidden"
                    alt="CIBIL Mobile View"
                />
            </div>

            {/* Ensure Equal Height & Width */}
            <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-center items-stretch lg:gap-x-6 mt-6 px-4">
                <Card className="w-full lg:w-2/3 h-full min-h-[400px] p-4 text-center shadow-lg rounded-lg bg-white flex flex-col">
                    <Typography.Title level={3} className="text-gray-700">
                        Your CIBIL Score
                    </Typography.Title>

                    {/* Larger Doughnut Chart with Split Border */}
                    <div className="relative w-56 h-56 mx-auto">
                        <Doughnut
                            ref={chartRef}
                            data={scoreData}
                            options={scoreOptions}
                            height={224}
                            width={224}
                        />

                        {/* Score Range Labels */}
                        <Typography.Text className="absolute left-0 bottom-[45%] text-[#777] text-xs font-medium">300</Typography.Text>
                        <Typography.Text className="absolute right-0 bottom-[45%] text-[#777] text-xs font-medium">900</Typography.Text>


                        {/* Centered Score Text */}
                        <Typography.Title
                            level={1}
                            className="absolute top-[35%] left-1/2 transform -translate-x-1/2  text-[#000d40] font-bold"
                            style={{ fontSize: '40px', lineHeight: '1' }}
                        >
                            {animatedScore}
                        </Typography.Title>
                        <Typography.Text
                            className="absolute top-[65%] left-1/2 transform -translate-x-1/2 text-[#777] font-medium"
                            style={{ fontSize: '14px' }}
                        >
                            {scoreCategory}
                        </Typography.Text>


                        {/* Pointer/Indicator */}
                        <div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                                width: '112px',
                                height: '112px',
                                transform: `translate(-50%, -50%) rotate(${270 + pointerRotation}deg)`,
                            }}
                        >
                            <div
                                className="absolute top-0 left-1/2 transform -translate-x-1/2 origin-top"
                                style={{
                                    width: '0',
                                    height: '0',
                                    borderLeft: '6px solid transparent',
                                    borderRight: '6px solid transparent',
                                    borderTop: '12px solid #333',
                                }}
                            />
                            <div
                                className="absolute top-[12px] left-1/2 transform -translate-x-1/2 rounded-full"
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: '#70e000',
                                    border: '2px solid white'
                                }}
                            />
                        </div>
                    </div>


                    <a
                        href={`https://atlasls-in-live.sd.demo.truelink.com/CreditView/webtokenasset.page?enterprise=AmbitFinvest&pcc=${clientKey}&webtoken=${webToken}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center justify-center text-white text-lg font-medium px-6 py-2 rounded-md bg-[#3b5998] hover:bg-[#29487d] shadow-md"
                    >
                        <DownloadOutlined className="mr-2" />
                        Download Report
                    </a>

                    {/* Credit Score Ranges and Date */}
                    <div className="mt-4 flex flex-col items-center">
                        <div className="flex justify-center gap-4 mb-2">
                            <div className="flex items-center px-3 py-1 rounded-full border border-[#54B447] text-sm text-gray-700">
                                <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#54B447] mr-2"></span>
                                850 : Excellent
                            </div>
                            <div className="flex items-center px-3 py-1 rounded-full border border-[#93DF79] text-sm text-gray-700">
                                <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#93DF79] mr-2"></span>
                                701 - 850 : Good
                            </div>
                            <div className="flex items-center px-3 py-1 rounded-full border border-[#FFD11A] text-sm text-gray-700">
                                <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#FFD11A] mr-2"></span>
                                501 - 700 : Fair
                            </div>
                            <div className="flex items-center px-3 py-1 rounded-full border border-[#FF5733] text-sm text-gray-700">
                                <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#FF5733] mr-2"></span>
                                300 - 500 : Poor
                            </div>
                        </div>
                        <Typography.Text className="text-gray-500 text-sm">
                            Credit report date {currentDate}
                        </Typography.Text>
                    </div>

                </Card>
            </div>

            <NewsLetter />
        </div>
    );
};

export default CibilScorePage;



