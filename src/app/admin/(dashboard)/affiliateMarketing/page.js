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
import { FiDownload } from "react-icons/fi";
import { downloadAffiliateMarketingFiles } from "@/src/utils/downloadUtils";

const AffiliateMarketing = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanType, setLoanType] = useState("");
  const [downloadingRows, setDownloadingRows] = useState(new Set());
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

  const downloadAllFilesAsZip = async (rowData) => {
    const rowKey = rowData.uniqueID || rowData.id || Math.random().toString();

    // Add this row to downloading state
    setDownloadingRows((prev) => new Set(prev).add(rowKey));

    try {
      console.log("Starting download for row:", rowData);
      await downloadAffiliateMarketingFiles(rowData);

      // If we reach here, the download was successful
      console.log("Download completed successfully");
    } catch (error) {
      console.error("Download error:", error);

      // Don't show alert for user-cancelled actions or manual download messages
      if (
        error.message.includes("Files are being opened in new tabs") ||
        error.message.includes("Downloaded URL list file") ||
        error.message.includes("Download cancelled by user")
      ) {
        console.log("User chose manual download option:", error.message);
      } else {
        // Show alert only for actual errors
        alert(
          `Download Error:\n\n${error.message}\n\nPlease try again or contact support if the issue persists.`
        );
      }
    } finally {
      // Remove this row from downloading state
      setDownloadingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(rowKey);
        return newSet;
      });
    }
  };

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
    {
      Header: "Download All Files",
      accessor: "download_all",
      render: (row) => {
        const rowKey = row.uniqueID || row.id || Math.random().toString();
        const isDownloading = downloadingRows.has(rowKey);

        // Count available files for this row
        const availableFiles = [
          "Applicant_Aadhar_Card",
          "CoApplicant_Aadhar_Card",
          "Applicant_PAN_Card",
          "CoApplicant_PAN_Card",
          "oneYear_Bank_Statement",
          "GST_Returns",
          "Business_Registration_Document",
          "Electricity_Bill_Home",
          "Electricity_Bill_Office",
        ].filter(
          (field) =>
            row[field] &&
            row[field].trim() !== "" &&
            row[field].toLowerCase() !== "null" &&
            row[field].toLowerCase() !== "undefined"
        ).length;

        return (
          <div className="flex flex-col items-center gap-1">
            <Button
              title={
                <div className="flex items-center gap-1">
                  <FiDownload size={14} />
                  {isDownloading ? "Processing..." : "Download ZIP"}
                </div>
              }
              classNames={`${
                isDownloading ? "!bg-gray-400" : "!bg-green-600"
              } !text-white !px-3 !py-1 !text-sm`}
              onClick={() => downloadAllFilesAsZip(row)}
              disabled={isDownloading}
            />
            <span className="text-xs text-gray-500">
              {availableFiles === 0
                ? "No files"
                : `${availableFiles} file${availableFiles !== 1 ? "s" : ""}`}
            </span>
          </div>
        );
      },
    },
  ];

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      "Lead ID": item.uniqueID,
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
      "Business Annual Turnover": item.business_annual_turnover,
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
          {
            label: "Business Annual Turnover",
            value: "Business Annual Turnover",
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
