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
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const schema = yup.object({
  address: yup.string().required("address is required"),
  mobile: yup.string().required("mobile is required"),
  email: yup.string().required("email is required"),
  subAddress: yup.string().required("sub address is required"),
});

const Address = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editAddress, setEditAddress] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: upDateLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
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
      address: editAddress?.address,
      subAddress: editAddress?.subAddress,
      mobile: editAddress?.mobile,
      email: editAddress?.email,
    },
  });

  const fetchAddress = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.address?.getAddress,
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
    fetchAddress();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.address?.addAddress,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        toast.success("Address added successfully");
        reset();
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.address.deleteAddress(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Address deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    patchQuery({
      url: apiUrls?.address?.updateAddress(editAddress?._id),
      patchData: {
        address: values?.address,
        subAddress: values?.subAddress,
        mobile: values?.mobile,
        email: values?.email,
      },
      onSuccess: () => {
        toast.success("Faq update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
      },
    });
  };

  const columns = [
    { Header: "Address", accessor: "address" },
    { Header: "Sub Address", accessor: "subAddress" },
    { Header: "mobile", accessor: "mobile" },
    { Header: "Email", accessor: "email" },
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
              router.push(`Address/add?id=${row._id}`);
              setEditAddress(row);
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
          <div
            onClick={() => {
              setOpenModal(true);
              setEditAddress(row);
            }}
            className="bg-[#2C3D4F] px-5 py-1 rounded cursor-pointer"
          >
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
            className="bg-red-400 px-5 py-1 rounded cursor-pointer"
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
        onSubmit={handleSubmit(editAddress?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editAddress?.address}
          inputProps={register("address")}
          name="address"
          label="address :"
          errors={errors?.address?.message}
        />
        <SimpleInput
          value={editAddress?.address}
          inputProps={register("subAddress")}
          name="subAddress"
          label="Sub Address :"
          errors={errors?.address?.message}
        />

        <SimpleInput
          value={editAddress?.mobile}
          inputProps={register("mobile")}
          name="mobile"
          type="number"
          label="mobile :"
          errors={errors?.mobile?.message}
        />
        <SimpleInput
          value={editAddress?.email}
          inputProps={register("email")}
          name="email"
          type="email"
          label="email :"
          errors={errors?.email?.message}
        />
        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setEditAddress({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Address"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("Address/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Address"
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

export default Address;
