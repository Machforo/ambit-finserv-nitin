import { BsPerson } from "react-icons/bs";
import { CiGlobe, CiLocationOn, CiMail } from "react-icons/ci";
import { MdOutlineCall } from "react-icons/md";
const InvestorsRedressal = ({ activeTab }) => {
  return (
    <div className="sm:w-[62vw] w-[90vw]">
      {activeTab === "a" && (
        <div className="bg-white mb-20 py-2 shadow-md border-l-4 border-red-500 pl-2 sm:w-[62vw] w-[90vw]">
          <h3 className="text-lg font-bold">Customer Service Team</h3>
          <p className="text-gray-600">
            If you have any questions or concerns about our services that
            require urgent intervention, please give us 15 working days to
            resolve them, you can get in touch with us in the following ways:
          </p>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            customercare@ambit.co
            <p></p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />

            <p>+91 91159 98000</p>
          </div>
        </div>
      )}
      {activeTab === "b" && (
        <div className="bg-white mb-20 py-2 shadow-md border-l-4 border-red-500 pl-2 sm:w-[62vw] w-[90vw]">
          <h3 className="text-lg font-bold">Nodal Officer</h3>
          <p className="text-gray-600">
            If the resolution provided at Level 1 does not meet your
            expectation, please give us 7 working days to resolve it, you can
            approach our Nodal Officer through any of our access channels
            mentioned below:
          </p>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Ms. Pratiksha Pawar</p>
          </div>{" "}
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />

            <p>nodalofficer.sme@ambit.co</p>
          </div>{" "}
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />

            <p>022-68410054</p>
          </div>
        </div>
      )}
      {activeTab === "c" && (
        <div className="bg-white mb-20 py-2 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">
            Principal Nodal Officer (PNO) Grievance Redressal Officer
          </h3>
          <p className="text-gray-600">
            If the resolution provided at Level 2 does not meet your
            expectation, please give us 7 working days to resolve it , you can
            approach our Principal Nodal Officer through any of our access
            channels mentioned below:
          </p>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Mr. Ganesh Shanbhag</p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            principalnodalofficer@ambit.co/ grievance.sme@ambit.co
            <p></p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />

            <p>022-68410080</p>
          </div>
        </div>
      )}
      {activeTab === "d" && (
        <div className="bg-white py-2 mb-20 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">
            Redressal of the Grievances as per the RBI Ombudsman Scheme
          </h3>
          <p className="text-gray-600">
            If after having followed Levels 1, 2 and 3 your issue remains
            unresolved or if you have not received a response within 30 days of
            lodging a complaint, you may approach the Banking Ombudsman
            appointed by the Reserve Bank of India.
          </p>
          <div className="flex items-center gap-2">
            <CiGlobe fill="red" className="w-4 h-4" />
            <p>https://cms.rbi.org.in</p>
          </div>{" "}
          <div className="flex items-center gap-2">
            <CiLocationOn fill="red" className="w-6 h-6" />

            <p>
              Centralised Receipt and Processing Centre at Centralised Receipt
              and Processing Centre, Reserve Bank of India, 4th Floor, Sector
              17, Chandigarh - 160017
            </p>
          </div>
        </div>
      )}
      <h4 className="text-xl mb-2"> Investors&#39; Redressal</h4>
      <hr /> <hr /> <hr />
      <div className="mt-4">
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Debenture Trustee</h3>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Mr. Jatin Chonani</p>
          </div>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Compliance Officer, Vistra ITCL (India) Limited</p>
          </div>
          <div className="flex items-center gap-2">
            <CiLocationOn fill="red" className="w-4 h-4" />
            <p>
              The IL & FS Financial Center, Plot C-22, G Block, 7th Floor,
              Bandra Kurla Complex Bandra (East), Mumbai - 400051
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />
            <p>+91 22 26593535</p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            <p>itclcomplianceofficer@vistra.com / www.vistraitcl.com</p>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">Registrar and Transfer Agent</h3>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Mr. Ganesh Jadhav</p>
          </div>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>
              Associate Vice President, MUFG Intime India Private Limited
              (erstwhile Link In time India Private Limited)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <CiLocationOn fill="red" className="w-4 h-4" />
            <p>
              247 Park, C 101, 1st Floor, LBS Marg, Vikhroli (W), Mumbai -
              400083
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />
            +91 22 49186000
            <p></p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            <p>debtca@linkintime.co.in / www.linkintime.co.in</p>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">
            Contact Person for Investor Grievances
          </h3>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Ms. Neha Gandhi</p>
          </div>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Company Secretary</p>
          </div>
          <div className="flex items-center gap-2">
            <CiLocationOn fill="red" className="w-4 h-4" />
            <p>
              A506-A510, Kanakia Wall Street, Andheri-Kurla Road, Chakala,
              Andheri (East) Mumbai - 400093
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />
            <p>022 - 68410001</p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            <p>investors.mld@ambit.co / afpl.compliance@ambit.co</p>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-white mb-4 shadow-md border-l-4 border-red-500 pl-2">
          <h3 className="text-lg font-bold">
            Contact Person for Investor Grievances
          </h3>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Ms. Divya Soni</p>
          </div>
          <div className="flex items-center gap-2">
            <BsPerson fill="red" className="w-4 h-4" />
            <p>Company Secretary</p>
          </div>
          <div className="flex items-center gap-2">
            <CiLocationOn fill="red" className="w-4 h-4" />
            <p>
              A506-A510, Kanakia Wall Street, Andheri-Kurla Road, Chakala,
              Andheri (East) Mumbai - 400093
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineCall fill="red" className="w-4 h-4" />
            <p>022 - 68410001</p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail fill="red" className="w-4 h-4" />
            <p>investors.mld@ambit.co / afpl.compliance@ambit.co</p>
          </div>
        </div>
      </div>
      {/* <div className="mt-3">
      <hr /> <hr /> <hr />
      <div className="mt-2 text-[22px]">Sachet Portal</div>
      <hr />
      <div className="mt-2">Portal Link :- <a className="text-blue-600" href="https://sachet.rbi.org.in/">https://sachet.rbi.org.in/</a></div>
      </div> */}
    </div>
  );
};

export default InvestorsRedressal;
