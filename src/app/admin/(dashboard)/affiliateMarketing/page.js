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
import { AiOutlineFilePdf } from "react-icons/ai";

const AffiliateMarketing = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanType, setLoanType] = useState("");
  const { getQuery } = useGetQuery();

  const fetchedAffiliateMarketing = async () => {
    setLoading(true);
    const queryParams = new URLSearchParams();

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);
    if (loanType) queryParams.append("loan_type", loanType);

    const url = `${
      apiUrls?.affiliateMarketing?.getAffiliateMarketing
    }?${queryParams.toString()}`;

    await getQuery({
      url: url,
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
    fetchedAffiliateMarketing();
  }, []);

  const columns = [
    {
      Header: "Lead ID",
      accessor: "uniqueID",
    },
    {
      Header: "Loan Type",
      accessor: "loan_type",
    },
    {
      Header: "Name",
      accessor: "first_name",
    },
    // {
    //   Header: "Middle Name",
    //   accessor: "middle_name",
    // },
    // {
    //   Header: "Last Name",
    //   accessor: "last_name",
    // },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Date of Birth",
      accessor: "dob",
      render: (value) => {
        return (
          <p className="font-medium text-black">
            {value?.dob ? moment(value?.dob).format("DD MMM YYYY") : "-"}
          </p>
        );
      },
    },
    {
      Header: "Mobile Number",
      accessor: "mobile_number",
    },
    // {
    //   Header: "PAN Number",
    //   accessor: "pan_number",
    // },
    // {
    //   Header: "Aadhar Number",
    //   accessor: "aadhar_number",
    // },
    // {
    //   Header: "DL Number",
    //   accessor: "dl_number",
    // },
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
    // {
    //   Header: "Loan Duration",
    //   accessor: "loan_duration",
    // },
    // {
    //   Header: "Resident Ownership",
    //   accessor: "resident_ownership",
    // },
    // {
    //   Header: "Customer Profile",
    //   accessor: "customer_profile",
    // },
    // {
    //   Header: "Business Name",
    //   accessor: "business_name",
    // },
    // {
    //   Header: "Business Pin Code",
    //   accessor: "business_pincode",
    // },
    // {
    //   Header: "Last Twelve Month Sales",
    //   accessor: "last_twelve_month_sales",
    // },
    {
      Header: "Constitution",
      accessor: "constitution",
    },
    {
      Header: "Number of Years in Business",
      accessor: "number_of_years_in_business",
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
      Header: "Applicant PAN Card",
      accessor: "Applicant_PAN_Card",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.Applicant_PAN_Card}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "12 Month Bank Statement",
      accessor: "oneYear_Bank_Statement",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.oneYear_Bank_Statement}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "GST Returns",
      accessor: "GST_Returns",
      render: (value) => (
        <a className="cursor-pointer" target="_blank" href={value?.GST_Returns}>
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "CoApplicant PAN Card",
      accessor: "CoApplicant_PAN_Card",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.CoApplicant_PAN_Card}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "CoApplicant Aadhar Card",
      accessor: "CoApplicant_Aadhar_Card",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.CoApplicant_Aadhar_Card}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Business Registration Document",
      accessor: "Business_Registration_Document",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.Business_Registration_Document}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Applicant Aadhar Card",
      accessor: "Applicant_Aadhar_Card",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.Applicant_Aadhar_Card}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Electricity Bill Home",
      accessor: "Electricity_Bill_Home",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.Electricity_Bill_Home}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Electricity Bill Office",
      accessor: "Electricity_Bill_Office",
      render: (value) => (
        <a
          className="cursor-pointer"
          target="_blank"
          href={value?.Electricity_Bill_Office}
        >
          <AiOutlineFilePdf />
        </a>
      ),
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
      "Lead ID": item.uniqueId,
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
      "Ownership Proof": item.ownership_proof,
      "Is business gst registered": item.is_gst_registered,
      Date: moment(item.updatedAt).format("DD MMM YYYY"),
      Time: moment(item.updatedAt).format("h:mm A"),
      "UTM Campaign": item.utm_campaign,
      "UTM Source": item.utm_source,
      "UTM Medium": item.utm_medium,
    }));

    const settings = {
      fileName: "AffiliateMarketing",
      extraLength: 3,
      writeOptions: {},
    };

    const sheetData = [
      {
        sheet: "AffiliateMarketing",
        columns: [
          { label: "Lead ID", value: "Lead ID" },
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
          { label: "Ownership Proof", value: "Ownership Proof" },
          {
            label: "Is business gst registered",
            value: "Is business gst registered",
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
          onClick={fetchedAffiliateMarketing}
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
    </Box>
  );
};

export default AffiliateMarketing;
