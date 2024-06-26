import React, { useState } from "react";

//New
import one from "@/src/assets/images/LeaderShip/Abhijeet Kumar Singh.jpg";
import two from "@/src/assets/images/LeaderShip/Abhishek Lohia.jpg";
import three from "@/src/assets/images/LeaderShip/Ameet Parikh.jpg";
import four from "@/src/assets/images/LeaderShip/Amit Shukla.jpg";
import five from "@/src/assets/images/LeaderShip/Dwijal Dave.jpg";
import six from "@/src/assets/images/LeaderShip/Hansraj Thakur.jpg";
import seven from "@/src/assets/images/LeaderShip/K M Jayarao.jpg";
import eight from "@/src/assets/images/LeaderShip/Kaushik Khanna.jpg";
import nine from "@/src/assets/images/LeaderShip/Meenal Talesara.jpg";
import ten from "@/src/assets/images/LeaderShip/Navin Mishra.jpg";
import eleven from "@/src/assets/images/LeaderShip/Prateek Garg.jpg";
import twelve from "@/src/assets/images/LeaderShip/Premankur Jana.png";
import thirteen from "@/src/assets/images/LeaderShip/Sanjay Agarwal.jpg";
import fourteen from "@/src/assets/images/LeaderShip/Sanjay Dhoka.jpg";
import fifteen from "@/src/assets/images/LeaderShip/Sanjay Sakhuja.jpg";
import sixteen from "@/src/assets/images/LeaderShip/Shalini Kamath.jpg";
import seventeen from "@/src/assets/images/LeaderShip/Subramaniam Iyer.jpg";
import eighteen from "@/src/assets/images/LeaderShip/Sukhjinder Singh Saini.jpg";
import nineteen from "@/src/assets/images/LeaderShip/Sunil Gulati.jpg";
import twenty from "@/src/assets/images/LeaderShip/Umashankar Nanjunda Iyer.jpg";
import twentyOne from "@/src/assets/images/LeaderShip/Vaseem Khan.jpg";
import twentyTwo from "@/src/assets/images/LeaderShip/Vikram Manwani.jpg";
import twentyThree from "@/src/assets/images/LeaderShip/Vikrant Narang.jpg";
import twentyFour from "@/src/assets/images/team/Kentaro_Konishi.jpg";
import twentyfive from "@/src/assets/images/LeaderShip/ashok_wadhwa.jpg"

