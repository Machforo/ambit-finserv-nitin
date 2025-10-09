import React, { useState } from "react";

//New
import one from "@/src/assets/images/LeaderShip/Abhijeet Kumar Singh.jpg";
import two from "@/src/assets/images/LeaderShip/Abhishek Lohia.jpg";
import three from "@/src/assets/images/LeaderShip/Ameet Parikh.jpg";
import four from "@/src/assets/images/LeaderShip/Amit Shukla.png";
import five from "@/src/assets/images/LeaderShip/Dwijal Dave.jpg";
import six from "@/src/assets/images/LeaderShip/Hansraj Thakur.jpg";
import seven from "@/src/assets/images/LeaderShip/KM.png";
import eight from "@/src/assets/images/LeaderShip/Kaushik Khanna.jpg";
import nine from "@/src/assets/images/LeaderShip/Meenal Talesara.jpg";
import ten from "@/src/assets/images/LeaderShip/Navin Mishra.jpg";
import eleven from "@/src/assets/images/LeaderShip/Prateek Garg.png";
import twelve from "@/src/assets/images/LeaderShip/p.png";
import thirteen from "@/src/assets/images/LeaderShip/Sanjay Agarwal.jpg";
import fourteen from "@/src/assets/images/LeaderShip/Sanjay Dhoka.jpg";
import fifteen from "@/src/assets/images/LeaderShip/SS.png";
import sixteen from "@/src/assets/images/LeaderShip/shali.png";
import seventeen from "@/src/assets/images/LeaderShip/si.png";
import eighteen from "@/src/assets/images/LeaderShip/sukhjinder.png";
import nineteen from "@/src/assets/images/LeaderShip/Sunil Gulati.jpg";
import twenty from "@/src/assets/images/LeaderShip/Umashankar Nanjunda Iyer.jpg";
import twentyOne from "@/src/assets/images/LeaderShip/Vaseem Khan.jpg";
import twentyTwo from "@/src/assets/images/LeaderShip/Vikram Manwani.jpg";
import twentyThree from "@/src/assets/images/LeaderShip/VN.png";
import twentyFour from "@/src/assets/images/LeaderShip/ken.png";
import twentyfive from "@/src/assets/images/LeaderShip/ashok_wadhwa.png";
import twentySix from "@/src/assets/images/LeaderShip/anil_jaggia.png";
import twentySeven from "@/src/assets/images/LeaderShip/anil_mehta.png";
import priyankaKumari from "@/src/assets/images/LeaderShip/priyanka.jpg";

