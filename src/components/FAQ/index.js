"use client";
import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";

const FAQsComponent = ({ faqs,heading }) => {
  // State to track which question's answer is visible
  const [activeIndex, setActiveIndex] = useState(null);
  
  // State to track the number of visible FAQs
  const [visibleCount, setVisibleCount] = useState(5);

  // Toggle the active index when a question is clicked
  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Close if clicked on the same question
    } else {
      setActiveIndex(index); // Open the new question
    }
  };

  // Function to load more FAQs
  const loadMoreFAQs = () => {
    setVisibleCount((prevCount) => prevCount + 5); // Show 5 more FAQs
  };

  return (
    <div>
      <h2 className="text-center text-4xl mt-4 font-bold">{heading}</h2>
      <div className="max-w-5xl mx-auto my-10 space-y-8">
        {faqs.slice(0, visibleCount).map((faq, index) => (
          <div key={index} className="w-full mx-auto p-4 border rounded-xl shadow-lg bg-gray-50">
            <div className="pb-2">
              <button
                onClick={() => toggleFAQ(index)}
                className="text-left w-full flex justify-between items-center focus:outline-none"
              >
                <div className="text-lg font-semibold flex items-center gap-2">
                  {activeIndex === index ? (
                    <FaMinus fill="#F30402" />
                  ) : (
                    <FaPlus fill="#F30402" />
                  )}
                 <h3>{faq.question}</h3> 
                </div>
              </button>
              {activeIndex === index && (
                <div className="mt-2 ml-6 text-gray-700">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Show the "Read More" button if there are more FAQs to load */}
        {visibleCount < faqs.length && (
          <div className="text-center mt-4">
            <button
              onClick={loadMoreFAQs}
              className="px-4 py-2 bg-[#f30402] text-white rounded "
            >
              Read More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQsComponent;
