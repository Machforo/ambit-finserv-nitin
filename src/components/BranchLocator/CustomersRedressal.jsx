import React from "react";

const CustomersRedressal = ({ handleTabChange, activeTab }) => {
  return (
    <>
      <h2 className="text-2xl font-bold mb-4 text-center">
        GRIEVANCES REDRESSAL
      </h2>
      <div className=" mb-6 sm:w-[62vw] w-[90vw]">
        <h4 className="text-xl mb-2"> Customers&#39; Redressal</h4>
        <hr /> <hr /> <hr />
        <div className=" mt-4 flex gap-1 flex-wrap justify-between border border-gray-200 p-1">
          <button
            className={` w-[24%] px-4 py-2 rounded-md text-sm font-medium ${
              activeTab === "a"
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => handleTabChange("a")}
          >
            Level 1
          </button>
          <button
            className={` w-[24%] px-4 py-2 rounded-md text-sm font-medium  ${
              activeTab === "b"
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => handleTabChange("b")}
          >
            Level 2
          </button>
          <button
            className={` w-[24%] px-4 py-2 rounded-md text-sm font-medium ${
              activeTab === "c"
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => handleTabChange("c")}
          >
            Level 3
          </button>
          <button
            className={` w-[24%] px-4 py-2 rounded-md text-sm font-medium  ${
              activeTab === "d"
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => handleTabChange("d")}
          >
            Level 4
          </button>
        </div>
      </div>
    </>
  );
};

export default CustomersRedressal;


















