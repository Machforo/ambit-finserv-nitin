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
import { Box, Flex, IconButton, Image, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon, InfoIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import moment from "moment";
const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  image_text: yup.string().required("Image text is required"),
});

const FunAtWork = () => {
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
    defaultValues: {},
  });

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
    getQuery({
      url: `${apiUrls?.funAtWork?.getSingleFunAtWork}/${id}`,
      onSuccess: (data) => {
        console.log(data);
        setFunAtWorkDetails(data?.data);
      },
    });
  };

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
              _id: editTestimonial?._id,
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
          _id: editTestimonial?._id,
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

  const columns = [
    {
      Header: "Title",
      accessor: "title",
    },
    {
      Header: "Descrition",
      accessor: "description",
    },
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
            zIndex={1}
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              // setOpenModal(true);
              router.push(`funAtWork/add?id=${row._id}`);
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
            mr="2"
          />
          <IconButton
            icon={<InfoIcon />}
            colorScheme="blue"
            aria-label="Delete"
            onClick={() => {
              setFunAtWorkDetailId(row?._id);
              getSingleFunAtWorkDetails(row?._id);
              setIsModalTwoOpen(true);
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
        <SimpleInput
          inputProps={register("image_text")}
          value={editTestimonial?.description}
          name="Image Text"
          label="Image Text :"
          errors={errors?.image_text?.message}
          placeholder="Enter image description"
        />

        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const onClickUploadImage = () => {
    if (!uploadSecondImage) {
      toast.error("Please add image");
      return;
    }
    postQuery({
      url: apiUrls?.upload?.uploadImage,
      postData: {
        base64String: uploadSecondImage,
        fileType: "image",
      },
      onSuccess: (data) => {
        postQuery({
          url: `${apiUrls?.funAtWork?.addSingleImage}/${funAtWorkDetailId}`,
          postData: {
            image: [
              {
                url: data?.data,
                description: imageText,
              },
            ],
          },
          onSuccess: () => {
            setToggle(!toggle);
            setIsModalTwoOpen(false);
            reset();
            toast.success("Image added successfully");
          },
        });
      },
    });
  };

  const onClickDeleteImage = (id) => {
    postQuery({
      url: `${apiUrls?.funAtWork?.deleteSingleImage}/${id}`,
      postData: {},
      onSuccess: (data) => {
        fetchedTestimonial();
        setIsModalTwoOpen(false);
      },
    });
  };

  const getModalContentDetails = () => {
    return (
      <div>
        <div style={{ display: "flex" }}>
          {funAtWorkDetails?.image?.map((item, index) => {
            return (
              <div
                key={index}
                style={{
                  width: 120,
                  height: 120,
                  border: "1px solid black",
                  borderRadius: 5,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  position: "relative",
                }}
                className="mt-10 mb-10 mr-1"
              >
                <Image src={item?.url} width={100} height={100} />
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    right: -10,
                  }}
                >
                  <IconButton
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    aria-label="Delete"
                    onClick={() => onClickDeleteImage(item?._id)}
                    mr="2"
                  />
                </div>
              </div>
            );
          })}
        </div>
        <ImagePicker
          id={"fileUpload"}
          containerStyle={{
            height: "140px",
            width: "60%",
            margin: "0 auto",
            marginTop: "20px",
          }}
          onSelect={handleSecondImageUpload}
          // errors={errors?.image?.message}
        />
        <SimpleInput
          onChange={(e) => {
            setImageText(e.target.value);
          }}
          value={imageText}
          name="Image Text"
          label="Image Text :"
          placeholder="Enter image description"
        />

        <div className="flex justify-end mt-5">
          <Button
            classNames="!bg-[#2c3e50]"
            title="Submit"
            onClick={() => {
              onClickUploadImage();
            }}
          />
        </div>
      </div>
    );
  };

  const handleClose = () => {
    reset();
    setUploadImage("");
    setEditTestimonial({});
    setOpenModal(false);
  };

  const handleCloseTwo = () => {
    setIsModalTwoOpen(false);
  };

  if (loading || addFormLoading || upDateLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Box"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("funAtWork/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Fun At Work"
          renderContent={getModalContent}
          setOpenModal={setOpenModal}
          isOpenModal={isOpenModal}
        />
      )}
      {isOpenModalTwo && (
        <CommonModal
          onModalClose={handleCloseTwo}
          Modaltitle="Add Image"
          renderContent={getModalContentDetails}
          setOpenModal={setIsModalTwoOpen}
          isOpenModal={isOpenModalTwo}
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

export default FunAtWork;