export default function LeaderShip() {
  const [selected, setSelected] = useState("board");
  const director = [
    // {
    //   name: "SANJAY SAKHUJA",
    //   post: "Non-Executive Chairman",
    //   src: fifteen,
    //   description: [
    //     "Mr. Sanjay Sakhuja oversees the Balance Sheet business of Ambit. He has been with Ambit Group for over 20 years. He led the Investment Banking Business as its first Non-Promoter CEO from 2009 to 2013. He started Ambit’s Principal Investment Business in 2013 and led it till 2017. Since 2018, he has been overseeing the Lending Business as Executive Chairman of Ambit Finvest. He continues to be an Executive Director at Ambit Private Limited, the holding Company.",

    //     "Prior to joining Ambit, Mr. Sakhuja worked with Lazard, Arthur Andersen, Indal, and Citibank. At Ambit, he has worked across verticals, including Banking, Financial Services, Insurance, Auto, FMCG, and Industrials, and has advised numerous local and global clients on Mergers and Acquisitions, Divestitures, and Fund-raising transactions.",

    //     "Mr. Sakhuja is a qualified Chartered Accountant and has also completed an Advanced Management Program from the Wharton Business School. He holds a B.A. (Hons) in Economics from St. Stephens College, Delhi.",
    //   ],
    // },
    {
      name: "ANIL JAGGIA",
      post: "Independent Director and Non-Executive Chairman and Chairman of IT Strategy Committee",
      src: twentySix,
      description: [
        "Anil Jaggia has close to four decades of expertise in Banking and Financial Services covering HDFC Bank, Centurion Bank of Punjab and Citi Bank. A senior banker with an impeccable leadership track record, Anil brings in considerable expertise in Information Technology, Risk Management, Finance, Customer Service, Operations, Financial inclusion, Enterprise Transformation, Quality Improvement, and Administration. He is presently an Advisor and Consultant in Financial Services sector.",

        "Anil is ex-Group Head and ex-Chief Information Officer of HDFC Bank. He is well known in the Banking Industry as a Technology leader who spearheaded HDFC Bank’s IT function at a market leadership position. At HDFC Bank, he also led the various other functions like Legal, Financial Inclusion, Quality and Customer Service . As Chief Operating Officer, he was responsible for IT, Finance, Operations & Legal functions and was part of the core leadership team which helped restructure and recapitalize Centurion Bank of Punjab. He has successfully executed three mergers, while integrating all business processes including IT system in record time. Anil has worked with Citibank in India, Singapore and USA in businesses covering Cash Management, International Trade, Foreign Exchanges & Derivatives, Asset Sale and Commercial Cards and worked across functional areas including Business Management, Product Management, Operations, Sales and Trading. He held the position of Head – Forex & Derivatives as his last assignment with Citi Bank in India.",

        "Currently on the Board of Ctrl S Datacenters Ltd and Epimoney Private Limited, He has been associated with Epimoney Pvt Ltd, a Fintech lending startup, since inception in 2016 and guided the company in a nascent sector through various business cycles and led the Risk Management and IT at the board level. Anil has previously served on the Boards of Yes Bank Ltd as an Independent Director where he headed the IT Strategy Committee and served on various other committees including risk Management. He has also served on the boards of SBI Cards and Payment Services Private Limited and HDB Financial Services Limited. While serving on the Board of HDB Services during its growth phase, Anil played a key role in guiding strategy, IT, Risk Management and Credit.",

        "He has also served on the Global Customer Advisory Board of IBM; and Global Customer Advisory Board of CISCO.",

        "He is a MBA (PGDM) from IIM Ahmedabad and B. Tech. from IIT Kanpur.",
      ],
    },

    {
      name: "SANJAY AGARWAL",
      post: "CEO and Whole Time Director",
      src: thirteen,
      description: [
        "Mr. Sanjay Agarwal is the Chief Executive Officer of Ambit Finvest Private Limited. Before joining Ambit Finvest, Mr. Agarwal established Finmax Credit and Finance Pvt. Ltd., a retail NBFC that was later acquired by the Ambit group. Under his guidance, the SME Lending business has had remarkable growth in AUM i.e. CAGR of over 80% since September 2018.",

        "With nearly three decades of experience in the financial services industry, Mr. Agarwal exemplifies a strong entrepreneurial drive, exceptional business acumen, and robust credit underwriting skills.",

        "Notably, during his tenure at Yes Bank, he successfully built an MSME lending book worth over INR 18,000 crore, disbursing loans exceeding INR 35,000 crore. He established and expanded the MSME lending team of over 800 members, extending Yes Bank's reach by 110 locations.",

        "While serving as the Head of Risk at Standard Chartered Bank, Mr. Agarwal played a pivotal role in the introduction of the Unsecured Business Loan Product for SMEs. This product has now become a standard lending template in the industry.",

        "Moreover, he has held significant leadership positions in esteemed organizations such as Centurion Bank of Punjab, SIDBI, and SBI Commercial & International Bank Ltd.",

        "Throughout his illustrious career, Mr. Agarwal has facilitated the disbursal of over INR 1 Lakh Crore in loans within the MSME lending space, showcasing his deep expertise and remarkable contributions to the industry.",

        "In 2010, ICAI had conferred him with the prestigious “Professional Achievers Award” for his exceptional achievements as a professional. In 2015, he was honoured with a Certificate of Recognition for enhancing the brand image of ICAI.",

        "Mr. Sanjay Agarwal is a Chartered Accountant (Rank holder) from The Institute of Chartered Accountants of India and a Cost Accountant from The Institute of Cost and Works Accountants of India and has a Bachelor's degree in Commerce from Mohanlal Sukhadia University, Udaipur, Rajasthan.",
      ],
    },
    {
      name: "VIKRANT NARANG",
      post: "Deputy CEO and Whole Time Director",
      src: twentyThree,
      description: [
        "Mr. Vikrant Narang is the Deputy CEO of Ambit Finvest Private Limited. He has played a pivotal role in building the Retail SME Business at Ambit Finvest, including setting up credit and operational policies and processes, rolling out the branch expansion strategy, portfolio management, and treasury operations.",

        "Mr. Narang has more than two and a half decades of experience in the financial services industry across building retail MSME business, corporate finance, debt and equity capital markets, and structured capital raising solutions. Prior to joining Ambit, he was a senior member of the KKR (NBFC) business, where he originated and underwrote numerous lending transactions. Previously, he was a Director at Barclays Capital (Investment Banking), responsible for client coverage across large Indian Groups, mid-market clients, and financial sponsors. Mr. Narang also worked in the Investment Banking division at ABN AMRO Bank and PwC. He has managed relationships across industries and diligence and managed portfolios for several years while being part of KKR, Barclays, and ABN AMRO. Extensive specialized experience across structured credit, acquisition financing, syndicated loans, and corporate finance advisory in onshore and offshore markets.",

        "He is a member of the National Forum on NBFCs and HFCs of the Confederation of Indian Industry (CII) and the National Committee on NBFCs of the Federation of Indian Chambers of Commerce and Industry (FICCI).",

        "Mr. Vikrant holds B.A. (Hons.) Economics from SRCC, University of Delhi. He is also a qualified Chartered Accountant from the Institute of Chartered Accountants of India.",
      ],
    },
    {
      name: "SANJAY DHOKA",
      post: "COO, CFO and Whole Time Director",
      src: fourteen,
      description: [
        "Mr. Sanjay Dhoka is the Chief Operating Officer (COO) & Chief Financial Officer (CFO) of Ambit Finvest Private Limited. He is part of the senior leadership team at Ambit Finvest and plays a key role in business planning and strategic decisions. Mr. Dhoka leads the Operations, Finance & Accounts, Treasury, Admin, Regulatory Compliance, and Internal Control functions at Ambit Finvest. He also manages the company’s relationship with its various stakeholders.",

        "Mr. Dhoka has around 30 years of cross-functional expertise from NBFCs to stockbroking and manufacturing and mining industries. He has worked at major companies such as Karvy Financial Services, the Anand Rathi Group, the Aditya Birla Group, and SOCGEN-Crosby Securities. Since 2010, he has been associated with the Ambit Group.",

        "He has played an instrumental role in setting up and growing the NBFC arm of Ambit Group and has also been a member of the Board of the company since May 2011. He is a qualified Chartered Accountant from The Institute of Chartered Accountants of India and possesses a Bachelor's degree in Commerce from the University of Ajmer, Rajasthan.",
      ],
    },
    // {
    //   name: "K M JAYARAO",
    //   post: "Independent Director and Chairman of Risk Management Committee and IT Strategy Committee",
    //   src: seven,
    //   description: [
    //     "Mr. K M Jayarao is a career banker and held various senior positions at ICICI Bank Limited. He superannuated from ICICI Bank in 2017 after serving the institution for about 35 years. Post his retirement, he joined Ambit Flowers Asset Reconstruction Company Limited (a joint venture company of Ambit Pvt. Ltd. and JC Flowers, USA) as Executive Vice Chairman to spearhead the company’s plans to raise an offshore fund, acquire assets from banks, and help create value through various resolution strategies.",

    //     "Mr. Jayarao has vast experience in Corporate Banking, Project Finance, Corporate Debt Restructuring, and Risk Management. He headed the Special Asset Management Group (SAMG) in ICICI Bank and was involved in several Corporate Debt Restructurings, one-time settlements, asset sales, and recoveries through courts. Mr. Jayarao was also a member of the sub-committee of the RBI that issued the operational guidelines for ARCs. He headed the Risk Management Group of the bank and its banking subsidiaries, significantly expanding the role of risk management during this period. Mr. Jayarao was also appointed as a Nominee Director of the bank on several corporate boards. He retired from the services of the bank on 31st March 2017.",

    //     "Currently, Mr. Jayarao is a member of the Board of Directors of Ambit Finvest Private Limited and a member of the expert committee of ICICI Prudential Real Estate Fund and Corporate Credit Opportunities Fund.",

    //     "Mr. K M Jayarao has a bachelor's degree in Mechanical Engineering and attended management programs conducted by the University of Michigan School of Executive Education Centre and JP Morgan.",
    //   ],
    // },


    {
      name: "ANIL MEHTA",
      post: "Independent Director and Chairman of Risk Management Committee",
      src: twentySeven,
      description: [
        "Anil Mehta is a financial services veteran with over 40 years of experience across diverse businesses. An MBA graduate from SP Jain Institute, Anil has a profound knowledge of the mortgage, banking & insurance sectors. He is recognized for his pivotal role as the co-founder of India Shelter Finance Corporation Ltd. Founded in 2010, India Shelter became a leading housing finance company with a mission to enhance housing access for middle and lower-income segments. His strategy included developing a unique lending model focused on borrowers without regular income or credit history and leveraging technology to streamline operations.",

        "The company successfully raised capital from marquee PE investors followed by a successful IPO in 2023, after which Anil handed over the management to a professional CEO.",

        "His career includes key positions at Max Life Insurance, ANZ Banking Group, Bank of America, and American Express, where he led consumer credit and business functions, fostering innovation and growth.",
      ],
    },




    {
      name: "SHALINI KAMATH",
      post: "Independent Director and Chairperson of Nomination and Remuneration Committee and Corporate Social Responsibility Committee",
      src: sixteen,
      description: [
        "Shalini Kamath is an Independent Director, Transformation Strategist, and Executive Coach.",

        "Her Board positions include Abbott India, Borosil Glassworks, Johnson Controls - Hitachi, Maple Infra InvIT, Ambit Finvest, TRRAIN, and CSCGA.",

        "As a Transformation Strategist, she assists organizations through their change and transformation journey to enhance productivity, efficiency, processes, systems, and organizational culture. She is a certified and practicing Executive Coach, having completed numerous assignments across Financial Services, Logistics, Agri, Manufacturing, and Consumer industries.",

        "Her Human Resources career spans close to a decade and a half with Group HR Head positions for Chevron Texaco India (Oil & Gas), Star India (Media & Entertainment), KPMG India (Consulting, Audit & Taxation), and Ambit Holdings (Financial Services & Investment Banking). Prior to her roles in HR, Shalini was the Deputy Marketing Director at Raytheon India, responsible for Business Development of large multi-million dollar programs in the areas of Defense & Commercial Electronics.",

        "Shalini began her working career in Zambia and Botswana in Southern Africa. Over a decade, she worked with the governments of both countries and acquired extensive experience in tripartite partnership projects related to community-oriented income generation programs.",
      ],
    },

    {
      name: "ASHOK WADHWA",
      post: "Non-Executive Director, Ambit Finvest",
      post2: "Group Chief Executive Officer, Ambit",
      src: twentyfive,
      description: [
        "Ashok Wadhwa is the Non-Executive Director of Ambit Finvest Private Limited and Group Executive Officer of Ambit. Ashok founded Ambit in 1997 and has been responsible for building Ambit into one of India's premier full-service Investment Banks.",

        "Alongside Ambit, he co-founded RSM & Co., a tax advisory firm. He built RSM into a world-class Indian consulting house over a decade, which then merged with PricewaterhouseCoopers in 2007. Widely regarded as an incisive investment banker, Ashok has steered a broad gamut of transactions across sectors and geographies.",

        "He is the recipient of several awards, including the Priyadarshini Academy award for Outstanding Contribution in the field of Financial Management. Before founding Ambit, Ashok was Managing Partner, Arthur Andersen, Mumbai. He is very active in industry forums and has in the past served as President of Bombay Chambers of Commerce and Industry (BCCI), Member, Managing Committee, Federation of Indian Chambers of Commerce and Industry (FICCI) and Member, Managing Committee, Young Presidents’ Organization (YPO).",

        "Ashok is a Chartered Accountant and Law graduate from the University of Mumbai.",
      ],
    },

    {
      name: "AMEET PARIKH",
      post: "Non-Executive Director and Chairman of Audit Committee",
      src: three,
      description: [
        "Mr. Ameet Parikh is the Managing Partner of Morphis Business Advisory, a successor to Tranzmute Capital & Management, a company he co-founded in 2011. Ameet is a Chartered Accountant from The Institute of Chartered Accountants of India and a law graduate with over 34 years of professional services experience.",

        "After qualifying as a CA in 1984, Ameet started his career with Arthur Andersen during its start-up phase in India. He held leadership positions at Arthur Andersen and Ernst & Young.",

        "Mr. Parikh founded Axis Risk Consulting, an independent and focused risk consulting organisation, which was acquired by Genpact (NYSE: G), a US$ 2.5 billion company. He continued to serve as Axis’s Managing Director until 2010 and expanded the practice to Genpact’s global clients across several countries.",

        "Mr. Parikh has served companies principally in the Health and Life Sciences, Manufacturing, Technology Services, Business Process Outsourcing, and Advertising industries.",
      ],
    },

    // {
    //   name: "KENTARO KONISHI",
    //   post: "Non-Executive Director",
    //   src: twentyFour,
    //   description: [
    //     "Kentaro Konishi has held multiple management positions over the past eight years. From 2015 to 2018, he served as the CEO of Daiwa Capital Markets India, overseeing their operations in equity broking and investment banking in India. Between 2018 and 2019, he led their Shanghai operations, focusing on M&A advisory services in China. Following this, from 2019 to 2022, he held the position of President at Daiwa Cathay Capital Markets, managing equity broking activities in Taiwan. Between 2022 and 2024, he served as Deputy President of Daiwa Capital Markets Singapore Ltd, where the company conducts operations in equity broking, fixed income, wealth management, and investment banking operations. Since 2024, he serves as a Head of International Business Planning Dept in Daiwa Securities Group Co. Ltd.",
    //   ],
    // },
  ];
  const advisor = [
    {
      name: "SUNIL GULATI",
      post: "Senior Advisor",
      src: nineteen,
      description: [
        "Mr.  Sunil Gulati is an external advisor to Ambit Finvest.",
        "He has four decades of global experience in the financial services industry across corporate & investment banking, retail banking, risk management and corporate strategy.",

        "He is the Chairman of SBI Mutual Fund Trustee Co, Kinara Capital, Arthan Finance and Merisis Advisors and an Independent Director on the Boards of NBFCs such as Fedfina; Samunnati Finance; and Perfios Account Aggregators and Kauvery Hospitals. He has been the Chairman of Fincare Small Finance Bank and was on the Board of PNB MetLife Insurance for 2 stints. He is a member of SEBI's Advisory Committee on Mutual Funds and is a Charter Member of TiE, Mumbai and their Fintech Special Interest Group. He is also a Senior Advisor to Adani Capital, Freo, Velocity and WEH Ventures. ",

        "He has been a key member of the management teams at RBL Bank Ltd, Yes Bank, ING Group and Bank of America at the stage of their rapid growth and transformation and establishment as mainstream players in the Indian Banking industry. His last role was as the Chief Risk Officer of RBL Bank Ltd.",

        "Mr. Gulati holds a Post Graduate Diploma in Management from Indian Institute of Management (IIM), Ahmedabad and a Bachelor in Technology (BTech) from Indian Institute of Technology (IIT), Delhi.",
      ],
    },
  ];

  const KeyManagement = [
    //old

    // {
    //   name: "SANJAY SAKHUJA",
    //   post: "Non-Executive Chairman",
    //   src: fifteen,
    //   description: [
    //     "Mr. Sanjay Sakhuja oversees the Balance Sheet business of Ambit. He has been with Ambit Group for over 20 years. He led the Investment Banking Business as its first Non-Promoter CEO from 2009 to 2013. He started Ambit’s Principal Investment Business in 2013 and led it till 2017. Since 2018, he has been overseeing the Lending Business as Executive Chairman of Ambit Finvest. He continues to be an Executive Director at Ambit Private Limited, the holding Company.",

    //     "Prior to joining Ambit, Mr. Sakhuja worked with Lazard, Arthur Andersen, Indal, and Citibank. At Ambit, he has worked across verticals, including Banking, Financial Services, Insurance, Auto, FMCG, and Industrials, and has advised numerous local and global clients on Mergers and Acquisitions, Divestitures, and Fund-raising transactions.",

    //     "Mr. Sakhuja is a qualified Chartered Accountant and has also completed an Advanced Management Program from the Wharton Business School. He holds a B.A. (Hons) in Economics from St. Stephens College, Delhi.",
    //   ],
    // },
    {
      name: "SANJAY AGARWAL",
      post: "CEO and Whole Time Director",
      src: thirteen,
      description: [
        "Mr. Sanjay Agarwal is the Chief Executive Officer of Ambit Finvest Private Limited. Before joining Ambit Finvest, Mr. Agarwal established Finmax Credit and Finance Pvt. Ltd., a retail NBFC that was later acquired by the Ambit group. Under his guidance, the SME Lending business has had remarkable growth in AUM i.e. CAGR of over 80% since September 2018.",

        "With nearly three decades of experience in the financial services industry, Mr. Agarwal exemplifies a strong entrepreneurial drive, exceptional business acumen, and robust credit underwriting skills.",

        "Notably, during his tenure at Yes Bank, he successfully built an MSME lending book worth over INR 18,000 crore, disbursing loans exceeding INR 35,000 crore. He established and expanded the MSME lending team of over 800 members, extending Yes Bank's reach by 110 locations.",

        "While serving as the Head of Risk at Standard Chartered Bank, Mr. Agarwal played a pivotal role in the introduction of the Unsecured Business Loan Product for SMEs. This product has now become a standard lending template in the industry.",

        "Moreover, he has held significant leadership positions in esteemed organizations such as Centurion Bank of Punjab, SIDBI, and SBI Commercial & International Bank Ltd.",

        "Throughout his illustrious career, Mr. Agarwal has facilitated the disbursal of over INR 1 Lakh Crore in loans within the MSME lending space, showcasing his deep expertise and remarkable contributions to the industry.",

        "In 2010, ICAI had conferred him with the prestigious “Professional Achievers Award” for his exceptional achievements as a professional. In 2015, he was honoured with a Certificate of Recognition for enhancing the brand image of ICAI.",

        "Mr. Sanjay Agarwal is a Chartered Accountant (Rank holder) from The Institute of Chartered Accountants of India and a Cost Accountant from The Institute of Cost and Works Accountants of India and has a Bachelor's degree in Commerce from Mohanlal Sukhadia University, Udaipur, Rajasthan.",
      ],
    },
    {
      name: "VIKRANT NARANG",
      post: "Deputy CEO and Whole Time Director",
      src: twentyThree,
      description: [
        "Mr. Vikrant Narang is the Deputy CEO of Ambit Finvest Private Limited. He has played a pivotal role in building the Retail SME Business at Ambit Finvest, including setting up credit and operational policies and processes, rolling out the branch expansion strategy, portfolio management, and treasury operations.",

        "Mr. Narang has more than two and a half decades of experience in the financial services industry across building retail MSME business, corporate finance, debt and equity capital markets, and structured capital raising solutions. Prior to joining Ambit, he was a senior member of the KKR (NBFC) business, where he originated and underwrote numerous lending transactions. Previously, he was a Director at Barclays Capital (Investment Banking), responsible for client coverage across large Indian Groups, mid-market clients, and financial sponsors. Mr. Narang also worked in the Investment Banking division at ABN AMRO Bank and PwC. He has managed relationships across industries and diligence and managed portfolios for several years while being part of KKR, Barclays, and ABN AMRO. Extensive specialized experience across structured credit, acquisition financing, syndicated loans, and corporate finance advisory in onshore and offshore markets.",

        "He is a member of the National Forum on NBFCs and HFCs of the Confederation of Indian Industry (CII) and the National Committee on NBFCs of the Federation of Indian Chambers of Commerce and Industry (FICCI).",

        "Mr. Vikrant holds B.A. (Hons.) Economics from SRCC, University of Delhi. He is also a qualified Chartered Accountant from the Institute of Chartered Accountants of India.",
      ],
    },
    {
      name: "SANJAY DHOKA",
      post: "COO, CFO and Whole Time Director",
      src: fourteen,
      description: [
        "Mr. Sanjay Dhoka is the Chief Operating Officer (COO) & Chief Financial Officer (CFO) of Ambit Finvest Private Limited. He is part of the senior leadership team at Ambit Finvest and plays a key role in business planning and strategic decisions. Mr. Dhoka leads the Operations, Finance & Accounts, Treasury, Admin, Regulatory Compliance, and Internal Control functions at Ambit Finvest. He also manages the company’s relationship with its various stakeholders.",

        "Mr. Dhoka has around 30 years of cross-functional expertise from NBFCs to stockbroking and manufacturing and mining industries. He has worked at major companies such as Karvy Financial Services, the Anand Rathi Group, the Aditya Birla Group, and SOCGEN-Crosby Securities. Since 2010, he has been associated with the Ambit Group.",

        "He has played an instrumental role in setting up and growing the NBFC arm of Ambit Group and has also been a member of the Board of the company since May 2011. He is a qualified Chartered Accountant from The Institute of Chartered Accountants of India and possesses a Bachelor's degree in Commerce from the University of Ajmer, Rajasthan.",
      ],
    },
  ];
  const SME = [
    {
      name: "KAUSHIK KHANNA",
      post: "Chief Risk Officer",
      src: eight,
      description: [
        "Mr. Kaushik Khanna is the Chief Risk Officer at Ambit Finvest.",
        "He has more than two decades of experience in the MSME lending space across various roles including Credit Underwriting, Credit Risk, and Enterprise Risk Management, Portfolio Management, Policy and Process Formulation, and Fraud Management. Throughout his illustrative career, he has also done significant work in digitalization and automation of business processes.",
        "Prior to joining Ambit, he worked with Clix Capital as the Chief Credit Officer for Retail Assets. Previously, he has held significant positions at Religare Finvest and ICICI Bank. Mr. Khanna is a Chartered Accountant and holds a Masters in Business Finance degree from ICAI. He holds a Bachelors of Commerce degree from DAV College.",
      ],
    },

    {
      name: "Sukhjinder Singh",
      post: "Chief Distribution Officer - SME LAP",
      src: eighteen,
      description: [
        "Sukhjinder Singh is the Chief Distribution Officer - SME LAP at Ambit Finvest Private Limited.",
        "He has nearly two decades of rich experience in mortgages and housing loan lending in the BFSI space, holding various roles in sales distribution, product management, P&L handling, strategy planning and execution, business relationship management, and cross-selling.",
        "Prior to joining Ambit Finvest, he worked with AU Small Finance Bank (erstwhile Fincare Small Finance Bank), where he launched the affordable housing loan product for the bank and successfully steered the portfolio to a new scale as National Sales Manager. Previously, he held significant positions at IndusInd Bank, HDFC Bank (eCBOP), and Citifinancial.",
        "Sukhjinder has completed his MBA in Marketing and Finance from the Indian Institute of Planning and Management, New Delhi.",
      ],
    },
    {
      name: "Prateek Garg",
      post: "Chief Business Officer - Alternate Channel",
      src: eleven,
      description: [
        "Mr. Prateek Garg heads the Unsecured-Prime Business, along with Banking Correspondent/Co-lending Partnerships and the Digital Lending Business at Ambit Finvest.",
        "He has over 13 years of experience in the lending space, with extensive experience in Mid & Large Corporate Loan Origination, Syndication, Structured Credit, and Securitization of MSME loans. He has played an instrumental role in setting up the Banking Correspondent/Co-lending Channel and Securitization businesses for secured and unsecured loan products.",
        "Before joining Ambit, he worked with Barclays Bank, Yes Bank, and Clix Capital.",
        "Mr. Garg holds an MBA from IIM Mumbai (Erstwhile NITIE) and a Bachelor of Engineering (Hons.) from BITS Pilani. He is also a Chartered Financial Analyst from the CFA Institute, USA.",
      ],
    },

    {
      name: "Subramaniam Iyer",
      post: "Chief Business Officer - Vehicle Finance",
      src: seventeen,
      description: [
        "Mr. Subramaniam Iyer heads the Vehicle Finance business at Ambit Finvest.",
        "He has more than two decades of experience in the Vehicle Finance space. His expertise spans across Strategic Planning, Sales & Marketing, Collections, Business Development, Client Management, and Channel Management. He spearheaded the establishment and growth of Ambit Finvest's Vehicle Finance business and its multiple product lines, including Used Commercial Vehicle loans, Used Car Loans, and Used Tractor loans, since inception.",
        "Prior to joining Ambit, he held substantial positions at IIFL Finance, Poonawalla Fincorp (erstwhile Magma Fincorp), and GE Capital.",
        "Mr. Iyer is a Gold Medalist in engineering (B.E Production) and has undertaken leadership programs from IIM-A and IIM-C.",
      ],
    },
    {
      name: "Vikram Manwani",
      post: "Chief Business Officer - Institutional Business",
      src: twentyTwo,
      description: [
        "Mr. Vikram Manwani heads the Institutional Lending business at Ambit Finvest.",
        "He has more than 16 years of experience in the lending space with expertise spanning Sales & Marketing, Business Development, Credit Underwriting, Business Analytics, and Collections. He has been through multiple roles in both MSME and Corporate lending segments in Supply Chain business and Structured Debt. Mr. Manwani has been instrumental in setting up and scaling the Institutional lending business at Ambit Finvest.",
        "Prior to joining Ambit, he worked with ABN Amro Bank, Royal Bank of Scotland, and Yes Bank.",
        "Mr. Manwani has completed his MBA from Devi Ahilya Vishwavidyalaya. He also holds a degree in B.Com (Hons) from the School of Economics, DAVV Indore. He has also undertaken a leadership program from IIM-Calcutta.",
      ],
    },
    {
      name: "Amit Shukla",
      post: "Chief Technology Officer",
      src: four,
      description: [
        "Mr. Amit Shukla is the Chief Technology Officer (CTO) at Ambit Finvest.",
        "Amit has around two decades of extensive experience in the technology space within the BFSI industry. His expertise spans Solution Architecture, Product Development, Engineering, Consulting, Support, Automation, Artificial Intelligence, Data Science, and Cybersecurity. His proficiency covers various areas.",
      ],
    },
    {
      name: "Dwijal Dave",
      post: "Chief Collection Officer",
      src: five,
      description: [
        "Mr. Dwijal Dave heads the Collections function at Ambit Finvest.",
        "He has more than two decades of experience in the lending space, with expertise spanning Collections, Process Formulation, and Automation, and has rich experience managing portfolios across rural and urban markets for both secured and unsecured product suites.",
        "Before joining Ambit Finvest, he held significant positions with SMFG India, Nissan Renault Financial Services, Volkswagen Finance, HDFC Bank Ltd., GE Money, and Citifinancial.",
        "Mr. Dave holds an MBA from the Indian Institute of Planning and Management.",
      ],
    },
    {
      name: "Abhishek Lohia",
      post: "Head - Treasury",
      src: two,
      description: [
        "Mr. Abhishek Lohia heads the Treasury function at Ambit Finvest.",
        "He has around 15 years of experience in Treasury, with expertise spanning Fund Raising, Liquidity Management, Relationship Management across investor classes, Co-lending, and Securitization.",
        "Before joining Ambit Finvest, he worked with Fedbank Financial Services as Head Resource Mobilisation, where he played a key role in implementing process automation for the Treasury function. Prior to Fedbank, he worked with Hero Fincorp and Srei Equipment Finance Pvt. Ltd.",
        "Mr. Lohia holds an MBA in Finance from IBS, Hyderabad, and Diploma in Treasury & Risk management from IIBF.",
      ],
    },


    // {
    //   name: "Hansraj Thakur",
    //   post: "Head of Secured-Prime LAP and Education K-12 Business",
    //   src: six,
    //   description: [
    //     "Mr. Hansraj Thakur heads the Secured-Prime LAP and Education K-12 business at Ambit Finvest.",
    //     "He has more than 25 years of experience in Wholesale Banking, Mid-Market, and MSME lending, with a proven track record of scaling and managing sustainable and profitable businesses.",
    //     "Prior to joining Ambit, he worked with Indostar Capital as Head of Secured and Unsecured MSME Business, where he was instrumental in setting up and scaling the MSME business to an AUM of ₹2500+ crores. Previously, he worked with Standard Chartered Bank as Head - India & South Asia Business for Medium and Small Businesses, where he managed an asset book of ₹12000+ crores and a liability book of ₹3500+ crores. He has also held the position of Head SME at IDFC Bank and worked with other organisations such as Global Trust Bank, Development Credit Bank, and Shriram Investment Services.",
    //     "Mr. Thakur has completed his MBA from Chetana’s Institute of Management & Research. He also holds a degree in B.com from Rizvi College.",
    //   ],
    // },
    // {
    //   name: "Umashankar Iyer",
    //   post: "Head of Unsecured-Direct Business",
    //   src: twenty,
    //   description: [
    //     "Mr. Umashankar Iyer heads the Unsecured-Direct Business at Ambit Finvest.",
    //     "He has more than 25 years of experience in the lending industry, with expertise spanning Sales, Portfolio Management, Product Management, and Channel management.",
    //     "Prior to joining Ambit, he worked with Kinara Capital as Head of Sales. Previously, he held substantial positions at Muthoot Fincorp, Fullerton India, and Shriram Transport Finance.",
    //     "Mr. Iyer completed his MBA from Adam Smith University (UK) and Vinayaka University. He earned his Bachelor of Science in Electronics from Bangalore University.",
    //   ],
    // },
    {
      name: "Premankur Jana",
      post: "Chief Analytics Officer and Chief Marketing Officer",
      src: twelve,
      description: [
        "Mr. Premankur Jana heads the Business Intelligence Unit and the Marketing function at Ambit Finvest.",
        "He has more than 13 years of experience in the lending space across diverse roles like Credit Underwriting and Loan Origination across MSME, Mid and Large Corporate segments, Syndication, Structured Finance, Strategy, Marketing, and Business Intelligence & Analytics functions. He has played a pivotal role in setting up and scaling the Marketing Function and executing several Strategic and Digital Transformation projects.",
        "Before joining Ambit Finvest, he worked with L&T Finance, Axis Bank, and Wipro Technologies.",
        "Mr. Jana holds an MBA from SP Jain Institute of Management and Research, Mumbai, and a degree in Bachelor of Technology from West Bengal University of Technology.",
      ],
    },
    {
      name: "Vaseem Khan",
      post: "Head - Operations",
      src: twentyOne,
      description: [
        "Mr. Vaseem Khan heads the Operations function at Ambit Finvest.",
        "He has over 18 years of experience in the lending space, with expertise spanning Operations, Process Engineering, and Automation. He has been instrumental in automating key processes and re-engineering the ecosystem to make the entire operations process paperless.",
        "Before joining Ambit Finvest, he worked with Anand Rathi Global Finance, A K Capital Finance, and Centrum Financial Services.",
        "Mr. Khan holds an MBA from the Institute of Technology and Management (ITM) and a B.Com from the University of Mumbai.",
      ],
    },
    {
      name: "Meenal Talesara",
      post: "Chief Compliance Officer",
      src: nine,
      description: [
        "Ms. Meenal Talesara heads the Secretarial and Compliance function at Ambit Finvest.",
        "She has over 15 years of experience with expertise spanning Company Law, RBI regulations, and SEBI LODR regulations. She has an extensive background in handling corporate secretarial and regulatory frameworks for NBFC businesses.",
        "Before joining Ambit Finvest, she worked with Karvy Financial Services Ltd., Garagepreneurs Internet Pvt. Ltd. (Slice), and Sahayata Microfinance Pvt. Ltd.",
        "Ms. Talesara is a qualified Company Secretary and has a diploma in Finance from Symbiosis Centre for Distance Learning. She holds a Bachelor's degree in Commerce from Mohanlal Sukhadia University.",
      ],
    },
    {
      name: "Priyanka Kumari",
      post: "Head - Human Resources",
      src: priyankaKumari,
      description: [
        "Ms. Priyanka heads the Human Resources function at Ambit Finvest.",
        "She has over 13 years of extensive experience in BFSI sector. Priyanka has successfully led initiatives across talent acquisition, HR automation and analytics. She has been instrumental in transforming businesses through cutting edge technology and people processes and continues to redefine the role of HR in an agile work environment. Before joining Ambit Finvest, she has worked with Piramal Finance, Yes Bank, ICICI Bank. Ms. Kumari holds PGDM – HR from Balaji Institute of Modern Management, Pune.",
      ],
    },

    {
      name: "Abhijeet Kumar Singh",
      post: "Head - Alliances",
      src: one,
      description: [
        "Mr. Abhijeet Singh heads the Strategic Alliances function at Ambit Finvest.",
        "He has more than 15 years of experience in the lending space, with expertise spanning Credit Underwriting, Sales, and Structured Finance, and has played an instrumental role in credit automation and setting up the scorecard-based underwriting ecosystem.",
        "Before joining Ambit Finvest, he worked with South Indian Bank, Yes Bank, and Fintree Finance.",
        "Mr. Singh holds an MBA from Alliance Business School. He has also attended leadership and digital transformation courses at IIM-Ahmedabad.",
      ],
    },
    // {
    //   name: "Navin Mishra",
    //   post: "Head - Human Resources",
    //   src: ten,
    //   description: [
    //     "Mr. Navin heads the Human Resources function at Ambit Finvest.",
    //     "He has over 18 years of extensive experience across Banking and Financial Services, Fintech, Technology & IT/ITES space, with expertise in Talent Acquisition, Talent Management, Performance Management, Employee Relations, and Learning and Development. He has been instrumental in designing and implementing retention programs to optimise the talent pipeline and providing value advisory in various aspects of talent and people strategy.",
    //     "Before joining Ambit Finvest, he held significant positions with Fedbank Financial Services Ltd, DMI Finance Pvt Ltd, Sun Life Financial Services, Metlife, and GE Capital.",
    //     "Mr. Mishra holds an MBA from Jaipur National University and a Bachelor of Arts degree from Delhi University.",
    //   ],
    // },
  ];
  return (
    <div id="leadership" className="w-screen">
      <div className="max-w-6xl mx-auto my-10">
        {/* <div className="text-center text-3xl font-medium uppercase">
          Our Leadership
        </div> */}
        <p className="font-semibold text-center text-4xl uppercase">
          <span className="font-normal ">Management</span> Team
        </p>
        <div className="mt-4 flex justify-center">
          <div className="md:flex md:flex-row justify-center md:w-[1048.4px] md:h-[50px] md:border md:rounded-full md:bg-gray-300">
            <div
              onClick={() => setSelected("board")}
              className={`h-[50px] w-[262.1px]  flex justify-center  border md:border-none rounded-full md:rounded-none  text-lg items-center cursor-pointer ${
                selected === "board" && "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              BOARD OF DIRECTORS
            </div>
            <div
              onClick={() => setSelected("keyManagement")}
              className={`h-[50px] w-[262.1px] border md:border-none rounded-full md:rounded-none  flex justify-center text-lg items-center cursor-pointer ${
                selected === "keyManagement" &&
                "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              KEY MANAGEMENT
            </div>

            <div
              onClick={() => setSelected("SME")}
              className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none  flex justify-center items-center text-lg cursor-pointer ${
                selected === "SME" && "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              LEADERSHIP TEAM
            </div>
            <div
              onClick={() => setSelected("advisors")}
              className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none   flex justify-center text-lg items-center cursor-pointer ${
                selected === "advisors" &&
                "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              ADVISORS
            </div>
          </div>
        </div>
        {selected == "SME" &&
          SME.map((item, index) => (
            <div key={index}>
              <div className="md:flex md:space-x-10 space-y-4 md:space-y-0 w-full mt-10">
                <div className="w-full md:w-fit flex justify-center">
                  <img src={item.src?.src} className="h-[250px] w-[250px] " alt="img"/>
                </div>
                <div className="md:w-[60%] space-y-2 md:px-0 px-6">
                  <div className="text-3xl font-semibold uppercase">
                    {item.name}
                  </div>
                  <div className="font-medium uppercase">{item.post}</div>
                  <div>
                    {item.description.map((item, ind) => (
                      <p key={ind} className="my-2 text-justify">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full h-0.5 bg-gray-200 my-4"></div>
            </div>
          ))}
        {selected == "board" &&
          director.map((item, index) => (
            <div key={index}>
              <div className="md:flex md:space-x-10 space-y-4 md:space-y-0 w-full mt-10">
                <div className="w-full md:w-fit flex justify-center">
                  <img src={item.src.src} className="h-[250px] w-[250px] " />
                </div>
                <div className="md:w-[60%]  md:px-0 px-6">
                  <div className="text-3xl font-semibold uppercase mb-2">
                    {item.name}
                  </div>
                  <div className="font-medium uppercase">{item.post}</div>
                  <div className="font-medium uppercase">
                    {item?.post2 || ""}
                  </div>
                  <div>
                    {item.description.map((item, ind) => (
                      <p key={ind} className="my-2 text-justify">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full h-0.5 bg-gray-200 my-4"></div>
            </div>
          ))}
        {selected == "advisors" &&
          advisor.map((item, index) => (
            <div key={index}>
              <div className="md:flex md:space-x-10 space-y-4 md:space-y-0 w-full mt-10">
                <div className="w-full md:w-fit flex justify-center">
                  <img src={item.src.src} className="h-[250px] w-[250px] " />
                </div>
                <div className="md:w-[60%] space-y-2 md:px-0 px-6">
                  <div className="text-3xl font-semibold uppercase">
                    {item.name}
                  </div>
                  <div className="font-medium uppercase">{item.post}</div>
                  <div>
                    {item.description.map((item, ind) => (
                      <p key={ind} className="my-2 text-justify">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full h-0.5 bg-gray-200 my-4"></div>
            </div>
          ))}
        {selected == "keyManagement" &&
          KeyManagement.map((item, index) => (
            <div key={index}>
              <div className="md:flex md:space-x-10 space-y-4 md:space-y-0 w-full mt-10">
                <div className="w-full md:w-fit flex justify-center">
                  <img src={item.src.src} className="h-[250px] w-[250px] " />
                </div>
                <div className="md:w-[60%] space-y-2 md:px-0 px-6">
                  <div className="text-3xl font-semibold uppercase">
                    {item.name}
                  </div>
                  <div className="font-medium uppercase">{item.post}</div>
                  <div>
                    {item.description.map((item, ind) => (
                      <p key={ind} className="my-2 text-justify">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full h-0.5 bg-gray-200 my-4"></div>
            </div>
          ))}
      </div>
    </div>
  );
}
