"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function ThankYou() {
  const [data, setData] = useState("");

  useEffect(() => {
    setData(
      "Thank you for submitting your details! Our representative will reach out shortly from +1409331009. Kindly save this number to recognize the call."
    );
  }, []);

  const handleSaveContact = () => {
    const vCardData = `
BEGIN:VCARD
VERSION:3.0
FN:Company Representative
TEL;TYPE=CELL:+1409331009
END:VCARD
    `.trim();

    // Create a Blob from the vCard data
    const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    // Create a temporary link element for the download
    const link = document.createElement("a");
    link.href = url;
    link.download = "Representative_Contact.vcf"; // Name of the file
    document.body.appendChild(link);

    // Trigger the download
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative pt-48 pb-16 flex items-center justify-center">
      <div className="btn-4 text-center bg-[#853047]/90 z-10 px-4 md:px-0 md:w-[868px] py-8 rounded-xl">
        {/* Thank you message */}
        <div className="italic text-lg font-medium text-white">{data}</div>

        {/* Save Contact Button */}
        <div className="mt-6">
          <button
            onClick={handleSaveContact}
            aria-label="Save the contact information as a vCard file"
            className="inline-flex bg-[#78C14E] hover:scale-110 transition-all duration-100 text-white items-center rounded-md px-4 py-2 text-sm font-medium shadow-sm"
          >
            Save Contact
          </button>
        </div>

        {/* Go to Home Button */}
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex bg-[#F30402] hover:scale-110 transition-all duration-100 text-white items-center rounded-md px-4 py-2 text-sm font-medium shadow-sm"
            prefetch={false}
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
