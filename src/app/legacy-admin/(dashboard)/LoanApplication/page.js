"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Input, Flex, Select, IconButton, Text } from "@chakra-ui/react";
import xlsx from "json-as-xlsx";
import moment from "moment";
import Button from "@/src/components/button";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";

const LoanApplications = () => {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanType, setLoanType] = useState("");
  const { getQuery } = useGetQuery();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit, setPageLimit] = useState(50);

  const [totalPages, setTotalPages] = useState(0);
  const [totalEntries, setTotalEntries]  = useState(0)
  



  // Fetch applications function (used by both button and effect)
  const lastUrlRef = useRef("");

  const fetchLoanApplications = useCallback(async () => {
    setLoading(true);
    const type = searchParams.get("type");
    
    // If type is vyapar-udyam, we need to fetch both separately and combine
    if (type === "vyapar-udyam" || type === "ucv") {
      if (type === "vyapar-udyam") {
        const queryParams = new URLSearchParams();
        if (fromDate) queryParams.append("fromDate", fromDate);
        if (toDate) queryParams.append("toDate", toDate);
        
        try {
          // Fetch Vyapar loans
          const vyaparQuery = new URLSearchParams(queryParams);
          vyaparQuery.append("loan_type", "Vyapar Loan");
          vyaparQuery.append("page", currentPage);
          vyaparQuery.append("limit", pageLimit);
          const vyaparUrl = `${apiUrls?.loanApplications?.getLoanApplications}?${vyaparQuery.toString()}`;
          
          // Fetch Udyam loans
          const udyamQuery = new URLSearchParams(queryParams);
          udyamQuery.append("loan_type", "Udyam Loan");
          udyamQuery.append("page", currentPage);
          udyamQuery.append("limit", pageLimit);
          const udyamUrl = `${apiUrls?.loanApplications?.getLoanApplications}?${udyamQuery.toString()}`;
          
          // Fetch both in parallel
          const [vyaparResult, udyamResult] = await Promise.all([
            getQuery({ url: vyaparUrl }),
            getQuery({ url: udyamUrl })
          ]);
          
          // Combine results
          const combinedData = [...(vyaparResult?.data || []), ...(udyamResult?.data || [])];
          const combinedTotal = (vyaparResult?.pagination?.totalEntries || 0) + (udyamResult?.pagination?.totalEntries || 0);
          const combinedTotalPages = Math.ceil(combinedTotal / pageLimit);
          
          setData(combinedData);
          setTotalPages(combinedTotalPages);
          setTotalEntries(combinedTotal);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      } else if (type === "ucv") {
        // Fetch UCV loans only
        const queryParams = new URLSearchParams();
        if (fromDate) queryParams.append("fromDate", fromDate);
        if (toDate) queryParams.append("toDate", toDate);
        queryParams.append("loan_type", "Used Commercial Vehicle Loan");
        queryParams.append("page", currentPage);
        queryParams.append("limit", pageLimit);
        
        const url = `${apiUrls?.loanApplications?.getLoanApplications}?${queryParams.toString()}`;
        
        await getQuery({
          url: url,
          onSuccess: (result) => {
            setData(result?.data);
            setTotalPages(result?.pagination.totalPages);
            setLoading(false);
            setTotalEntries(result?.pagination?.totalEntries);
          },
          onFail: (err) => {
            console.log(err);
            setLoading(false);
          },
        });
      }
    } else {
      // Normal fetch for single type
      const queryParams = new URLSearchParams();
      queryParams.delete("page");
      queryParams.delete("limit");

      if (fromDate) queryParams.append("fromDate", fromDate);
      if (toDate) queryParams.append("toDate", toDate);
      if (loanType) queryParams.append("loan_type", loanType);

      let url = `${apiUrls?.loanApplications?.getLoanApplications}?${queryParams.toString()}`;
      if (pageLimit) url += `&limit=${pageLimit}`;
      if (currentPage) url += `&page=${currentPage}`;

      // Prevent duplicate fetches if URL hasn't changed
      if (lastUrlRef.current === url) {
        setLoading(false);
        return;
      }
      lastUrlRef.current = url;

      await getQuery({
        url: url,
        onSuccess: (result) => {
          setData(result?.data);
          setTotalPages(result?.pagination.totalPages);
          setLoading(false);
          setTotalEntries(result?.pagination?.totalEntries);
        },
        onFail: (err) => {
          console.log(err);
          setLoading(false);
        },
      });
    }
    // getQuery is stable enough for our usage; exclude from deps to prevent loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageLimit, fromDate, toDate, loanType, searchParams]);

  // Trigger fetch when filters/pagination change
  useEffect(() => {
    fetchLoanApplications();
  }, [currentPage, pageLimit, fromDate, toDate, loanType, fetchLoanApplications]);



 
  
  

  const columns = [
    {
      Header: "Lead ID",
      accessor: "lead_id",
    },
    {
      Header: "Loan Type",
      accessor: "loan_type",
    },
    {
      Header: "First Name",
      accessor: "first_name",
    },
    {
      Header: "Middle Name",
      accessor: "middle_name",
    },
    {
      Header: "Last Name",
      accessor: "last_name",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Date of Birth",
      accessor: "dob",
      render: (value) => {
        return <p>{moment(value?.dob).format("DD MMM YYYY")}</p>;
      },
    },
    {
      Header: "Mobile Number",
      accessor: "mobile_number",
    },
    {
      Header: "PAN Number",
      accessor: "pan_number",
    },
    {
      Header: "Aadhar Number",
      accessor: "aadhar_number",
    },
    {
      Header: "DL Number",
      accessor: "dl_number",
    },
    {
      Header: "Pin Code",
      accessor: "pin_code",
    },
    {
      Header: "City Name",
      accessor: "city_name",
    },
    {
      Header: "State Name",
      accessor: "state_name",
    },
    {
      Header: "Loan Amount",
      accessor: "loan_amount",
    },
    {
      Header: "Loan Duration",
      accessor: "loan_duration",
    },
    {
      Header: "Resident Ownership",
      accessor: "resident_ownership",
    },
    {
      Header: "Customer Profile",
      accessor: "customer_profile",
    },
    {
      Header: "Business Name",
      accessor: "business_name",
    },
    {
      Header: "Business Pin Code",
      accessor: "business_pincode",
    },
    {
      Header: "Last Twelve Month Sales",
      accessor: "last_twelve_month_sales",
    },
    {
      Header: "Constitution",
      accessor: "constitution",
    },
    {
      Header: "Number of Years in Business",
      accessor: "number_of_years_in_business",
    },
    {
      Header: "Business Annual Turnover",
      accessor: "business_annual_turnover",
    },
    {
      Header: "Ownership Proof",
      accessor: "ownership_proof",
    },
    {
      Header: "Is business gst registered",
      accessor: "is_gst_registered",
    },

    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => {
        return <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>;
      },
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => {
        return <p>{moment(value?.updatedAt).format("h:mm A")}</p>;
      },
    },

    {
      Header: "UTM Campaign",
      accessor: "utm_campaign",
    },
    {
      Header: "UTM Source",
      accessor: "utm_source",
    },
    {
      Header: "UTM Medium",
      accessor: "utm_medium",
    },
  ];

  const handleDownloadExcel = () => {
    const type = searchParams.get("type");
    const queryParams = new URLSearchParams();
    queryParams.delete("page")
    queryParams.delete("limit")

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);
    
    // If type is set, use it for filtering
    if (type === "ucv") {
      queryParams.append("loan_type", "Used Commercial Vehicle Loan");
    } else if (type === "vyapar-udyam") {
      // For vyapar-udyam, we need to fetch and combine both types
      // We'll handle this specially below
    } else if (loanType) {
      queryParams.append("loan_type", loanType);
    }

    let url = `${
      apiUrls?.loanApplications?.getLoanApplications
    }?${queryParams.toString()}&excel=true`;

    // Handle vyapar-udyam specially since we need to combine two types
    if (type === "vyapar-udyam") {
      const vyaparQuery = new URLSearchParams();
      const udyamQuery = new URLSearchParams();
      
      if (fromDate) vyaparQuery.append("fromDate", fromDate);
      if (toDate) vyaparQuery.append("toDate", toDate);
      if (fromDate) udyamQuery.append("fromDate", fromDate);
      if (toDate) udyamQuery.append("toDate", toDate);
      
      vyaparQuery.append("loan_type", "Vyapar Loan");
      udyamQuery.append("loan_type", "Udyam Loan");
      
      const vyaparUrl = `${apiUrls?.loanApplications?.getLoanApplications}?${vyaparQuery.toString()}&excel=true`;
      const udyamUrl = `${apiUrls?.loanApplications?.getLoanApplications}?${udyamQuery.toString()}&excel=true`;
      
      Promise.all([
        getQuery({ url: vyaparUrl }),
        getQuery({ url: udyamUrl })
      ]).then(([vyaparResult, udyamResult]) => {
        const combinedData = [...(vyaparResult?.data || []), ...(udyamResult?.data || [])];
        processExcelData(combinedData);
      }).catch((err) => {
        console.log(err);
      });
      return;
    }

     getQuery({
      url: url,
      onSuccess: (result) => {
        processExcelData(result.data);
      },
      onFail: (err) => {
        console.log(err);
      },
    });
  };

  const processExcelData = (data) => {
    const dataForExcel = data.map((item) => ({
      "Date_of_Birth": item.dob,
      "Mobile_Number": item.mobile_number,
      "Pincode": item.pin_code,
      "Lead_ID": item.lead_id,
      "City_Name": item.city_name,
      "State_Name": item.state_name,
      "Loan_Type": item.loan_type,
      "Loan_Amount": item.loan_amount,
      "First_Name": item.first_name,
      "Last_Name": item.last_name,
      Email: item.email,
      "PAN_Number": item.pan_number,
      "Aadhar_Number": item.aadhar_number,
      "DL_Number": item.dl_number,
      "Loan_Duration": item.loan_duration,
      "Resident_Ownership": item.resident_ownership,
      "Customer_Profile": item.customer_profile,
      "Business_Name": item.business_name,
      "Business_Pin_Code": item.business_pincode,
      "Last_Twelve_Month_Sales": item.last_twelve_month_sales,
      "Constitution": item.constitution,
      "Number_of_Years_in_Business": item.number_of_years_in_business,
      "Business_Annual_Turnover": item.business_annual_turnover,
      "Ownership_Proof": item.ownership_proof,
      "Business_Registered_On_the_GST_Portal": item.is_gst_registered,
      "Date": moment(item.updatedAt).format("DD MMM YYYY"),
      "Time": moment(item.updatedAt).format("h:mm A"),
      "UTM_Campaign": item.utm_campaign,
      "UTM_Source": item.utm_source,
      "UTM_Medium": item.utm_medium,
    }));
  
    const settings = {
      fileName: "LoanApplications",
      extraLength: 3,
      writeOptions: {},
    };
  
    const sheetData = [
      {
        sheet: "LoanApplications",
        columns: [
          { label: "Lead_ID", value: "Lead_ID" },
          { label: "Loan_Type", value: "Loan_Type" },
          { label: "First_Name", value: "First_Name" },
          { label: "Last_Name", value: "Last_Name" },
          { label: "Email", value: "Email" },
          { label: "Date_of_Birth", value: "Date_of_Birth" },
          { label: "Mobile_Number", value: "Mobile_Number" },
          { label: "PAN_Number", value: "PAN_Number" },
          { label: "Aadhar_Number", value: "Aadhar_Number" },
          { label: "DL_Number", value: "DL_Number" },
          { label: "Pincode", value: "Pincode" },
          { label: "City_Name", value: "City_Name" },
          { label: "State_Name", value: "State_Name" }, 
          { label: "Loan_Amount", value: "Loan_Amount" },
          { label: "Loan_Duration", value: "Loan_Duration" },
          { label: "Resident Ownership", value: "Resident_Ownership" },
          { label: "Customer_Profile", value: "Customer_Profile" },
          { label: "Business Name", value: "Business_Name" },
          { label: "Business_Pin_Code", value: "Business_Pin_Code" },
          {
            label: "Last_Twelve_Month_Sales",
            value: "Last_Twelve_Month_Sales",
          },
          { label: "Constitution", value: "Constitution" },
          {
            label: "Number_of_Years_in_Business",
            value: "Number_of_Years_in_Business",
          },
          {
            label: "Business_Annual_Turnover",
            value: "Business_Annual_Turnover",
          },
          { label: "Ownership_Proof", value: "Ownership_Proof" },
          {
            label: "Business_Registered_On_the_GST_Portal",
            value: "Business_Registered_On_the_GST_Portal",
          },
          { label: "Date", value: "Date" },
          { label: "Time", value: "Time" },
          { label: "UTM_Campaign", value: "UTM_Campaign" },
          { label: "UTM_Source", value: "UTM_Source" },
          { label: "UTM_Medium", value: "UTM_Medium" },
        ],
        content: dataForExcel,
      },
    ];
  
    xlsx(sheetData, settings);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <Box background="white" p="4">
      <Flex mb="4" alignItems="center">
        <label>From Date </label>
        <Input
          placeholder="From Date"
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          maxWidth="200px"
          mr="4"
          ml="2"
        />
        <label>To Date </label>
        <Input
          placeholder="To Date"
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          maxWidth="200px"
          mr="4"
          ml="2"
        />
        <Select
          placeholder="Select Loan Type"
          value={loanType}
          onChange={(e) => setLoanType(e.target.value)}
          maxWidth="200px"
          mr="4"
        >
          <option value="Udyam Loan">Udyam Loan</option>
          <option value="Vyapar Loan">Vyapar Loan</option>
          <option value="Used Car Loan">Used Car Loan</option>
          <option value="Used Commercial Vehicle Loan">
            Used Commercial Vehicle Loan
          </option>
        </Select>
        <Button
          title="Apply Filters"
          classNames="!bg-[#2c3e50]"
          onClick={fetchLoanApplications}
        />
        <Button
          title="Download Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </Flex>
      <p>Total No. of entries : {totalEntries}</p>
      <MyTable
        filterColumns={["loan_type", "city_name", "state_name"]}
        showDate={false}
        data={data}
        columns={columns}
        showPagination={false}
        showEntryText={false} 
      />
      <Flex justify="flex-end" align="center">
        <Flex>
          <IconButton
            icon={<ChevronLeftIcon />}
            onClick={()=>{
              setCurrentPage(currentPage - 1);
            }}
            disabled={currentPage === 1}
            variant="outline"
            colorScheme="blue"
            aria-label="Previous page"
          />
          <Text ml="3" mr="3" mt="1.5">
            {currentPage} of {totalPages}
          </Text>
          <IconButton
            icon={<ChevronRightIcon />}
            onClick={()=>{
              setCurrentPage(currentPage + 1);
            }}
            disabled={currentPage >= totalPages}
            variant="outline"
            colorScheme="blue"
            aria-label="Next page"
          />
          <Select
            value={pageLimit}
            onChange={(e)=>{
              // console.log(e.target.value,"asjbdhjahskdsalkjdlksj")
              setPageLimit(e.target.value);
              setCurrentPage(1);
            }}
            w="80px"
            ml="1.5rem"
            mr="1rem"
            aria-label="Rows per page"
          >
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={500}>500</option>
          </Select>
        </Flex>
      </Flex>
    </Box>
  );
};

export default LoanApplications;
