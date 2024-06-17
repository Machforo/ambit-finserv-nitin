"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import ImagePicker from "@/src/components/imagePicker";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const schema = yup.object({
  location: yup.string().required("Location is required"),
  state: yup.string().required("State is required"),
  position: yup.string().required("Position is required"),
  product: yup.string().required("Product is required"),
  department: yup.string().required("Department is required"),
  experience_required: yup.string().required("Department is required"),
  education: yup.string().required("Education is required"),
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
      career_name: editNews?.description,
      career_role: editNews?.career_role,
      project_role: editNews?.project_role,
      business_area: editNews?.business_area,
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
