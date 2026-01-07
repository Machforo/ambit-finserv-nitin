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
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";
const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().required("Email is required"),
  address: yup.string().required("Address is required"),
  mobile_number: yup.string().required("Mobile is required"),
  designation: yup.string().required("Designation is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMedia, setEditMedia] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: apiUrls.mediaContact.getMediaContacts,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditMedia(singleData);
        },
      });
    }
  };
  useEffect(() => {
    getSingleDetails(id);
  }, [id]);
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
  useEffect(() => {
    if (editMedia) {
      reset(editMedia);
    }
  }, [editMedia, reset]);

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

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Media Contact
      </h2>
      <form
        onSubmit={handleSubmit(editMedia?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <SimpleInput
            value={editMedia?.name}
            inputProps={register("name")}
            name="Name"
            label="Name :"
            errors={errors?.name?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editMedia?.email}
            inputProps={register("email")}
            name="Email"
            label="Email :"
            type="email"
            errors={errors?.email?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editMedia?.address}
            inputProps={register("address")}
            name="Address"
            label="Address :"
            errors={errors?.address?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editMedia?.mobile_number}
            inputProps={register("mobile_number")}
            name="Mobile Number"
            type="number"
            label="Mobile Number :"
            errors={errors?.mobile_number?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editMedia?.designation}
            inputProps={register("designation")}
            name="Designation"
            label="Designation :"
            errors={errors?.designation?.message}
          />
        </div>
        <div className="col-span-2 flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Add;
