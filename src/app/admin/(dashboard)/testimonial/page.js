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
import { Image, Flex, IconButton, Box, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import moment from "moment";
const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  stars: yup.string().required("Stars is required"),
  date: yup.string().required("Date is required"),
});

const Testimonials = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editTestimonial, setEditTestimonial] = useState({});
  const [uploadImage, setUploadImage] = useState("");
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
      title: editTestimonial?.title,
      description: editTestimonial?.description,
      stars: editTestimonial?.stars,
      date: editTestimonial?.date,
    },
  });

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

  const columns = [
    { Header: "Title", accessor: "title" },
    {
      Header: "Image",
      accessor: "image",
      render: (value) => <Image src={value?.image} />,
    },
    { Header: "Description", accessor: "description" },
    { Header: "Stars", accessor: "stars" },
    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => {return(
        <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>
      )},
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => {return(
        <p>{moment(value?.updatedAt).format("h:mm A")}</p>
      )},
    },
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
              router.push(`testimonial/add?id=${row._id}`);
              setEditTestimonial(row);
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
        onSubmit={handleSubmit(editTestimonial?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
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

        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setUploadImage("");
    setEditTestimonial({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Testimonial"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("testimonial/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Testimonial"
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

export default Testimonials;
