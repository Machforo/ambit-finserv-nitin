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
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import moment from "moment";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

const Awards = () => {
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
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);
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
            url: apiUrls?.awards?.updateAward(editAwards?._id),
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
        url: apiUrls?.awards?.updateAward(editAwards?._id),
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

  const columns = [
    {
      Header: "Image",
      accessor: "image",
      render: (value) => (
        <img
          src={value.image}
          alt="User"
          style={{ width: "50px", height: "50px" }}
        />
      ),
    },
    { Header: "Title", accessor: "title" },
    { Header: "Description", accessor: "description" },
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
              router.push(`awards/add?id=${row._id}`);
              setEditAwards(row);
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
        onSubmit={handleSubmit(editAwards?._id ? onUpdate : onSubmit)}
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
            defaultImage={editAwards?.image}
            onSelect={handleUploadImage}
            errors={errors?.image?.message}
          />
        </div>
        <SimpleInput
          inputProps={register("title")}
          value={editAwards?.title}
          name="title"
          label="Title :"
          errors={errors?.title?.message}
        />
        <SimpleInput
          inputProps={register("description")}
          value={editAwards?.description}
          name="description"
          label="Description :"
          errors={errors?.description?.message}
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
    setEditAwards({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Awards"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("awards/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Awards"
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

export default Awards;
