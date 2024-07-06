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
import { Image, Flex, IconButton, Box } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";
const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  stars: yup.string().required("Stars is required"),
  date: yup.string().required("Date is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editTestimonial, setEditTestimonial] = useState({});
  const [uploadImage, setUploadImage] = useState("");
  const [data, setData] = useState([]);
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
    defaultValues: {
      title: editTestimonial?.title,
      description: editTestimonial?.description,
      stars: editTestimonial?.stars,
      date: editTestimonial?.date,
    },
  });
  useEffect(() => {
    if (editTestimonial) {
      reset(editTestimonial);
    }
  }, [editTestimonial, reset]);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.testimonial?.getTestimonials}`,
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
    getSingleDetails(id);
  }, [id]);

  const fetchedTestimonial = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.testimonial?.getTestimonials,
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
          url: apiUrls?.testimonial?.addTestimonial,
          postData: { ...values, image: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Testimonial added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.testimonial?.deleteTestimonial,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Testimonial deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (!uploadImage && !editTestimonial?.image) {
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
            url: apiUrls?.testimonial?.updateTestimonial,
            putData: {
              _id: editTestimonial?._id,
              title: values?.title,
              description: values?.description,
              stars: values?.stars,
              date: values?.date,

              image: data?.data,
            },
            onSuccess: () => {
              toast.success("Testimonial update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.testimonial?.updateTestimonial,
        putData: {
          _id: editTestimonial?._id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Testimonial update successful");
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
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Testimonial
      </h2>
      <form
        onSubmit={handleSubmit(editTestimonial?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <div className="flex justify-center">
            <ImagePicker
              id={"fileUpload"}
              containerStyle={{
                height: "140px",
                width: "60%",
                margin: "0 auto",
                marginTop: "20px",
              }}
              defaultImage={editTestimonial?.image}
              onSelect={handleUploadImage}
              errors={errors?.image?.message}
            />
          </div>
          <SimpleInput
            inputProps={register("title")}
            value={editTestimonial?.title}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
          />
          <SimpleInput
            value={editTestimonial?.description}
            inputProps={register("description")}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
          />
        </div>
        <div>
          <SimpleInput
            inputProps={register("stars")}
            value={editTestimonial?.stars}
            name="stars"
            type="number"
            label="Stars :"
            errors={errors?.stars?.message}
          />
          <Controller
            defaultValue={editTestimonial?.date}
            name="date"
            control={control}
            render={({ field: { onChange, value }, formState: { errors } }) => (
              <DateInput
                value={value}
                onChange={(date) => onChange(date)}
                error={errors?.date?.message}
              />
            )}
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
