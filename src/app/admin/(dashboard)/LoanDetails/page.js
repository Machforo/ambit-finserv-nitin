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
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

const Loandetails = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editFaq, setEditFaq] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: patchQueryLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteQueryLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);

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
      year: editFaq?.year,
      description: editFaq?.description,
    },
  });

  const fetchFaq = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.loandetails?.getLoanDetails,
      onSuccess: (result) => {
        console.log(result, "seygfydgyg");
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
    fetchFaq();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.faq?.addFaq,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Our Faq added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.faq.deleteFaq(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Faq deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    patchQuery({
      url: apiUrls?.faq?.updateFaq(editFaq?._id),
      patchData: {
        title: values?.title,
        description: values?.description,
      },
      onSuccess: () => {
        toast.success("Faq update successful");
        setToggle(!toggle);
        reset();
        setOpenModal(false);
      },
    });
  };

  const columns = [
    { Header: "Loan Account Number", accessor: "loan_account_number" },
    { Header: "Customer Name", accessor: "customer_name" },
    { Header: "Registered Mobile", accessor: "registered_mobile" },
    { Header: "Registered Email", accessor: "registered_email" },
    { Header: "Installment Amount", accessor: "installment_amount" },
    { Header: "Sanction Amount", accessor: "sanction_amount" },
    { Header: "UMRN", accessor: "umrn" },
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
    //           router.push(`Faq/add?id=${row._id}`);
    //           setEditFaq(row);
    //         }}
    //         mr="2"
    //       />
    //       <IconButton
    //         icon={<DeleteIcon />}
    //         colorScheme="red"
    //         aria-label="Delete"
    //         onClick={() => {
    //           setDeleteId(row._id);
    //           onOpen();
    //         }}
    //       />
    //     </Flex>
    //   ),
    // },
  ];

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editFaq?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editFaq?.title}
          inputProps={register("title")}
          name="title"
          label="title :"
          errors={errors?.title?.message}
        />
        <SimpleInput
          value={editFaq?.description}
          inputProps={register("description")}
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
    setEditFaq({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || patchQueryLoading || deleteQueryLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add Faq"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("Faq/add")}
        />
      </div>
      <MyTable data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add FAQ"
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

export default Loandetails;
