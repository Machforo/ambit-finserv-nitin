"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import ImagePicker from "@/src/components/imagePicker";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import { useSearchParams } from "next/navigation";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editAwards, setEditAwards] = useState({});
  const [uploadImage, setUploadImage] = useState("");
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: upDateLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.awards?.getAllAwards}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditAwards(singleData);
        },
      });
    }
  };
  useEffect(() => {
    getSingleDetails(id);
  }, [id]);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: editAwards?.title,
      description: editAwards?.description,
    },
  });
  useEffect(() => {
    if (editAwards) {
      reset(editAwards);
    }
  }, [editAwards, reset]);

  const fetchedAwards = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.awards?.getAllAwards,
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
    fetchedAwards();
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
          url: apiUrls?.awards.addAwards,
          postData: { ...values, image: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Awards added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.awards?.deleteAward(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Awards deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (!uploadImage && !editAwards?.image) {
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
          patchQuery({
            url: apiUrls?.awards?.updateAward(id),
            patchData: {
              title: values?.title,
              description: values?.description,
              image: data?.data,
            },
            onSuccess: () => {
              toast.success("Award update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      patchQuery({
        url: apiUrls?.awards?.updateAward(id),
        patchData: {
          ...values,
        },
        onSuccess: () => {
          toast.success("Award update successful");
          setToggle(!toggle);
          setOpenModal(false);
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
      <h2 className="text-2xl font-semibold text-center mb-5">Add Awards</h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="col-span-2 flex justify-center">
          <ImagePicker
            id={"fileUpload"}
            containerStyle={{
              height: "140px",
              width: "60%",
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultImage={editAwards?.image}
            onSelect={handleUploadImage}
            errors={errors?.image?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            inputProps={register("title")}
            value={editAwards?.title}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            inputProps={register("description")}
            value={editAwards?.description}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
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
