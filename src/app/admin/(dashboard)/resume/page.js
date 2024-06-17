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
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
// import ReactQuill from 'react-quill';
import "react-quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import { AiOutlineFilePdf } from "react-icons/ai";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  date: yup.string().required("Date is required"),
});

const Blogs = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editBlogs, setEditBlogs] = useState({});
  const [uploadImage, setUploadImage] = useState("");
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: upDateLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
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
      title: editBlogs?.title,
      description: editBlogs?.description,
      date: editBlogs?.date,
    },
  });

  const fetchedBlogs = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.careers?.getJobResume,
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
    fetchedBlogs();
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
          url: apiUrls?.blogs?.addBlogs,
          postData: { ...values, image: data?.data, category: "blog" },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Blog added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.blogs.deleteBlog(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Blog deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (!uploadImage && !editBlogs?.image) {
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
            url: apiUrls?.blogs?.updateBlog(editBlogs?._id),
            patchData: {
              title: values?.title,
              description: values?.description,
              date: values?.date,
              image: data?.data,
              category: "blog",
            },
            onSuccess: () => {
              toast.success("Blog update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      patchQuery({
        url: apiUrls?.blogs?.updateBlog(editBlogs?._id),
        patchData: {
          ...values,
        },
        onSuccess: () => {
          toast.success("Blog update successful");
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
    {
      Header: "Resumes",
      accessor: "resume",
      render: (value) => (
        <a className="cursor-pointer" target="_blank" href={value?.resume}>
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Name",
      accessor: "",
      render: (value) => (
        <p style={{ fontSize: 13, color: "black", fontWeight: "bold" }}>
          {value?.first_name} {value?.last_name}
        </p>
      ),
    },
    { Header: "Email", accessor: "email" },
    { Header: "Mobile", accessor: "mobile_number" },
    { Header: "Location", accessor: "current_location" },
    { Header: "Preferred Location", accessor: "preferred_location" },
    { Header: "State", accessor: "state" },
    // {
    //   Header: "Action",
    //   accessor: "actions",
    //   render: (row) => (
    //     <Flex>
    //       <IconButton
    //         zIndex={1}
    //         icon={<EditIcon />}
    //         colorScheme="blue"
    //         aria-label="Edit"
    //         onClick={() => {
    //           setOpenModal(true);
    //           setEditBlogs(row);
    //         }}
    //         mr="2"
    //       />
    //       <IconButton
    //         icon={<DeleteIcon />}
    //         colorScheme="red"
    //         aria-label="Delete"
    //         onClick={() => onClickDelete(row._id)}
    //       />
    //     </Flex>
    //   ),
    // },
  ];

  const getModalContent = () => {
    return (
      <div className="modal-content-container max-h-[500px] overflow-y-auto">
        <form
          onSubmit={handleSubmit(editBlogs?._id ? onUpdate : onSubmit)}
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
              defaultImage={editBlogs?.image}
              onSelect={handleUploadImage}
              errors={errors?.image?.message}
            />
          </div>
          <SimpleInput
            inputProps={register("title")}
            value={editBlogs?.title}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
          />
          <Controller
            defaultValue={editBlogs?.description}
            control={control}
            name="description"
            render={({ field }) => (
              <ReactQuill
                {...field}
                theme="snow"
                modules={{
                  toolbar: [
                    [{ header: "1" }, { header: "2" }, { font: [] }],
                    [{ size: [] }],
                    ["bold", "italic", "underline", "strike", "blockquote"],
                    [
                      { list: "ordered" },
                      { list: "bullet" },
                      { indent: "-1" },
                      { indent: "+1" },
                    ],
                    ["link", "image", "video"],
                    ["clean"],
                  ],
                }}
              />
            )}
          />

          <Controller
            defaultValue={editBlogs?.date}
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
      </div>
    );
  };

  const handleClose = () => {
    reset();
    setUploadImage("");
    setEditBlogs({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Resume"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("resume/add")}
        />
      </div>

      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Resume"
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

export default Blogs;
