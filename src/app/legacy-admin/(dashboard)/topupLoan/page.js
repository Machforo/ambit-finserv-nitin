"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Input, Flex } from "@chakra-ui/react";
import xlsx from "json-as-xlsx";
import moment from "moment";
import Button from "@/src/components/button";
import { AiOutlineFilePdf } from "react-icons/ai";

const LoanApplications = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const fetchedConnectorAgreement = async () => {
    setLoading(true);
    const queryParams = new URLSearchParams();

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);

    const url = `${apiUrls?.topupLoan?.getTopupLoan}?${queryParams.toString()}`;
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
    fetchedConnectorAgreement();
  }, []);

  const columns = [
    {
      Header: "Twelve Month Bank Statement",
      accessor: "twelve_month_bank_statement",
      render: (value) => (
        <a className="cursor-pointer" target="_blank" href={value?.twelve_month_bank_statement}>
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Full Name",
      accessor: "full_name",
    },
    {
      Header: "Mobile",
      accessor: "mobile",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Location",
      accessor: "location",
    },
    {
      Header: "State",
      accessor: "state",
    },
    {
      Header: "Pincode",
      accessor: "pincode",
    },
    {
      Header: "Applied On",
      accessor: "createdAt",
      render: (value) => {
        return (
          <p className="text-[#000]">
            {moment(value?.createdAt)?.format("DD/MM/YYYY hh:mm: A")}
          </p>
        );
      },
    },
  ];

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      "Full Name": item.full_name,
      Mobile: item.mobile,
      Email: item.email,
      Location: item.location,
      State: item.state,
      Pincode: item.pincode,
      twelve_month_bank_statement: item.twelve_month_bank_statement,
    }));

    const settings = {
      fileName: "Connector Agreement",
      extraLength: 3,
      writeOptions: {},
    };

    const sheetData = [
      {
        sheet: "Connector Agreement",
        columns: [
          { label: "Full Name", value: "Full Name" },
          { label: "Mobile", value: "Mobile" },
          { label: "Email", value: "Email" },
          { label: "Location", value: "Location" },
          { label: "State", value: "State" },
          { label: "Pincode", value: "Pincode" },
            { label: "Twelve Month Bank Statement", value: "twelve_month_bank_statement" },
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
        <Button
          title="Apply Filters"
          classNames="!bg-[#2c3e50]"
          onClick={fetchedConnectorAgreement}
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

export default LoanApplications;
