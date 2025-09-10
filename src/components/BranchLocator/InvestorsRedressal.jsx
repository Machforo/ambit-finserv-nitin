import { BsPerson } from "react-icons/bs";
import { CiGlobe, CiLocationOn, CiMail } from "react-icons/ci";
import { MdOutlineCall } from "react-icons/md";

const InvestorsRedressal = ({ activeTab, handleTabChange }) => {
  const contacts = [
    {
      id: "a",
      title: "Company Secretary",
      description: "Primary Investor Contact",
      content: {
        heading: "Contact Person for Investor Grievances",
        description: "For investor-related queries, grievances, or concerns, please contact our dedicated investor relations team:",
        person: "Ms. Divya Soni",
        designation: "Company Secretary",
        address: "A506-A510, Kanakia Wall Street, Andheri-Kurla Road, Chakala, Andheri (East) Mumbai - 400093",
        phone: "022 - 68410001",
        email: "investors.mld@ambit.co / afpl.compliance@ambit.co"
      }
    },
    {
      id: "b",
      title: "Debenture Trustee",
      description: "Debenture Related Concerns",
      content: {
        heading: "Debenture Trustee",
        description: "For debenture-related investor concerns:",
        person: "Mr. Jatin Chonani",
        designation: "Compliance Officer, Vistra ITCL (India) Limited",
        address: "The IL & FS Financial Center, Plot C-22, G Block, 7th Floor, Bandra Kurla Complex Bandra (East), Mumbai - 400051",
        phone: "+91 22 26593535",
        email: "itclcomplianceofficer@vistra.com / www.vistraitcl.com"
      }
    },
    {
      id: "c",
      title: "Registrar & Transfer Agent",
      description: "Transfer & Registration Queries",
      content: {
        heading: "Registrar and Transfer Agent",
        description: "For transfer and registration related queries:",
        person: "Mr. Ganesh Jadhav",
        designation: "Associate Vice President, MUFG Intime India Private Limited (erstwhile Link In time India Private Limited)",
        address: "247 Park, C 101, 1st Floor, LBS Marg, Vikhroli (W), Mumbai - 400083",
        phone: "+91 22 49186000",
        email: "debtca@linkintime.co.in / www.linkintime.co.in"
      }
    }
  ];

  const currentContact = contacts.find(contact => contact.id === activeTab) || contacts[0];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        INVESTOR GRIEVANCES REDRESSAL
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Navigation */}
        <div className="lg:w-1/3">
          <div className="space-y-2">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => handleTabChange(contact.id)}
                className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                  activeTab === contact.id
                    ? "bg-yellow-400 text-black font-semibold shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{contact.title}</div>
                    <div className="text-sm mt-1">{contact.description}</div>
                  </div>
                  {activeTab === contact.id && (
                    <span className="text-black">→</span>
                  )}
                  {activeTab !== contact.id && (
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
              {currentContact.content.heading}
            </h3>
            <p className="text-gray-600 mb-4">
              {currentContact.content.description}
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <BsPerson className="w-5 h-5 text-red-500" />
                <span className="font-medium">{currentContact.content.person}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <BsPerson className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">{currentContact.content.designation}</span>
              </div>
              
              <div className="flex items-start gap-3">
                <CiLocationOn className="w-5 h-5 text-red-500 mt-1" />
                <span className="text-gray-700">{currentContact.content.address}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <MdOutlineCall className="w-5 h-5 text-red-500" />
                <span className="font-medium">{currentContact.content.phone}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <CiMail className="w-5 h-5 text-red-500" />
                <span className="text-blue-600 font-medium">{currentContact.content.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorsRedressal;