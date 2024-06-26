import React from "react";

export default function FAQComponent({ question, answer, idx }) {
  return (
    <div className="space-y-2">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex justify-center items-center">
          {idx + 1}
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">{question}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{answer}</p>
        </div>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-800" />
    </div>
  );
}
