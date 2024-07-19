"use client";
import apiUrls from "@/src/apis/urls";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import moment from 'moment';
import MyTable from "@/src/components/table";
import { Box,  useDisclosure } from "@chakra-ui/react";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";

const Subscriptions = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: patchQueryLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteQueryLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);

  const fetchFaq = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.subscriptions?.getSubscriptions,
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
    fetchFaq();
  }, [toggle]);


  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.faq.deleteFaq(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Faq deleted successfully");
      },
    });
  };


  const columns = [
    { Header: "Email", accessor: "email" },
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
  ];


  if (loading || addFormLoading || patchQueryLoading || deleteQueryLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
      </div>
      <MyTable data={data} columns={columns} />
      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
    </Box>
  );
};

export default Subscriptions;
