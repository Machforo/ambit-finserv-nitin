"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import React, { useEffect, useState } from "react";
import MyTable from "@/src/components/table";
import { Box } from "@chakra-ui/react";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import moment from "moment";
import xlsx from "json-as-xlsx";
import Image from "next/image";

const QrCodes = () => {
  const [isMassUploadOpenModal, setIsMassUploadOpenModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [selectedFile, setSelectedFile] = useState();
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const [toggle, setToggle] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.qrCodes?.getQrCodes,
      onSuccess: (result) => {
        console.log(result,"hjh")
        setData(result);
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    fetchNews();
  }, [toggle]);

  const columns = [
    { Header: "Loan Account Number", accessor: "loan_id" },
    { Header: "Customer Name", accessor: "customer_name" },
    { Header: "Product Name", accessor: "product_name" },
    { Header: "System Tagging", accessor: "system_tagging" },
    { Header: "QR Code Link", accessor: "qr_code_link", render:(row) => (
        <Image src={row?.qr_code_link} width={100} height={100}/>
    ) },
    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => (
        <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>
      ),
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => <p>{moment(value?.updatedAt).format("h:mm A")}</p>,
    },
  ];

  const onPressSubmitFile = () => {
    console.log("Selected File:", selectedFile);

    if (!selectedFile) {
      console.log("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    postQuery({
      url: apiUrls?.qrCodes?.uploadQrCodes,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      postData: formData,
      onSuccess: () => {
        setToggle(!toggle);
        setIsMassUploadOpenModel(false);
        toast.success("Documents update successful");
        fetchNews();
      },
    });
  };

  const downloadLoanDetailsAsExcel = () => {
    const dataForExcel = data?.map((item) => ({
      loan_id: item.loan_id,
      customer_name: item.customer_name,
      product_name: item.product_name,
      system_tagging: item.system_tagging,
      qr_code_link: item.qr_code_link,
    }));

    const excelData = [
      {
        sheet: "Loan Details",
        columns: [
          { label: "Loan Account Number", value: "loan_id" },
          { label: "Customer Name", value: "customer_name" },
          { label: "Product Name", value: "product_name" },
          { label: "System Tagging", value: "system_tagging" },
          { label: "QR Code Link", value: "qr_code_link" },
        ],
        content: dataForExcel,
      },
    ];

    const settings = {
      fileName: "loan_details", // File name
      extraLength: 3, // A bigger number means that columns are wider
      writeOptions: {}, // Style options
    };

    xlsx(excelData, settings); // Download the Excel file
  };

  const getModalContentForMassUpload = () => {
    const downloadExcelTemplate = () => {
      const downloadLink = document.createElement("a");
      downloadLink.href = "/sample-for-qrcode.xlsx";
      downloadLink.download = "sample-for-qrcode.xlsx";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };

    return (
      <div>
        <div className="flex justify-between items-center mt-2">
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => {
              setSelectedFile(e.target.files[0]);
              console.log("Selected File:", e.target.files[0]);
            }}
          />
          <button
            className="bg-[#2c3e50] text-white font-bold py-2 px-4 rounded"
            onClick={onPressSubmitFile}
          >
            Submit
          </button>
        </div>
        <div className="flex justify-between mt-5">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={downloadExcelTemplate}
          >
            Download Excel Template
          </button>
        </div>
      </div>
    );
  };

  const handleCloseMassUploadModel = () => {
    setEditNews({});
    setIsMassUploadOpenModel(false);
  };

  if (loading || addFormLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Mass Upload QR Codes"
          classNames="!bg-[#2c3e50] mr-2 ml-2 mt-4"
          onClick={() => setIsMassUploadOpenModel(true)}
        />
        <Button
          title="Download Qr Codes"
          classNames="!bg-[#3498db] mr-2 ml-2 mt-4"
          onClick={downloadLoanDetailsAsExcel}
        />
      </div>
      <MyTable
        filterColumns={[
          "product_name"
        ]}
        data={data}
        columns={columns}
      />
      {isMassUploadOpenModal && (
        <CommonModal
          onModalClose={handleCloseMassUploadModel}
          Modaltitle="Upload QR Codes"
          renderContent={getModalContentForMassUpload}
          setOpenModal={setIsMassUploadOpenModel}
          isOpenModal={isMassUploadOpenModal}
        />
      )}
    </Box>
  );
};

export default QrCodes;
