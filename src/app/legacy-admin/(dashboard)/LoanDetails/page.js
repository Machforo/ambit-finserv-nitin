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


const LoanDetails = () => {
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
      url: apiUrls?.loandetails?.getLoanDetails,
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
    fetchNews();
  }, [toggle]);


  const columns = [
    { Header: "Loan Account Number", accessor: "loan_account_number" },
    { Header: "Customer Name", accessor: "customer_name" },
    { Header: "Registered Mobile", accessor: "registered_mobile" },
    { Header: "Registered Email", accessor: "registered_email" },
    { Header: "Installment Amount", accessor: "installment_amount" },
    { Header: "Sanction Amount", accessor: "sanction_amount" },
    { Header: "UMRN", accessor: "umrn" },
    { Header: "EMI Due Date", accessor: "emi_due_date" },
    { Header: "Next EMI Due Date", accessor: "next_emi_due_date" },
    { Header: "Bank Name", accessor: "bank_name" },
    { Header: "Bank Account No.", accessor: "bank_account_no" },
    { Header: "Bank IFSC Code", accessor: "bank_ifsc_code" },
    { Header: "Bank MICR No", accessor: "bank_micr_no" },
    { Header: "Bank Branch", accessor: "bank_branch" },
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

  const onPressSubmitFile = () => {
    console.log("Selected File:", selectedFile);

    if (!selectedFile) {
      console.log("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    postQuery({
      url: apiUrls?.loandetails?.uploadLoanDetails,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      postData: formData,
      onSuccess: () => {
        setToggle(!toggle)
        setIsMassUploadOpenModel(false);
        toast.success("Documents update successful");
        fetchNews();
      },
    });
  };

  const getModalContentForMassUpload = () => {
    const downloadExcel = () => {
      const downloadLink = document.createElement("a");
      downloadLink.href = "/loandetails.xlsx";
      downloadLink.download = "loandetails.xlsx";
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
            onClick={downloadExcel}
          >
            Download Excel
          </button>
        </div>
      </div>
    );
  };



  const handleCloseMassUploadModel = () => {
    setEditNews({});
    setIsMassUploadOpenModel(false)
  };

  if (loading || addFormLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Mass Upload Loan Details"
          classNames="!bg-[#2c3e50] mr-2 ml-2 mt-4"
          onClick={() => setIsMassUploadOpenModel(true)}
        />
      </div>
      <MyTable
        filterColumns={[
          "location",
          "state",
          "position",
          "product",
          "department",
        ]}
        data={data}
        columns={columns}
      />
      {isMassUploadOpenModal && (
        <CommonModal
          onModalClose={handleCloseMassUploadModel}
          Modaltitle="Upload Loan Details"
          renderContent={getModalContentForMassUpload}
          setOpenModal={setIsMassUploadOpenModel}
          isOpenModal={isMassUploadOpenModal}
        />
      )}
    </Box>
  );
};

export default LoanDetails;
