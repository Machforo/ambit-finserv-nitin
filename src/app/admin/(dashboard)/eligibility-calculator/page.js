"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Input, Flex, Select, IconButton, Text } from "@chakra-ui/react";
import xlsx from "json-as-xlsx";
import moment from "moment";
import Button from "@/src/components/button";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

const EligibilityCalculator = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanType, setLoanType] = useState("");
  const { getQuery } = useGetQuery();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit, setPageLimit] = useState(50);

  const [totalPages, setTotalPages] = useState(0);
  const [totalEntries, setTotalEntries] = useState(0);

  const fetchedEligibilityCalculator = async () => {
    setLoading(true);
    const queryParams = new URLSearchParams();
    queryParams.delete("page");
    queryParams.delete("limit");

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);
    if (loanType) queryParams.append("loan_type", loanType);

    let url = `${
      apiUrls?.eligibilityCalculator?.getEligibilityCalculator
    }?${queryParams.toString()}`;
    if (pageLimit) url += `&limit=${pageLimit}`;
    if (currentPage) url += `&page=${currentPage}`;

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
  };

  useEffect(() => {
    fetchedEligibilityCalculator();
  }, [currentPage, pageLimit]);

  const columns = [
    {
      Header: "Name",
      accessor: "name",
    },
    {
      Header: "Date of Birth",
      accessor: "dob",
      render: (value) => {
        return <p>{moment(value?.dob).format("DD MMM YYYY")}</p>;
      },
    },
    {
      Header: "Phone Number",
      accessor: "phone_number",
    },
    {
      Header: "City",
      accessor: "city",
    },
    {
      Header: "State",
      accessor: "state",
    },
    // {
    //   Header: "Loan Type",
    //   accessor: "loan_type",
    // },
    // {
    //   Header: "OTP",
    //   accessor: "otp",
    // },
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
    const queryParams = new URLSearchParams();
    queryParams.delete("page");
    queryParams.delete("limit");

    if (fromDate) queryParams.append("fromDate", fromDate);
    if (toDate) queryParams.append("toDate", toDate);
    if (loanType) queryParams.append("loan_type", loanType);

    let url = `${
      apiUrls?.eligibilityCalculator?.getEligibilityCalculator
    }?${queryParams.toString()}&excel=true`;

    getQuery({
      url: url,
      onSuccess: (result) => {
        const dataForExcel = result.data.map((item) => ({
          Name: item.name,
          "Date of Birth": item.dob,
          "Phone Number": item.phone_number,
          City: item.city,
          State: item.state,
          "Loan Type": item.loan_type,
          OTP: item.otp,
          Date: moment(item.updatedAt).format("DD MMM YYYY"),
          Time: moment(item.updatedAt).format("h:mm A"),
          "UTM Campaign": item.utm_campaign,
          "UTM Source": item.utm_source,
          "UTM Medium": item.utm_medium,
        }));

        const settings = {
          fileName: "EligibilityCalculator",
          extraLength: 3,
          writeOptions: {},
        };

        const sheetData = [
          {
            sheet: "EligibilityCalculator",
            columns: [
              { label: "Name", value: "Name" },
              { label: "Date of Birth", value: "Date of Birth" },
              { label: "Phone Number", value: "Phone Number" },
              { label: "City", value: "City" },
              { label: "State", value: "State" },
              { label: "Loan Type", value: "Loan Type" },
              { label: "OTP", value: "OTP" },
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
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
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
          <option value="secured business loan">Secured Business Loan</option>
          <option value="unsecured business loan">Unsecured Business Loan</option>
        </Select>
        <Button
          title="Apply Filters"
          classNames="!bg-[#2c3e50]"
          onClick={fetchedEligibilityCalculator}
        />
        <Button
          title="Download Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </Flex>
      <p>Total No. of entries : {totalEntries}</p>
      <MyTable
        filterColumns={["loan_type", "city", "state"]}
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
            onClick={() => {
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
            onClick={() => {
              setCurrentPage(currentPage + 1);
            }}
            disabled={currentPage >= totalPages}
            variant="outline"
            colorScheme="blue"
            aria-label="Next page"
          />
          <Select
            value={pageLimit}
            onChange={(e) => {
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

export default EligibilityCalculator;
