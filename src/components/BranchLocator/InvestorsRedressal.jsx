import React from "react";
import { IoMdCall } from "react-icons/io";
const InvestorsRedressal = ({ activeTab }) => {
  return (
    <div className="sm:w-[62vw] w-[90vw]">
      {activeTab === "b" && (
        <div className="bg-white mb-20 shadow-md border-l-4 border-red-500 pl-2 sm:w-[62vw] w-[90vw]">
          <h3 className="text-lg font-bold">Customer Level 2</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      )}
      {activeTab === "c" && (
        <div className="mb-20 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Customer Level 3</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      )}
      {activeTab === "d" && (
        <div className="mb-20 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Customer Level 4</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      )}
      <div  className="bg-white mb-20 shadow-md border-l-4 border-red-500 pl-2 min-w-full">
        <h3 className="text-lg font-bold">Customer Service Team</h3>
        <p className="text-gray-600">
          If you have any questions or concerns about our services that require
          urgent intervention, please give us 15 working days to resolve them.
        </p>
        <p className="text-gray-600">
          You can get in touch with us in the following ways:
          <br />
          <span className="text-black flex ">📧 info.retail@gambit.co</span>
          <span className="text-black flex items-center">
            <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
          </span>
        </p>
      </div>
      <h4 className="text-xl mb-2"> Investors&#39; Redressal</h4>
      <hr /> <hr /> <hr />
      <div className="mt-4">
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Customer Service Team</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      </div>
      <div>
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Customer Service Team</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      </div>
      <div>
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Customer Service Team</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them.
          </p>
          <p className="text-gray-600">
            You can get in touch with us in the following ways:
            <br />
            <span className="text-black flex ">📧 info.retail@gambit.co</span>
            <span className="text-black flex items-center">
              <IoMdCall className="mr-2 text-[#f30402]" /> +91 91159 98000
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvestorsRedressal;
