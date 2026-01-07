"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import xlsx from "json-as-xlsx"; // Import json-as-xlsx for Excel export
import moment from "moment";

const schema = yup.object({
  branch_location: yup.string().required("Location is required"),
  state: yup.string().required("State Name is required"),
  branch_address: yup.string().required("Address Role is required"),
});

const BranchAddress = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [isMassUploadOpenModal, setIsMassUploadOpenModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const [selectedFile, setSelectedFile] = useState();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

const handleSelectRow = (id) => {
  setSelectedRows((prevSelected) =>
    prevSelected.includes(id)
      ? prevSelected.filter((rowId) => rowId !== id)
      : [...prevSelected, id]
  );
};

const handleSelectAll = (selectAll) => {
  setSelectedRows(selectAll ? data.map((item) => item._id) : []);
};

const handleDeleteAll = () => {
  if (selectedRows.length === 0) {
    toast.info("No items selected");
    return;
  }

  postQuery({
    url: apiUrls?.branchAddress?.deleteMultiBranchAddress,
    postData: { ids: selectedRows },
    onSuccess: () => {
      setToggle(!toggle);
      setSelectedRows([]);
      toast.success("Selected branch addresses deleted successfully");
    },
  });
};


  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      branch_location: editNews?.branch_location,
      state: editNews?.state,
      branch_address: editNews?.branch_address,
    },
  });

  const fetchNews = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.branchAddress?.getBranchAddress,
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

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.branchAddress?.addBranchAddress,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Branch address added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.branchAddress?.deleteBranchAddress,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Branch address deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.branchAddress?.updateBranchAddress,
      putData: { ...values, _id: editNews?._id },
      onSuccess: () => {
        toast.success("Branch Address update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        handleClose();
      },
    });
  };

  const columns = [
    {
      Header: (
        <input
          type="checkbox"
          onChange={(e) => handleSelectAll(e.target.checked)}
          checked={data.length > 0 && selectedRows.length === data.length}
        />
      ),
      accessor: "select",
      render: ({ _id }) => (
        <input
          type="checkbox"
          checked={selectedRows.includes(_id)}
          onChange={() => handleSelectRow(_id)}
        />
      ),
    },
    { Header: "Branch Location", accessor: "branch_location" },
    { Header: "State", accessor: "state" },
    { Header: "Branch Address", accessor: "branch_address" },
    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>,
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => <p>{moment(value?.updatedAt).format("h:mm A")}</p>,
    },
    {
      Header: "Action",
      accessor: "actions",
      render: (row) => (
        <Flex>
          <IconButton
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              router.push(`branchAddress/add?id=${row._id}`);
              setEditNews(row);
            }}
            mr="2"
          />
          <IconButton
            icon={<DeleteIcon />}
            colorScheme="red"
            aria-label="Delete"
            onClick={() => {
              setDeleteId(row._id);
              onOpen();
            }}
          />
        </Flex>
      ),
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
      url: apiUrls?.branchAddress?.uploadBranchAddress,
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


  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      "Branch Location": item.branch_location,
      State: item.state,
      "Branch Address": item.branch_address,
    }));

    const settings = {
      fileName: "BranchAddresses", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "Branch Addresses",
        columns: [
          { label: "Branch Location", value: "Branch Location" },
          { label: "State", value: "State" },
          { label: "Branch Address", value: "Branch Address" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editNews?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editNews?.branch_location}
          inputProps={register("branch_location")}
          name="Branch Location"
          label="Branch Location :"
          errors={errors?.branch_location?.message}
        />

        <SimpleInput
          value={editNews?.state}
          inputProps={register("state")}
          name="State"
          label="State :"
          errors={errors?.state?.message}
        />

        <SimpleInput
          value={editNews?.branch_address}
          inputProps={register("branch_address")}
          name="Branch Address"
          label="Branch Address :"
          errors={errors?.branch_address?.message}
        />

        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setEditNews({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  const getModalContentForMassUpload = () => {
    const downloadExcel = () => {
      const downloadLink = document.createElement("a");
      downloadLink.href = "/branchaddress.xlsx";
      downloadLink.download = "branchaddress.xlsx";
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


  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Branch Address"
          classNames="!bg-[#2c3e50]"
          onClick={() => {
            router.push("branchAddress/add")
          }}
        />
        <Button
          title="Export to Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
        <Button
          title="Mass Upload Branch Address"
          classNames="!bg-[#2c3e50] mr-2 ml-2"
          onClick={() => setIsMassUploadOpenModel(true)}
        />
        <Button
          title="Delete All Selected"
          classNames="!bg-red-500"
          onClick={handleDeleteAll}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Branch Address"
          renderContent={getModalContent}
          setOpenModal={setOpenModal}
          isOpenModal={isOpenModal}
        />
      )}
      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
      {isMassUploadOpenModal && (
        <CommonModal
          onModalClose={handleCloseMassUploadModel}
          Modaltitle="Upload Branch Address"
          renderContent={getModalContentForMassUpload}
          setOpenModal={setIsMassUploadOpenModel}
          isOpenModal={isMassUploadOpenModal}
        />
      )}
    </Box>
  );
  };

export default BranchAddress;
