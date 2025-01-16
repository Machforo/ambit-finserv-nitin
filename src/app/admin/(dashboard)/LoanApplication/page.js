"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Input, Flex, Select } from "@chakra-ui/react";
import xlsx from "json-as-xlsx";
import moment from "moment";
import Button from "@/src/components/button";

const LoanApplications = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanType, setLoanType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(10); // Number of items per page
  const { getQuery } = useGetQuery();

  const fetchedLoanApplications = async () => {
    setLoading(true);
    const queryParams = new URLSearchParams();

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);
    if (loanType) queryParams.append("loan_type", loanType);
    queryParams.append("page", currentPage); // Add current page to query
    queryParams.append("limit", pageSize); // Add page size to query

    const url = `${
      apiUrls?.loanApplications?.getLoanApplications
    }?${queryParams.toString()}`;

    await getQuery({
      url: url,
      onSuccess: (result) => {
        setData(result?.data);
        setTotalPages(result?.pagination?.totalPages || 1); // Update total pages
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    fetchedLoanApplications();
  }, [currentPage]); // Refetch data when currentPage changes

  
  const columns = [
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
    const dataForExcel = data.map((item) => ({
      "Loan Type": item.loan_type,
      "First Name": item.first_name,
      "Last Name": item.last_name,
      Email: item.email,
      "Date of Birth": item.dob,
      "Mobile Number": item.mobile_number,
      "PAN Number": item.pan_number,
      "Aadhar Number": item.aadhar_number,
      "DL Number": item.dl_number,
      "Pin Code": item.pin_code,
      "City Name": item.city_name,
      "State Name": item.state_name,
      "Loan Amount": item.loan_amount,
      "Loan Duration": item.loan_duration,
      "Resident Ownership": item.resident_ownership,
      "Customer Profile": item.customer_profile,
      "Business Name": item.business_name,
      "Business Pin Code": item.business_pincode,
      "Last Twelve Month Sales": item.last_twelve_month_sales,
      Constitution: item.constitution,
      "Number of Years in Business": item.number_of_years_in_business,
      Date: moment(item.updatedAt).format("DD MMM YYYY"),
      Time: moment(item.updatedAt).format("h:mm A"),
      "UTM Campaign": item.utm_campaign,
      "UTM Source": item.utm_source,
      "UTM Medium": item.utm_medium,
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
          { label: "Loan Type", value: "Loan Type" },
          { label: "First Name", value: "First Name" },
          { label: "Last Name", value: "Last Name" },
          { label: "Email", value: "Email" },
          { label: "Date of Birth", value: "Date of Birth" },
          { label: "Mobile Number", value: "Mobile Number" },
          { label: "PAN Number", value: "PAN Number" },
          { label: "Aadhar Number", value: "Aadhar Number" },
          { label: "DL Number", value: "DL Number" },
          { label: "Pin Code", value: "Pin Code" },
          { label: "City Name", value: "City Name" },
          { label: "State Name", value: "State Name" },
          { label: "Loan Amount", value: "Loan Amount" },
          { label: "Loan Duration", value: "Loan Duration" },
          { label: "Resident Ownership", value: "Resident Ownership" },
          { label: "Customer Profile", value: "Customer Profile" },
          { label: "Business Name", value: "Business Name" },
          { label: "Business Pin Code", value: "Business Pin Code" },
          {
            label: "Last Twelve Month Sales",
            value: "Last Twelve Month Sales",
          },
          { label: "Constitution", value: "Constitution" },
          {
            label: "Number of Years in Business",
            value: "Number of Years in Business",
          },
          { label: "Date", value: "Date" },
          { label: "Time", value: "Time" },
          { label: "UTM Campaign", value: "UTM Campaign" },
          { label: "UTM Source", value: "UTM Source" },
          { label: "UTM Medium", value: "UTM Medium" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage); // Update current page
    }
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
          onClick={() => {
            setCurrentPage(1); // Reset to first page when filters change
            fetchedLoanApplications();
          }}
        />
        <Button
          title="Download Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </Flex>
      <MyTable
        filterColumns={["loan_type", "city_name", "state_name"]}
        showDate={false}
        data={data}
        columns={columns}
      />
      {/* Pagination Controls */}
      <Flex justifyContent="center" mt="4">
        <Button
          title="Previous"
          classNames="!bg-[#2c3e50]"
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        />
        <Box mx="4">Page {currentPage} of {totalPages}</Box>
        <Button
          title="Next"
          classNames="!bg-[#2c3e50]"
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        />
      </Flex>
    </Box>
    
  );
};

export default LoanApplications;
