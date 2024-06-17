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
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
const schema = yup.object({
  year: yup.number().required("Year is required"),
  description: yup.string().required("Description is required"),
});

const OurJourney = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editOurJourney, setEditOurJourney] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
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
      year: editOurJourney?.year,
      description: editOurJourney?.description,
    },
  });

  const fetchOurJourney = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.ourJourney?.getOurJourney,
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
    fetchOurJourney();
  }, [toggle]);

  const onSubmit = (values) => {
    console.log(values);
    reset();
    postQuery({
      url: apiUrls?.ourJourney?.addOurJourney,
      postData: { ...values, image: data?.data },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);

        toast.success("Our Journey added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.ourJourney?.deleteOurJourney,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Our Journey deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.ourJourney?.updateOurJourney,
      putData: { ...values, _id: editOurJourney?._id },
      onSuccess: () => {
        toast.success("Our Journey update successful");
        setToggle(!toggle);
        setOpenModal(false);
        handleClose();
        reset();
      },
    });
  };

  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1 },
    { Header: "Description", accessor: "description" },
    { Header: "Year", accessor: "year" },
    {
      Header: "Action",
      accessor: "actions",
      render: (row) => (
        <Flex>
          <IconButton
            zIndex={1}
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              router.push(`ourJourney/add?id=${row._id}`);
              setEditOurJourney(row);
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
    {
      Header: "Action",
      accessor: (row) => (
        <div className="flex gap-3">
          <div className="bg-[#2C3D4F] px-5 py-1 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="icon icon-tabler icon-tabler-pencil text-white"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
              <path d="M13.5 6.5l4 4" />
            </svg>
          </div>
          <div
            onClick={() => onClickDelete(row._id)}
            className="bg-red-400 px-5 py-1 rounded"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="icon icon-tabler icon-tabler-trash text-white"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 7l16 0" />
              <path d="M10 11l0 6" />
              <path d="M14 11l0 6" />
              <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
              <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
            </svg>
          </div>
        </div>
      ),
    },
  ];

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editOurJourney?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editOurJourney?.description}
          inputProps={register("description")}
          name="description"
          label="Description :"
          errors={errors?.description?.message}
        />
        <SimpleInput
          value={editOurJourney?.year}
          inputProps={register("year")}
          name="year"
          type="number"
          label="Year :"
          errors={errors?.year?.message}
        />
        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setEditOurJourney({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Our Journey"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("ourJourney/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Our Journey"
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
    </Box>
  );
};

export default OurJourney;