export default function LeaderShip() {
  const [selected, setSelected] = useState("keyManagement");
  const director = [
    {
      name: "SANJAY SAKHUJA",
      post: "Executive Chairman",
      src: fifteen,
      description: [
        " Mr. Sanjay Sakhuja is the Executive Chairman of Ambit Finvest. He has been with the Ambit Group for over 20 years. He led the Investment Banking Business of Ambit Group as its first non-promoter CEO from 2009 to 2013. He started Ambit’s Principal Investment Business in 2013 and led it till 2017. Since 2018, he has been overseeing the lending business of Ambit Group as Executive Chairman of Ambit Finvest. He continues to be a Non-Executive Director at Ambit Pvt. Ltd., the parent company of Ambit Finvest. ",

        "Before joining Ambit, Mr. Sakhuja worked with Lazard, Arthur Andersen, Indal, and Citibank.",

        "Mr. Sakhuja is a qualified Chartered Accountant and has also completed an Advanced Management Program from the Wharton Business School. He holds a B.A. (Hons) in Economics from St. Stephens College, Delhi.",
      ],
    },
    {
      name: "SANJAY AGARWAL",
      post: "CEO, Ambit Finvest",
      src: thirteen,
      description: [
        " Mr. Sanjay Agarwal is the CEO of Ambit Finvest, formerly known as Finmax Credit and Finance Pvt Ltd., a retail NBFC founded by him and eventually acquired by the Ambit group. ",

        " With nearly three decades of experience in the financial services industry, Mr. Agarwal exemplifies strong entrepreneurial drive, sharp business acumen, and robust credit underwriting skills. ",

        " Notably, during his tenure at Yes Bank as Business Head for the MSME business, he built an MSME lending book worth over ₹18,000 crores, disbursing loans exceeding ₹35,000 crores. While serving as the Head of Risk at Standard Chartered Bank, Mr. Agarwal was instrumental in rolling out the Unsecured Business Loan Product for MSMEs, which is now used as a standard lending template across the industry. Moreover, he has held significant leadership positions in esteemed organisations such as Centurion Bank of Punjab, SIDBI, and SBI Commercial & International Bank Ltd.",
        " During his illustrative career so far, Mr. Agarwal has disbursed more than ₹1 lakh crores in loans in the MSME lending space, showcasing his deep expertise and remarkable contributions to the industry. ",

        " In 2010, ICAI conferred upon him the prestigious “Professional Achievers Award” for his exceptional achievements as a professional. In 2015, he was honoured with a Certificate of Recognition for enhancing the brand image of ICAI.",
        "Mr. Sanjay Agarwal is a Chartered Accountant (Rank holder) and Cost Accountant from The Institute of Cost and Works Accountants of India and has a Bachelor's degree in Commerce from Mohanlal Sukhadia University Udaipur Rajasthan.",
      ],
    },
    {
      name: "VIKRANT NARANG",
      post: "Deputy CEO",
      src: twentyThree,
      description: [
        "Vikrant Narang is Deputy CEO of Ambit Finvest Private Limited.",
        "He has almost two decades of experience in the financial service industry across MSME lending, corporate finance, debt and equity capital markets and structured capital raising solutions.",
        "Prior to joining Ambit, he was a senior member of the KKR (NBFC) business where he originated and underwrote numerous lending transactions. Previously, he was a Director at Barclays Capital (Investing Banking) and has also worked in the Investment Banking division at ABN AMRO Bank and PwC.",
        "Vikrant has played a pivotal role in building the Retail SME business at Ambit Finvest including setting up credit and operational policies and processes, rolling out the branch expansion strategy, portfolio management and treasury operations.",
        "He is a member of the National Forum on NBFCs and HFCs of the Confederation of Indian Industry (CII) and the National Committee on NBFCs of the Federation of Indian Chambers of Commerce and Industry (FICCI).",
        "Vikrant holds a Bachelor in Arts (BA) with honors in Economics from SRCC College, Delhi University. He is also a qualified Chartered Accountant from the Institute of Chartered Accountants of India.",
      ],
    },
    {
      name: "SANJAY DHOKA",
      post: "COO & CFO",
      src: fourteen,
      description: [
        "Mr. Sanjay Dhoka is the Chief Finance Officer (CFO) and Chief Operating Officer (COO) at Ambit Finvest.",

        " He has rich experience in various cross-functional and leadership roles in the BFSI sector and has been associated with the Ambit Group since 2010. Throughout his illustrious career spanning nearly three decades, he has worked across a wide spectrum of businesses and industries, ranging from NBFCs to stockbroking, as well as the manufacturing and mining industries.",

        " He has played a key role in building the Retail SME Business at Ambit Finvest, including setting up key functions like Treasury, Business Compliance, Finance, and Accounts. He is also part of some key strategic committees at Ambit Group.",

        "        Before joining Ambit, Mr. Dhoka held significant positions in the Anand Rathi Group and Karvy Financial Services. He played a pivotal role in building the NBFC business for both groups. Previously, he also held key leadership roles in the Aditya Birla Group and SocGen-Crosby Securities. ",

        "Mr. Dhoka is a Chartered Accountant and holds a Bachelor of Commerce degree from the University of Ajmer, Rajasthan.",
      ],
    },
    {
      name: "KM JAYARAO",
      post: "Independent Director",
      src: seven,
      description: [
        "K. M. JAYARAO (Independent Director & Chairman of Risk Management Committee & IT Strategy Committee)",

        "Mr. K. M. Jayarao is a career banker and held various senior positions at ICICI Bank Limited. He superannuated from ICICI Bank in 2017 after serving the institution for about 35 years. Post his retirement, he joined Ambit Flowers Asset Reconstruction Company Limited (a joint venture company of Ambit Pvt. Ltd. and JC Flowers, USA) as Executive Vice Chairman to spearhead the company’s plans to raise an offshore fund, acquire assets from banks, and help create value through various resolution strategies.",

        "Mr. Jayarao has vast experience in Corporate Banking, Project Finance, Corporate Debt Restructuring, and Risk management. He headed the Special Asset Management Group (SAMG) in ICICI Bank and was involved in several Corporate Debt Restructurings, one-time settlements, asset sales, and recoveries through courts. Mr. Jayarao was also a member of the sub-committee of the RBI that issued the operational guidelines for ARCs. He headed the Risk Management Group of the bank and its banking subsidiaries, significantly expanding the role of risk management during this period. Mr. Jayarao was also appointed as a Nominee Director of the bank on several corporate boards. He retired from the services of the bank on 31st March 2017.",

        "Currently, Mr. Jayarao is a member of the Board of Directors of Ambit Finvest Private Limited and a member of the expert committee of ICICI Prudential Real Estate Fund and Corporate Credit Opportunities Fund.",

        "Mr. K. M. Jayarao has a bachelor's degree in Mechanical Engineering and attended management programs conducted by the University of Michigan School of Executive Education Centre and JP Morgan.",
      ],
    },
    {
      name: "SHALINI KAMATH",
      post: "Independent Director",
      src: sixteen,
      description: [
        " SHALINI KAMATH (Independent Director & Chairperson of Nomination and Remuneration Committee and Corporate Social Responsibility Committee)",

        "Shalini Kamath is an Independent Director on the Board of Abbott India Ltd., Borosil Renewables Ltd., Johnson Controls - Hitachi, and Ambit Finvest Pvt. Ltd. She is also on the Advisory Board of TRRAIN (Trust for Retailers and Retail Associates of India). She is the Past Chairperson for the FICCI - Women on Corporate Boards Mentorship program.",

        "She has helped multiple organisations through their Change and Transformation journey to enhance productivity, efficiency, processes, systems, and organisational culture. She is a certified and practising CEO & Leadership Coach, having completed numerous assignments.",

        "Her Human Resources career included roles as Group HR Head for Chevron Texaco, Star India, KPMG India, and Ambit Holdings. In addition, her role in managing the Corporate Communications function at Ambit Holdings has given her experience in building a strong Corporate Brand, both externally and internally.",
      ],
    },
    {
      name: "Ashok Wadhwa",
      post: "Non-Executive Director, Ambit Finvest Group Chief Executive Officer, Ambit",
      src: twentyfive,
      description: [
        "Ashok Wadhwa is the Non-Executive Director of Ambit Finvest Private Limited and Group Executive Officer of Ambit. Ashok founded Ambit in 1997 and has been responsible for building Ambit into one of India's premier full-service Investment Banks.",

        "Alongside Ambit, he co-founded RSM & Co., a tax advisory firm. He built RSM into a world-class Indian consulting house over a decade, which then merged with PricewaterhouseCoopers in 2007. Widely regarded as an incisive investment banker, Ashok has steered a broad gamut of transactions across sectors and geographies.",

        "He is the recipient of several awards, including the Priyadarshini Academy award for Outstanding Contribution in the field of Financial Management. Before founding Ambit, Ashok was Managing Partner, Arthur Andersen, Mumbai. He is very active in industry forums and has in the past served as President of Bombay Chambers of Commerce and Industry (BCCI), Member, Managing Committee, Federation of Indian Chambers of Commerce and Industry (FICCI) and Member, Managing Committee, Young Presidents’ Organization (YPO).",

        "Ashok is a Chartered Accountant and Law graduate from the University of Mumbai.",
      ],
    },

    {
      name: "KENTARO KONISHI",
      post: "Non-Executive Director",
      src: twentyFour,
      description: [
        "Kentaro Konishi has held multiple management positions over the past eight years. From 2015 to 2018, he served as the CEO of Daiwa Capital Markets India, overseeing their operations in equity broking and investment banking in India.",

        "Between 2018 and 2019, he led their Shanghai operations, focusing on M&A advisory services in China.",

        "Following this, from 2019 to 2022, he held the position of President at Daiwa Cathay Capital Markets, managing equity broking activities in Taiwan.",

        "Since 2022, he has been serving as the Deputy President of Daiwa Capital Markets Singapore Ltd, where the company conducts operations in equity broking, fixed income, wealth management, and investment banking operations.",
      ],
    },

    {
      name: "AMEET PARIKH",
      post: "Non-Executive Director",
      src: three,
      description: [
        "Mr. Ameet Parikh is the Managing Partner of Morphis Business Advisory, a successor to Tranzmute Capital & Management, a company he co-founded in 2011. Ameet is a Chartered Accountant from The Institute of Chartered Accountants of India and a law graduate with over 34 years of professional services experience.",

        "After qualifying as a CA in 1984, Ameet started his career with Arthur Andersen during its start-up phase in India. He held leadership positions at Arthur Anderson and Ernst & Young.",

        "Mr. Parikh founded Axis Risk Consulting, an independent and focused risk consulting organisation, which was acquired by Genpact (NYSE: G), a US$ 2.5 billion company. He continued to serve as Axis’s Managing Director until 2010 and expanded the practice to Genpact’s global clients across several countries.",

        "Mr. Parikh has served companies principally in the Health and Life Sciences, Manufacturing, Technology Services, Business Process Outsourcing, and Advertising industries.",
      ],
    },
  ];
  const advisor = [
    {
      name: "SUNIL GULATI",
      post: "Senior Advisor",
      src: nineteen,
      description: [
        "SUNIL GULATI (Senior Advisor to the Board of Directors)",

        "Mr. Sunil Gulati is an external advisor to Ambit Finvest. He has three decades of global experience in the banking industry across investment banking, corporate finance, relationship management, risk management, and corporate strategy.",

        "He is the Chairman of Merisis Advisors and an Independent Director on the boards of many reputed financial institutions, including eminent names like PNB Metlife India Insurance, SBI Mutual Fund Trustee Co, Fincare Small Finance Bank, Varthana Finance, Samunnati Finance, and Kinara Capital. He is a member of SEBI's Advisory Committee on Mutual Funds and a Charter Member of TiE, Mumbai, as well as their Fintech Special Interest Group. He is also a Senior Advisor to Adani Capital, MoneyTap, and WEH Ventures.",

        "He has been a key member of the management teams at RBL Bank Ltd, Yes Bank, ING Group, and Bank of America during their stages of rapid growth, transformation, and establishment as mainstream players in the Indian banking industry. His last role was as the Chief Risk Officer of RBL Bank Ltd.",

        " Mr. Gulati holds a Post Graduate Diploma in Management from the Indian Institute of Management (IIM), Ahmedabad, and a Bachelor of Technology (B.Tech) from the Indian Institute of Technology (IIT), Delhi.",
      ],
    },
  ];

  const KeyManagement = [
    //old

    {
      name: "SANJAY SAKHUJA",
      post: "Executive Chairman",
      src: fifteen,
      description: [
        " Mr. Sanjay Sakhuja is the Executive Chairman of Ambit Finvest. He has been with the Ambit Group for over 20 years. He led the Investment Banking Business of Ambit Group as its first non-promoter CEO from 2009 to 2013. He started Ambit’s Principal Investment Business in 2013 and led it till 2017. Since 2018, he has been overseeing the lending business of Ambit Group as Executive Chairman of Ambit Finvest. He continues to be a Non-Executive Director at Ambit Pvt. Ltd., the parent company of Ambit Finvest. ",

        "Before joining Ambit, Mr. Sakhuja worked with Lazard, Arthur Andersen, Indal, and Citibank.",

        " Mr. Sakhuja is a qualified Chartered Accountant and has also completed an Advanced Management Program from the Wharton Business School. He holds a B.A. (Hons) in Economics from St. Stephens College, Delhi",
      ],
    },
    {
      name: "SANJAY AGARWAL",
      post: "CEO, Ambit Finvest",
      src: thirteen,
      description: [
        "Mr. Sanjay Agarwal is the CEO of Ambit Finvest, formerly known as Finmax Credit and Finance Pvt Ltd., a retail NBFC founded by him and eventually acquired by the Ambit group.",

        "With nearly three decades of experience in the financial services industry, Mr. Agarwal exemplifies strong entrepreneurial drive, sharp business acumen, and robust credit underwriting skills",

        "Notably, during his tenure at Yes Bank as Business Head for the MSME business, he built an MSME lending book worth over ₹18,000 crores, disbursing loans exceeding ₹35,000 crores. While serving as the Head of Risk at Standard Chartered Bank, Mr. Agarwal was instrumental in rolling out the Unsecured Business Loan Product for MSMEs, which is now used as a standard lending template across the industry. Moreover, he has held significant leadership positions in esteemed organisations such as Centurion Bank of Punjab, SIDBI, and SBI Commercial & International Bank Ltd.",
      ],
    },
    {
      name: "VIKRANT NARANG",
      post: "Deputy CEO",
      src: twentyThree,
      description: [
        "Mr. Vikrant Narang is the Deputy CEO of Ambit Finvest Private Limited.",
        "He has more than two decades of experience in the financial services industry across MSME lending, corporate finance, debt and equity capital markets, and structured capital raising solutions.",

        "Before joining Ambit, he was a senior member of the KKR (NBFC) business, where he originated and underwrote numerous lending transactions. Previously, he was a Director at Barclays Capital (Investing Banking) and has also worked in the Investment Banking division at ABN AMRO Bank and PwC.",

        "He has played a pivotal role in building the Retail MSME business at Ambit Finvest, including setting up credit and operational policies and processes, rolling out the branch expansion strategy, portfolio management, and treasury operations.",
      ],
    },
    {
      name: "SANJAY DHOKA",
      post: "COO & CFO",
      src: fourteen,
      description: [
        "Mr. Sanjay Dhoka is the Chief Finance Officer (CFO) and Chief Operating Officer (COO) at Ambit Finvest.",

        "He has rich experience in various cross-functional and leadership roles in the BFSI sector and has been associated with the Ambit Group since 2010. Throughout his illustrious career spanning nearly three decades, he has worked across a wide spectrum of businesses and industries, ranging from NBFCs to stockbroking, as well as the manufacturing and mining industries. ",

        "He has played a key role in building the Retail SME Business at Ambit Finvest, including setting up key functions like Treasury, Business Compliance, Finance, and Accounts. He is also part of some key strategic committees at Ambit Group.",

        "Before joining Ambit, Mr. Dhoka held significant positions in the Anand Rathi Group and Karvy Financial Services. He played a pivotal role in building the NBFC business for both groups. Previously, he also held key leadership roles in the Aditya Birla Group and SocGen-Crosby Securities. ",

        "Mr. Dhoka is a Chartered Accountant and holds a Bachelor of Commerce degree from the University of Ajmer, Rajasthan.",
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
      name: "Subramaniam Iyer",
      post: "Head of Vehicle Finance",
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
      post: "Head of Institutional Lending",
      src: twentyTwo,
      description: [
        "Mr. Vikram Manwani heads the Institutional Lending business at Ambit Finvest.",
        "He has more than 16 years of experience in the lending space with expertise spanning Sales & Marketing, Business Development, Credit Underwriting, Business Analytics, and Collections. He has been through multiple roles in both MSME and Corporate lending segments in Supply Chain business and Structured Debt. Mr. Manwani has been instrumental in setting up and scaling the Institutional lending business at Ambit Finvest.",
        "Prior to joining Ambit, he worked with ABN Amro Bank, Royal Bank of Scotland, and Yes Bank.",
        "Mr. Manwani has completed his MBA from Devi Ahilya Vishwavidyalaya. He also holds a degree in B.Com (Hons) from the School of Economics, DAVV Indore. He has also undertaken a leadership program from IIM-Calcutta.",
      ],
    },
    {
      name: "Hansraj Thakur",
      post: "Head of Secured-Prime LAP and Education K-12 Business",
      src: six,
      description: [
        "Mr. Hansraj Thakur heads the Secured-Prime LAP and Education K-12 business at Ambit Finvest.",
        "He has more than 25 years of experience in Wholesale Banking, Mid-Market, and MSME lending, with a proven track record of scaling and managing sustainable and profitable businesses.",
        "Prior to joining Ambit, he worked with Indostar Capital as Head of Secured and Unsecured MSME Business, where he was instrumental in setting up and scaling the MSME business to an AUM of ₹2500+ crores. Previously, he worked with Standard Chartered Bank as Head - India & South Asia Business for Medium and Small Businesses, where he managed an asset book of ₹12000+ crores and a liability book of ₹3500+ crores. He has also held the position of Head SME at IDFC Bank and worked with other organisations such as Global Trust Bank, Development Credit Bank, and Shriram Investment Services.",
        "Mr. Thakur has completed his MBA from Chetana’s Institute of Management & Research. He also holds a degree in B.com from Rizvi College.",
      ],
    },
    {
      name: "Umashankar Iyer",
      post: "Head of Unsecured-Direct Business",
      src: twenty,
      description: [
        "Mr. Umashankar Iyer heads the Unsecured-Direct Business at Ambit Finvest.",
        "He has more than 25 years of experience in the lending industry, with expertise spanning Sales, Portfolio Management, Product Management, and Channel management.",
        "Prior to joining Ambit, he worked with Kinara Capital as Head of Sales. Previously, he held substantial positions at Muthoot Fincorp, Fullerton India, and Shriram Transport Finance.",
        "Mr. Iyer completed his MBA from Adam Smith University (UK) and Vinayaka University. He earned his Bachelor of Science in Electronics from Bangalore University.",
      ],
    },
    {
      name: "Prateek Garg",
      post: "Head - B2B Business",
      src: eleven,
      description: [
        "Mr. Prateek Garg heads the Unsecured-Prime Business, along with Banking Correspondent/Co-lending Partnerships and the Digital Lending Business at Ambit Finvest.",
        "He has over 13 years of experience in the lending space, with extensive experience in Mid & Large Corporate Loan Origination, Syndication, Structured Credit, and Securitization of MSME loans. He has played an instrumental role in setting up the Banking Correspondent/Co-lending Channel and Securitization businesses for secured and unsecured loan products.",
        "Before joining Ambit, he worked with Barclays Bank, Yes Bank, and Clix Capital.",
        "Mr. Garg holds an MBA from IIM Mumbai (Erstwhile NITIE) and a Bachelor of Engineering (Hons.) from BITS Pilani. He is also a Chartered Financial Analyst from the CFA Institute, USA.",
      ],
    },
    {
      name: "Premankur Jana",
      post: "Head - Marketing & Business Intelligence Unit",
      src: twelve,
      description: [
        "Mr. Premankur Jana heads the Business Intelligence Unit and the Marketing function at Ambit Finvest.",
        "He has more than 13 years of experience in the lending space across diverse roles like Credit Underwriting and Loan Origination across MSME, Mid and Large Corporate segments, Syndication, Structured Finance, Strategy, Marketing, and Business Intelligence & Analytics functions. He has played a pivotal role in setting up and scaling the Marketing Function and executing several Strategic and Digital Transformation projects.",
        "Before joining Ambit Finvest, he worked with L&T Finance, Axis Bank, and Wipro Technologies.",
        "Mr. Jana holds an MBA from SP Jain Institute of Management and Research, Mumbai, and a degree in Bachelor of Technology from West Bengal University of Technology.",
      ],
    },
    {
      name: "Abhijeet Singh",
      post: "Head - Alliances",
      src: one,
      description: [
        "Mr. Abhijeet Singh heads the Strategic Alliances function at Ambit Finvest.",
        "He has more than 15 years of experience in the lending space, with expertise spanning Credit Underwriting, Sales, and Structured Finance, and has played an instrumental role in credit automation and setting up the scorecard-based underwriting ecosystem.",
        "Before joining Ambit Finvest, he worked with South Indian Bank, Yes Bank, and Fintree Finance.",
        "Mr. Singh holds an MBA from Alliance Business School. He has also attended leadership and digital transformation courses at IIM-Ahmedabad.",
      ],
    },
    {
      name: "Dwijal Dave",
      post: "National Head - Collections",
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
      post: "Head - Secretarial & Compliance",
      src: nine,
      description: [
        "Ms. Meenal Talesara heads the Secretarial and Compliance function at Ambit Finvest.",
        "She has over 15 years of experience with expertise spanning Company Law, RBI regulations, and SEBI LODR regulations. She has an extensive background in handling corporate secretarial and regulatory frameworks for NBFC businesses.",
        "Before joining Ambit Finvest, she worked with Karvy Financial Services Ltd., Garagepreneurs Internet Pvt. Ltd. (Slice), and Sahayata Microfinance Pvt. Ltd.",
        "Ms. Talesara is a qualified Company Secretary and has a diploma in Finance from Symbiosis Centre for Distance Learning. She holds a Bachelor's degree in Commerce from Mohanlal Sukhadia University.",
      ],
    },
    {
      name: "Navin Mishra",
      post: "Head - Human Resource",
      src: ten,
      description: [
        "Mr. Navin heads the Human Resource function at Ambit Finvest.",
        "He has over 18 years of extensive experience across Banking and Financial Services, Fintech, Technology & IT/ITES space, with expertise in Talent Acquisition, Talent Management, Performance Management, Employee Relations, and Learning and Development. He has been instrumental in designing and implementing retention programs to optimise the talent pipeline and providing value advisory in various aspects of talent and people strategy.",
        "Before joining Ambit Finvest, he held significant positions with Fedbank Financial Services Ltd, DMI Finance Pvt Ltd, Sun Life Financial Services, Metlife, and GE Capital.",
        "Mr. Mishra holds an MBA from Jaipur National University and a Bachelor of Arts degree from Delhi University.",
      ],
    },
    {
      name: "Amit Shukla",
      post: "CTO",
      src: four,
      description: [
        "Mr. Amit Shukla is the Chief Technology Officer (CTO) at Ambit Finvest.",
        "Amit has around two decades of extensive experience in the technology space within the BFSI industry. His expertise spans Solution Architecture, Product Development, Engineering, Consulting, Support, Automation, Artificial Intelligence, Data Science, and Cybersecurity. His proficiency covers various areas.",
      ],
    },
  ];
  return (
    <div id="leadership" className="w-screen">
      <div className="max-w-6xl mx-auto my-10">
        {/* <div className="text-center text-3xl font-medium uppercase">
          Our Leadership
        </div> */}
        <p className="font-semibold text-center text-4xl uppercase">
          <span className="font-normal ">Our</span> Leadership
        </p>
        <div className="mt-4 flex justify-center">
          <div className="md:flex md:flex-row justify-center md:w-[1048.4px] md:h-[50px] md:border md:rounded-full md:bg-gray-300">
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
              onClick={() => setSelected("board")}
              className={`h-[50px] w-[262.1px]  flex justify-center  border md:border-none rounded-full md:rounded-none  text-lg items-center cursor-pointer ${
                selected === "board" && "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              BOARD OF DIRECTORS
            </div>
            <div
              onClick={() => setSelected("SME")}
              className={`h-[50px] w-[262.1px]  border md:border-none rounded-full md:rounded-none  flex justify-center items-center text-lg cursor-pointer ${
                selected === "SME" && "!rounded-full bg-[#F30402] text-white"
              } `}
            >
              SME MANAGEMENT TEAM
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
                  <img src={item.src?.src} className="h-[250px] w-[250px] " />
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
                  <img src={item.src.src}  className="h-[250px] w-[250px] "/>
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
        {selected == "advisors" &&
          advisor.map((item, index) => (
            <div key={index}>
              <div className="md:flex md:space-x-10 space-y-4 md:space-y-0 w-full mt-10">
                <div className="w-full md:w-fit flex justify-center">
                  <img src={item.src.src} className="h-[250px] w-[250px] "/>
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
                  <img src={item.src.src}  className="h-[250px] w-[250px] "/>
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
