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
  name: yup.string().required("Name is required"),
  email: yup.string().required("Email is required"),
  address: yup.string().required("Address is required"),
  mobile_number: yup.string().required("Mobile is required"),
  designation: yup.string().required("Designation is required"),
});

const MediaContact = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMedia, setEditMedia] = useState({});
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
      name: editMedia?.name,
      email: editMedia?.email,
      address: editMedia?.address,
      mobile_number: editMedia?.mobile,
      designation: editMedia?.designation,
    },
  });

  const fetchMedia = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.mediaContact?.getMediaContacts,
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
    fetchMedia();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.mediaContact?.addMediaContacts,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Media Contact added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.mediaContact?.deleteMediaContacts,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Media Contact deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.mediaContact?.updateMediaContacts,
      putData: { ...values, _id: editMedia?._id },
      onSuccess: () => {
        toast.success("Media update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        handleClose();
      },
    });
  };

  const columns = [
    { Header: " Name", accessor: "name" },
    { Header: "Email", accessor: "email" },
    { Header: "Address", accessor: "address" },
    { Header: "Mobile Number", accessor: "mobile_number" },
    { Header: "Designation", accessor: "designation" },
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
              router.push(`MediaContact/add?id=${row._id}`);
              setEditMedia(row);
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

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editMedia?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editMedia?.name}
          inputProps={register("name")}
          name="Name"
          label="Name :"
          errors={errors?.name?.message}
        />
        <SimpleInput
          value={editMedia?.email}
          inputProps={register("email")}
          name="Email"
          label="Email :"
          type="email"
          errors={errors?.email?.message}
        />
        <SimpleInput
          value={editMedia?.address}
          inputProps={register("address")}
          name="Address"
          label="Address :"
          errors={errors?.address?.message}
        />
        <SimpleInput
          value={editMedia?.mobile_number}
          inputProps={register("mobile_number")}
          name="Mobile Number"
          type="number"
          label="Mobile Number :"
          errors={errors?.mobile_number?.message}
        />
        <SimpleInput
          value={editMedia?.designation}
          inputProps={register("designation")}
          name="Designation"
          label="Designation :"
          errors={errors?.designation?.message}
        />
        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setEditMedia({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Media Contact"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("MediaContact/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Media Contact"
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

export default MediaContact;
