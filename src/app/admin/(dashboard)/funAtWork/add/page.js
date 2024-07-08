"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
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
import { Box, Flex, IconButton, Image } from "@chakra-ui/react";
import { DeleteIcon, EditIcon, InfoIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";
const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  image_text: yup.string().required("Image text is required"),
});

const Add = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [isOpenModal, setOpenModal] = useState(false);
  const [isOpenModalTwo, setIsModalTwoOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editTestimonial, setEditTestimonial] = useState({});
  const [uploadImage, setUploadImage] = useState("");
  const [funAtWorkDetailId, setFunAtWorkDetailId] = useState("");
  const [uploadSecondImage, setUploadSecondImage] = useState("");
  const [imageText, setImageText] = useState("");
  const [data, setData] = useState([]);
  const [funAtWorkDetails, setFunAtWorkDetails] = useState({});
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();

  const [toggle, setToggle] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {},
  });
  useEffect(() => {
    if (editTestimonial) {
      reset(editTestimonial);
    }
  }, [editTestimonial, reset]);

  const fetchedTestimonial = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.funAtWork?.getFunAtWork,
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
    fetchedTestimonial();
  }, [toggle]);
  const getSingleFunAtWorkDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.funAtWork?.getSingleFunAtWork}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditTestimonial(singleData);
        },
      });
    }
  };
  useEffect(() => {
    getSingleFunAtWorkDetails(id);
  }, [id]);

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
          url: apiUrls?.funAtWork?.addFunAtWork,
          postData: {
            title: values?.title,
            description: values?.description,
            image: [
              {
                url: data?.data,
                description: values?.image_text,
              },
            ],
          },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Image added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.funAtWork?.deleteFunAtWork,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Image deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (uploadImage) {
      postQuery({
        url: apiUrls?.upload?.uploadImage,
        postData: {
          base64String: uploadImage,
          fileType: "image",
        },
        onSuccess: (data) => {
          putQuery({
            url: apiUrls?.funAtWork?.updateFunAtWork,
            putData: {
              _id: id,
              title: values?.title,
              description: values?.description,
            },
            onSuccess: () => {
              toast.success("Image update successful");
              setToggle(!toggle);
              setOpenModal(false);
              reset();
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.funAtWork?.updateFunAtWork,
        putData: {
          _id: id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Fun at work updated successfully");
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

  const handleSecondImageUpload = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadSecondImage(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Fun At Work
      </h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <SimpleInput
            inputProps={register("title")}
            value={editTestimonial?.title}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
            placeholder="Enter Title"
          />
          <SimpleInput
            inputProps={register("description")}
            value={editTestimonial?.description}
            name="Description"
            label="Description :"
            errors={errors?.description?.message}
            placeholder="Enter Description"
          />
        </div>
        <div>
          <ImagePicker
            id={"fileUpload"}
            containerStyle={{
              height: "140px",
              width: "100%", // Adjusted width for full width within the column
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultImage={editTestimonial?.image}
            onSelect={handleUploadImage}
            errors={errors?.image?.message}
          />
          <SimpleInput
            inputProps={register("image_text")}
            value={editTestimonial?.image_text}
            name="Image Text"
            label="Image Text :"
            errors={errors?.image_text?.message}
            placeholder="Enter image description"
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
