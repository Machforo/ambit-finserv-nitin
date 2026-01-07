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
import DateInput from "@/src/components/dateInput";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import SimpleSelect from "@/src/components/selectInput";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import moment from "moment";

const schema = yup.object({
  title: yup.string().required("Year is required"),
  date: yup.string().required("Description is required"),
  news_link: yup.string().required("News link is required"),
  news_type: yup.string().required("News type is required"),
});

const Loans = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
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
      year: editNews?.year,
      description: editNews?.description,
    },
  });

  const fetchNews = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.news?.getNews,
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
    fetchNews();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.news?.addNews,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("News added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.news?.deleteNews,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("News deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.news?.updateNews,
      putData: { ...values, _id: editNews?._id },
      onSuccess: () => {
        toast.success("News update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        handleClose();
      },
    });
  };

  const columns = [
    { Header: "Title", accessor: "title" },
    { Header: "Count", accessor: "Count" },
    { Header: "Criteria", accessor: "Criteria" },
    { Header: "Requirement", accessor: "Requirement" },
    { Header: "Required documents icon", accessor: "required_documentsIcon" },
    { Header: "Document name", accessor: "document_name" },
    { Header: "Loan type", accessor: "loan_type" },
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
              setOpenModal(true);
              setEditNews(row);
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
        onSubmit={handleSubmit(editNews?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editNews?.title}
          inputProps={register("title")}
          name="title"
          label="title :"
          errors={errors?.title?.message}
        />
        <SimpleInput
          value={editNews?.count}
          inputProps={register("count")}
          name="count"
          type="number"
          label="count :"
          errors={errors?.count?.message}
        />
        <SimpleInput
          value={editNews?.criteria}
          inputProps={register("criteria")}
          name="criteria"
          label="criteria :"
          errors={errors?.criteria?.message}
        />
        <SimpleInput
          value={editNews?.requirement}
          inputProps={register("requirement")}
          name="requirement"
          label="requirement :"
          errors={errors?.requirement?.message}
        />
        <SimpleInput
          value={editNews?.required_documentsIcon}
          inputProps={register("required_documentsIcon")}
          name="required_documentsIcon"
          label="required documents icon :"
          errors={errors?.required_documentsIcon?.message}
        />
        <SimpleInput
          value={editNews?.document_name}
          inputProps={register("document_name")}
          name="document_name"
          label="document name :"
          errors={errors?.document_name?.message}
        />
        <Controller
          defaultValue={editNews?.loan_type}
          name="loan_type"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SimpleSelect
              label="Select News Type"
              value={value}
              options={[
                { value: "Udyam Loan", label: "Udyam Loan" },
                { value: "Vyapar Loan", label: "Vyapar Loan" },
                { value: "Parivahan Loan", label: "Parivahan Loan" },
              ]}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Select loan type"
              required={true}
              name="loan_type"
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
    setEditNews({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Loan"
          classNames="!bg-[#2c3e50]"
          onClick={() => setOpenModal(true)}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Loans Validation"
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

export default Loans;
