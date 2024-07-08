"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Button } from "@chakra-ui/react";
import xlsx from "json-as-xlsx"; 

const LoanApplications = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();

  const fetchedLoanApplications = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.loanApplications?.getLoanApplications,
      onSuccess: (result) => {
        setData(result?.data);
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
  }, []);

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
  ];

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      "Loan Type": item.loan_type,
      "First Name": item.first_name,
      "Middle Name": item.middle_name,
      "Last Name": item.last_name,
      "Email": item.email,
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
      "Constitution": item.constitution,
      "Number of Years in Business": item.number_of_years_in_business,
    }));

    const settings = {
      fileName: "LoanApplications", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "LoanApplications",
        columns: [
          { label: "Loan Type", value: "Loan Type" },
          { label: "First Name", value: "First Name" },
          { label: "Middle Name", value: "Middle Name" },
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
          { label: "Last Twelve Month Sales", value: "Last Twelve Month Sales" },
          { label: "Constitution", value: "Constitution" },
          { label: "Number of Years in Business", value: "Number of Years in Business" },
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
    <Box background="white">
      <Button
        onClick={handleDownloadExcel}
        colorScheme="blue"
        mb="4"
        variant="outline"
      >
        Download Excel
      </Button>
      <MyTable filterColumns={["loan_type", "state_name"]} data={data} columns={columns} />
    </Box>
  );
};

export default LoanApplications;
