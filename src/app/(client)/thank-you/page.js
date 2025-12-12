"use client";
import React, { useEffect, useState } from "react";
// import vCardsJS from "vcards-js";
import BackgroundOne from "../../../assets/images/background-1.jpg";
import BackgroundTwo from "../../../assets/images/background-2.png";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

// Create a client-side only component for the tracking pixel
const TrackingPixel = dynamic(
  () =>
    Promise.resolve(({ click_id, revenue }) => {
      useEffect(() => {
        const conversionUrl = `https://utils.follow.whistle.mobi/pixel.php?click_id=${click_id}&revenue=${revenue}&goal_name=Thankyou_page`;
        const pixel = new Image();
        pixel.src = conversionUrl;
      }, [click_id, revenue]);
      return null;
    }),
  { ssr: false }
);

const ThankYouPage = () => {
  const [message, setMessage] = useState("");
  const searchParams = useSearchParams();
  const [showTracking, setShowTracking] = useState(false);
  const [trackingData, setTrackingData] = useState(null);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Gate access: only allow if a recent form set the flag
    const flag = typeof window !== "undefined" ? localStorage.getItem("thankyou") : null;
    if (flag !== "form") {
      window.location.replace("/");
      return;
    }
    setAuthorized(true);
    // Clear the flag so direct revisits require a new form submit
    localStorage.removeItem("thankyou");

    // --- ADDED: Google Ads Conversion Event ---
    // We check if 'gtag' exists on the window to prevent errors if adblockers block it
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-11050235143/fi_LCL7Wk9AbEIfqlJUp'
      });
    }
    // ------------------------------------------

    setMessage(
      "Thank you for submitting your details! Our representative will reach out shortly from +1409331009. Kindly save this number to recognize the call."
    );

    // Check if user came from document upload pages
    const referrer = document.referrer;
    if (
      referrer.includes("/apply/secured-business-loan/a/document-upload") ||
      referrer.includes("/apply/business-loan/a/document-upload") ||
      referrer.includes("/apply/unsecured-business-loan/a/document-upload")
    ) {
      // Generate click_id if not present in URL
      const click_id =
        searchParams.get("click_id") ||
        Math.floor(10000000 + Math.random() * 90000000).toString();
      const revenue = searchParams.get("revenue") || "0";

      setTrackingData({ click_id, revenue });
      setShowTracking(true);
    }
  }, [searchParams]);

  // const handleSaveContact = () => {
  //   const vCard = vCardsJS();
  //   vCard.firstName = "Ambit";
  //   vCard.lastName = "Finvest";
  //   vCard.cellPhone = "+1409331009";
  //   vCard.telWork = "+1409331009";

  //   const vCardData = vCard.getFormattedString();
  //   const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
  //   const url = URL.createObjectURL(blob);

  //   const link = document.createElement("a");
  //   link.href = url;
  //   link.download = "Representative_Contact.vcf";
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  //   URL.revokeObjectURL(url);
  // };

  const handleSaveContact = () => {
    window.location.href = "tel:+1409331009";
  };

  if (!authorized) {
    return null;
  }

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-white px-4 py-8"
      style={{
        backgroundImage: `url(${BackgroundOne.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Content */}
      <div className="w-full max-w-2xl text-center space-y-8">
        {/* Heading */}
        {/* <h1 className="text-5xl mt-32 text-[#000] font-extrabold">Thank You!</h1> */}

        {/* Decorative Image */}
        <div className="w-64 mt-16 mx-auto">
          <img
            src={BackgroundTwo.src}
            alt="Decorative Image"
            className="object-contain w-full"
          />
        </div>

        {/* Message */}
        <p className="text-3xl text-[#000] sm:text-xl leading-relaxed px-6">
          {message}
        </p>

        {/* Save Contact Button */}
        <button
          onClick={handleSaveContact}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-6 px-16 sm:py-5 sm:px-16 rounded-full text-4xl sm:text-2xl transition-transform transform hover:scale-105"
        >
          Save Contact
        </button>
      </div>

      {/* Tracking Pixel */}
      {showTracking && trackingData && (
        <TrackingPixel
          click_id={trackingData.click_id}
          revenue={trackingData.revenue}
        />
      )}
    </div>
  );
};

export default ThankYouPage;