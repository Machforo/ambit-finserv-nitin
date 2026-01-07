"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import React, { useEffect, useState } from "react";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import ImagePicker from "@/src/components/imagePicker";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import xlsx from "json-as-xlsx"; // Import json-as-xlsx for Excel export
import moment from "moment";

const schema = yup.object({
  location: yup.string().required("Location is required"),
  state: yup.string().required("State is required"),
  position: yup.string().required("Position is required"),
  product: yup.string().required("Product is required"),
  department: yup.string().required("Department is required"),
  experience_required: yup.string().required("Experience Required is required"),
  education: yup.string(),
  jd: yup.string(),
  skill_set_required: yup.string(),
});

const Careers = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [isMassUploadOpenModal, setIsMassUploadOpenModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [selectedFile, setSelectedFile] = useState();
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const router = useRouter();
  const [toggle, setToggle] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      location: editNews?.location,
      state: editNews?.state,
      position: editNews?.position,
      product: editNews?.product,
      department: editNews?.department,
      experience_required: editNews?.experience_required,
      education: editNews?.education,
      jd: editNews?.jd,
      skill_set_required: editNews?.skill_set_required,
    },
  });

  const fetchNews = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.careers?.getCareer,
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
      url: apiUrls?.careers?.addCareer,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Career added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.careers?.deleteCareer,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Career deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.careers?.updateCareer,
      putData: { ...values, _id: editNews?._id },
      onSuccess: () => {
        toast.success("Career update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        handleClose();
      },
    });
  };

  const columns = [
    { Header: "Location", accessor: "location" },
    { Header: "State", accessor: "state" },
    { Header: "Position", accessor: "position" },
    { Header: "Product", accessor: "product" },
    { Header: "Department", accessor: "department" },
    { Header: "Experience Required", accessor: "experience_required" },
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

    // { Header: "Education", accessor: "education" },
    // { Header: "JD", accessor: "jd" },
    // { Header: "Skill Set Required", accessor: "skill_set_required" },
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
              router.push(`careers/add?id=${row._id}`);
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
      url: apiUrls?.careers?.uploadCareer,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      postData: formData,
      onSuccess: () => {
        setIsMassUploadOpenModel(false);
        toast.success("Career update successful");
        fetchNews();
      },
    });
  };

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      Location: item.location,
      State: item.state,
      Position: item.position,
      Product: item.product,
      Department: item.department,
      "Experience Required": item.experience_required,
      Education: item.education,
      JD: item.jd,
      "Skill Set Required": item.skill_set_required,
    }));

    const settings = {
      fileName: "Careers", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "Careers",
        columns: [
          { label: "Location", value: "Location" },
          { label: "State", value: "State" },
          { label: "Position", value: "Position" },
          { label: "Product", value: "Product" },
          { label: "Department", value: "Department" },
          { label: "Experience Required", value: "Experience Required" },
          { label: "Education", value: "Education" },
          { label: "JD", value: "JD" },
          { label: "Skill Set Required", value: "Skill Set Required" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const getModalContentForMassUpload = () => {
    const downloadExcel = () => {
      const downloadLink = document.createElement("a");
      downloadLink.href = "/careers.xlsx";
      downloadLink.download = "careers.xlsx";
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

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editNews?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editNews?.location}
          inputProps={register("location")}
          name="Location"
          label="Location :"
          errors={errors?.location?.message}
        />
        <SimpleInput
          value={editNews?.state}
          inputProps={register("state")}
          name="State"
          label="State :"
          errors={errors?.state?.message}
        />
        <SimpleInput
          value={editNews?.position}
          inputProps={register("position")}
          name="Position"
          label="Position :"
          errors={errors?.position?.message}
        />
        <SimpleInput
          value={editNews?.product}
          inputProps={register("product")}
          name="Product"
          label="Product :"
          errors={errors?.product?.message}
        />
        <SimpleInput
          value={editNews?.department}
          inputProps={register("department")}
          name="Department"
          label="Department :"
          errors={errors?.department?.message}
        />
        <SimpleInput
          value={editNews?.experience_required}
          inputProps={register("experience_required")}
          name="Experience Required"
          label="Experience Required :"
          errors={errors?.experience_required?.message}
        />
        <SimpleInput
          value={editNews?.education}
          inputProps={register("education")}
          name="Education"
          label="Education :"
          errors={errors?.education?.message}
        />
        <SimpleInput
          value={editNews?.jd}
          inputProps={register("jd")}
          name="JD"
          label="JD :"
          errors={errors?.jd?.message}
        />
        <SimpleInput
          value={editNews?.skill_set_required}
          inputProps={register("skill_set_required")}
          name="Skill Set Required"
          label="Skill Set Required :"
          errors={errors?.skill_set_required?.message}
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

  const handleCloseMassUploadModel = () => {
    reset();
    setEditNews({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Career"
          classNames="!bg-[#2c3e50] mt-4"
          onClick={() => router.push("careers/add")}
        />
        <Button
          title="Mass Upload Career"
          classNames="!bg-[#2c3e50] mr-2 ml-2 mt-4"
          onClick={() => setIsMassUploadOpenModel(true)}
        />
        <Button
          title="Export to Excel"
          classNames="!bg-[#2c3e50] ml-2 mt-4"
          onClick={handleDownloadExcel}
        />
      </div>
      <MyTable
        filterColumns={[
          "location",
          "state",
          "position",
          "product",
          "department",
          "experience_required",
        ]}
        data={data}
        columns={columns}
      />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Career"
          renderContent={getModalContent}
          setOpenModal={setOpenModal}
          isOpenModal={isOpenModal}
        />
      )}
      {isMassUploadOpenModal && (
        <CommonModal
          onModalClose={handleCloseMassUploadModel}
          Modaltitle="Upload Careers"
          renderContent={getModalContentForMassUpload}
          setOpenModal={setIsMassUploadOpenModel}
          isOpenModal={isMassUploadOpenModal}
        />
      )}
      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
    </Box>
  );
};

export default Careers;
