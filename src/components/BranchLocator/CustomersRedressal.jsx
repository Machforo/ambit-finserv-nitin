import React from "react";
import { MdOutlineCall } from "react-icons/md";
import { CiMail, CiLocationOn, CiGlobe } from "react-icons/ci";
import { BsPerson } from "react-icons/bs";

const CustomersRedressal = ({ handleTabChange, activeTab }) => {
  const levels = [
    {
      id: "a",
      title: "Level 1",
      description: "Write to us",
      content: {
        heading: "Write to us",
        description: "Write in to customercare@ambit.co or call us on our customer care number +91 91159 98000.",
        email: "customercare@ambit.co",
        phone: "+91 91159 98000"
      }
    },
    {
      id: "b", 
      title: "Level 2",
      description: "Escalate to Nodal Officer",
      content: {
        heading: "Nodal Officer",
        description: "If the resolution provided at Level 1 does not meet your expectation, please give us 7 working days to resolve it, you can approach our Nodal Officer through any of our access channels mentioned below:",
        person: "Ms. Pratiksha Pawar",
        email: "nodalofficer.sme@ambit.co",
        phone: "022-68410054"
      }
    },
    {
      id: "c",
      title: "Level 3", 
      description: "Escalate to Principal Nodal Officer",
      content: {
        heading: "Principal Nodal Officer (PNO) Grievance Redressal Officer",
        description: "If the resolution provided at Level 2 does not meet your expectation, please give us 7 working days to resolve it, you can approach our Principal Nodal Officer through any of our access channels mentioned below:",
        person: "Mr. Ganesh Shanbhag",
        email: "principalnodalofficer@ambit.co / grievance.sme@ambit.co",
        phone: "022-68410080"
      }
    },
    {
      id: "d",
      title: "Level 4",
      description: "Approach the Ombudsman at RBI", 
      content: {
        heading: "Redressal of the Grievances as per the RBI Ombudsman Scheme",
        description: "If after having followed Levels 1, 2 and 3 your issue remains unresolved or if you have not received a response within 30 days of lodging a complaint, you may approach the Banking Ombudsman appointed by the Reserve Bank of India.",
        website: "https://cms.rbi.org.in",
        address: "Centralised Receipt and Processing Centre at Centralised Receipt and Processing Centre, Reserve Bank of India, 4th Floor, Sector 17, Chandigarh - 160017"
      }
    }
  ];

  const currentLevel = levels.find(level => level.id === activeTab) || levels[0];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        CUSTOMER GRIEVANCES REDRESSAL
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Navigation */}
        <div className="lg:w-1/3">
          <div className="space-y-2">
            {levels.map((level) => (
              <button
                key={level.id}
                onClick={() => handleTabChange(level.id)}
                className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                  activeTab === level.id
                    ? "bg-yellow-400 text-black font-semibold shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{level.title}</div>
                    <div className="text-sm mt-1">{level.description}</div>
                  </div>
                  {activeTab === level.id && (
                    <span className="text-black">→</span>
                  )}
                  {activeTab !== level.id && (
                    <span className="text-gray-400">↗</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:w-2/3">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {currentLevel.content.heading}
            </h3>
            <p className="text-gray-600 mb-4">
              {currentLevel.content.description}
            </p>
            
            <div className="space-y-3">
              {currentLevel.content.person && (
                <div className="flex items-center gap-3">
                  <BsPerson className="w-5 h-5 text-red-500" />
                  <span className="font-medium">{currentLevel.content.person}</span>
                </div>
              )}
              
              {currentLevel.content.email && (
                <div className="flex items-center gap-3">
                  <CiMail className="w-5 h-5 text-red-500" />
                  <span className="text-blue-600 font-medium">{currentLevel.content.email}</span>
                </div>
              )}
              
              {currentLevel.content.phone && (
                <div className="flex items-center gap-3">
                  <MdOutlineCall className="w-5 h-5 text-red-500" />
                  <span className="font-medium">{currentLevel.content.phone}</span>
                </div>
              )}
              
              {currentLevel.content.website && (
                <div className="flex items-center gap-3">
                  <CiGlobe className="w-5 h-5 text-red-500" />
                  <a href={currentLevel.content.website} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                    {currentLevel.content.website}
                  </a>
                </div>
              )}
              
              {currentLevel.content.address && (
                <div className="flex items-start gap-3">
                  <CiLocationOn className="w-5 h-5 text-red-500 mt-1" />
                  <span className="text-gray-700">{currentLevel.content.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersRedressal;


















