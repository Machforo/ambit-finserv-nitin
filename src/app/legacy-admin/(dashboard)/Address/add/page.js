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
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter, useSearchParams } from "next/navigation";

const schema = yup.object({
  address: yup.string().required("address is required"),
  mobile: yup.string().required("mobile is required"),
  email: yup.string().required("email is required"),
  subAddress: yup.string().required("sub address is required"),
});

const Add = () => {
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
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: apiUrls?.address?.getAddress,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleAddress = data?.data.find(
            (address) => address._id === id
          );
          setEditAddress(singleAddress);
        },
      });
    }
  };
  useEffect(() => {
    getSingleDetails(id);
  }, [id]);
  useEffect(() => {
    console.log(editAddress);
  }, [editAddress]);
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
  useEffect(() => {
    if (editAddress) {
      reset(editAddress);
    }
  }, [editAddress, reset]);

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

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add Address</h2>
      <form
        onSubmit={handleSubmit(editAddress?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <SimpleInput
          value={editAddress?.address}
          inputProps={register("address")}
          name="address"
          label="Address:"
          errors={errors?.address?.message}
          className="col-span-2" // Make the address field span both columns
        />
        <SimpleInput
          value={editAddress?.subAddress}
          inputProps={register("subAddress")}
          name="subAddress"
          label="Sub Address:"
          errors={errors?.subAddress?.message}
        />
        <SimpleInput
          value={editAddress?.mobile}
          inputProps={register("mobile")}
          name="mobile"
          type="number"
          label="Mobile:"
          errors={errors?.mobile?.message}
        />
        <SimpleInput
          value={editAddress?.email}
          inputProps={register("email")}
          name="email"
          type="email"
          label="Email:"
          errors={errors?.email?.message}
          className="col-span-2" // Make the email field span both columns
        />
        <div className="col-span-2 flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Add;
