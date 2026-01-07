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
import ImagePicker from "@/src/components/imagePicker";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import usePatchQuery from "@/src/hooks/patchQuery.hook";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const schema = yup.object({
  year: yup.number().required("Year is required"),
  description: yup.string().required("Description is required"),
});

const Partnerships = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editPartnership, setEditPartnership] = useState({});
  const [uploadImage, setUploadImage] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);

  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  // const { putQuery, loading: upDateLoading } = usePutQuery();
  const { patchQuery, loading: upDateLoading } = usePatchQuery();

  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();

  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      year: editPartnership?.year,
      description: editPartnership?.description,
    },
  });

  const fetchPartnerships = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.partnerships?.getPartnerships,
      onSuccess: (result) => {
        setData(result?.data);
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err, "partnership");
        setLoading(false);
      },
    });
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

  useEffect(() => {
    fetchPartnerships();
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
          url: apiUrls?.partnerships.addPartnerships,
          postData: { ...values, image: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Partnership added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.partnerships?.deletePartnerships(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Partnership deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    if (!uploadImage && !editPartnership?.image) {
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
            url: apiUrls?.partnerships?.updatePartnerships(
              editPartnership?._id
            ),
            patchData: {
              title: values?.title,
              description: values?.description,
              image: data?.data,
            },
            onSuccess: () => {
              toast.success("Partnership update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      patchQuery({
        url: apiUrls?.partnerships?.updatePartnerships(editAwards?._id),
        patchData: {
          ...values,
        },
        onSuccess: () => {
          toast.success("Partnership update successful");
          setToggle(!toggle);
          setOpenModal(false);
        },
      });
    }
  };

  const columns = [
    { Header: "name", accessor: "name" },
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
    { Header: "description", accessor: "description" },
    { Header: "privacyPolicy", accessor: "privacyPolicy" },
    { Header: "grievance_officer_name", accessor: "grievance_officer_name" },
    {
      Header: "grievance_officer_mobile",
      accessor: "grievance_officer_mobile",
    },
    { Header: "grievance_officer_email", accessor: "grievance_officer_email" },
    {
      Header: "grievance_officer_address",
      accessor: "grievance_officer_address",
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
              router.push(`Partnerships/add?id=${row._id}`);
              setEditPartnership(row);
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
        onSubmit={handleSubmit(editPartnership?._id ? onUpdate : onSubmit)}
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
            defaultImage={editPartnership?.image}
            onSelect={handleUploadImage}
            errors={errors?.image?.message}
          />
        </div>
        <SimpleInput
          value={editPartnership?.name}
          inputProps={register("name")}
          name="name"
          label="name :"
          errors={errors?.name?.message}
        />

        <SimpleInput
          value={editPartnership?.description}
          inputProps={register("description")}
          name="description"
          label="Description :"
          errors={errors?.description?.message}
        />
        <SimpleInput
          value={editPartnership?.privacyPolicy}
          inputProps={register("Privacy Policy")}
          name="Privacy Policy"
          label="Privacy Policy :"
          errors={errors?.privacyPolicy?.message}
        />
        <SimpleInput
          value={editPartnership?.grievance_officer_name}
          inputProps={register("Grievance Officer Name")}
          name="Grievance Officer Name"
          label="Grievance Officer Name :"
          errors={errors?.grievance_officer_name?.message}
        />
        <SimpleInput
          value={editPartnership?.grievance_officer_mobile}
          inputProps={register("Grievance Officer Mobile")}
          name="Grievance Officer Mobile"
          type="number"
          label="Grievance Officer Mobile :"
          errors={errors?.grievance_officer_mobile?.message}
        />
        <SimpleInput
          value={editPartnership?.grievance_officer_email}
          inputProps={register("Grievance Officer Email")}
          name="Grievance Officer Email"
          type="email"
          label="Grievance Officer Email :"
          errors={errors?.grievance_officer_email?.message}
        />
        <SimpleInput
          value={editPartnership?.grievance_officer_address}
          inputProps={register("Grievance Officer Address")}
          name="Grievance Officer Address"
          label="Grievance Officer Address :"
          errors={errors?.grievance_officer_address?.message}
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
    setEditPartnership({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Partnerships"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("Partnerships/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Partnership"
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

export default Partnerships;
