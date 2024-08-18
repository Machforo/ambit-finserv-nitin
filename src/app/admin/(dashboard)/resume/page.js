"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box } from "@chakra-ui/react";
import { AiOutlineFilePdf } from "react-icons/ai";
import xlsx from "json-as-xlsx"; // Import json-as-xlsx for Excel export
import moment from "moment"; // For date formatting

const Resume = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const [toggle, setToggle] = useState(false);

  const fetchedResume = async () => {
    setLoading(true);
    await getQuery({
      url: `${apiUrls?.careers?.getJobResume}?type_of_resume=resume`,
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
    fetchedResume();
  }, [toggle]);

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      Resume: item.resume,
      Position: item.position,
      Name: `${item.first_name} ${item.last_name}`,
      Email: item.email,
      Mobile: item.mobile_number,
      Location: item.current_location,
      PreferredLocation: item.preferred_location,
      State: item.state,
      Date: moment(item.updatedAt).format("DD MMM YYYY"),
      Time: moment(item.updatedAt).format("h:mm A"),
    }));

    const settings = {
      fileName: "Resumes", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "Resumes",
        columns: [
          { label: "Resume", value: "Resume" },
          { label: "Position", value: "Position" },
          { label: "Name", value: "Name" },
          { label: "Email", value: "Email" },
          { label: "Mobile", value: "Mobile" },
          { label: "Location", value: "Location" },
          { label: "Preferred Location", value: "PreferredLocation" },
          { label: "State", value: "State" },
          { label: "Date", value: "Date" },
          { label: "Time", value: "Time" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const columns = [
    {
      Header: "Resumes",
      accessor: "resume",
      render: (value) => (
        <a aria-label="resume" className="cursor-pointer" target="_blank" href={value?.resume}>
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Name",
      accessor: "",
      render: (value) => (
        <p style={{ fontSize: 13, color: "black", fontWeight: "bold" }}>
          {value?.first_name} {value?.last_name}
        </p>
      ),
    },
    { Header: "Email", accessor: "email" },
    { Header: "Mobile", accessor: "mobile_number" },
    {Header: "Position", accessor: "position"},
    { Header: "Branch", accessor: "branch" },
    { Header: "Product", accessor: "product" },
    { Header: "Department", accessor: "department" },
    { Header: "Location", accessor: "current_location" },
    { Header: "Preferred Location", accessor: "preferred_location" },
    { Header: "State", accessor: "state" },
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
  ];

  if (loading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Export to Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </div>
      <MyTable filterColumns={['position','product', 'department', 'branch']} data={data} columns={columns} />
    </Box>
  );
};

export default Resume;
