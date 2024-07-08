"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import DateInput from "@/src/components/dateInput";
import ImagePicker from "@/src/components/imagePicker";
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
import Image from "next/image";

import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  description: yup.string().required("Description is required"),
  designation: yup.string().required("Designation is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editLeadership, setEditLeadership] = useState({});
  const [uploadImage, setUploadImage] = useState("");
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
        url: `${apiUrls?.leadership?.getLeadership}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditLeadership(singleData);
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
      name: editLeadership?.name,
      description: editLeadership?.description,
      designation: editLeadership?.designation,
    },
  });
  useEffect(() => {
    if (editLeadership) {
      reset(editLeadership);
    }
  }, [editLeadership, reset]);

  const fetchLeadership = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.leadership?.getLeadership,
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
    fetchLeadership();
  }, [toggle]);

  const onSubmit = (values) => {
    if (!uploadImage) {
      toast.error("Please add image");
      return;
    }

    postQuery({
      url: apiUrls?.upload?.uploadImage,
      postData: {
        base64String: uploadImage,
        fileType: "image",
      },
      onSuccess: (data) => {
        postQuery({
          url: apiUrls?.leadership?.addLeadership,
          postData: { ...values, image: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Leadership added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.leadership?.deleteLeadership,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Leadership deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (!uploadImage && !editLeadership?.image) {
      toast.error("Please add image");
      return;
    }

    if (uploadImage) {
      postQuery({
        url: apiUrls?.upload?.uploadImage,
        postData: {
          base64String: uploadImage,
          fileType: "image",
        },
        onSuccess: (data) => {
          putQuery({
            url: apiUrls?.leadership?.updateLeadership,
            putData: {
              _id: id,
              ...values,
            },
            onSuccess: () => {
              toast.success("Leadership update successful");
              setToggle(!toggle);
              setOpenModal(false);
              reset();
              handleClose();
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.leadership?.updateLeadership,
        putData: {
          _id: id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Leadership update successful");
          setToggle(!toggle);
          setOpenModal(false);
          handleClose();
        },
      });
    }
  };

  const handleUploadImage = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadImage(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Leadership
      </h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <div className="flex justify-center">
            <ImagePicker
              id={"fileUpload"}
              containerStyle={{
                height: "140px",
                width: "100%", // Adjusted width for full width within the column
                margin: "0 auto",
                marginTop: "20px",
              }}
              defaultImage={editLeadership?.image}
              onSelect={handleUploadImage}
              errors={errors?.image?.message}
            />
          </div>
          <SimpleInput
            inputProps={register("name")}
            value={editLeadership?.name}
            name="name"
            label="Name :"
            errors={errors?.name?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editLeadership?.description}
            inputProps={register("description")}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
          />
          <SimpleInput
            value={editLeadership?.designation}
            inputProps={register("designation")}
            name="designation"
            label="Designation :"
            errors={errors?.designation?.message}
          />
          <div className="flex justify-end mt-5">
            <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Add;
