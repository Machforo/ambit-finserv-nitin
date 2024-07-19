"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box } from "@chakra-ui/react";
import moment from 'moment';
import xlsx from 'json-as-xlsx'; // Import json-as-xlsx for Excel export

const NachMandate = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();

  const fetchedNachMandate = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.nachMandate?.getNachMandate,
      onSuccess: (result) => {
        console.log(result, "nach");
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
    fetchedNachMandate();
  }, []);

  const columns = [
    { Header: "Account Number", accessor: "loan_account_number" },
    { Header: "Mobile Number", accessor: "registered_mobile" },
    { Header: "Type Of Request", accessor: "type_of_request" },
    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => {return(
        <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>
      )},
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => {return(
        <p>{moment(value?.updatedAt).format("h:mm A")}</p>
      )},
    },

    {
      Header: "Requested At",
      accessor: "",
      render: (row) => (
        <div>{moment(row?.updatedAt)?.format("DD/MM/YYYY hh:mm A")}</div>
      ),
    },
  ];

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      "Account Number": item.loan_account_number,
      "Mobile Number": item.registered_mobile,
      "Type Of Request": item.type_of_request,
      "Requested At": moment(item?.updatedAt)?.format("DD/MM/YYYY hh:mm A"),
    }));

    const settings = {
      fileName: "NachMandate", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "NachMandate",
        columns: [
          { label: "Account Number", value: "Account Number" },
          { label: "Mobile Number", value: "Mobile Number" },
          { label: "Type Of Request", value: "Type Of Request" },
          { label: "Requested At", value: "Requested At" },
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
      <div className="flex justify-end mb-5">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={handleDownloadExcel}
        >
          Download Excel
        </button>
      </div>
      <MyTable data={data} columns={columns} />
    </Box>
  );
};

export default NachMandate;
