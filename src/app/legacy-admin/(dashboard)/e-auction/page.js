"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import useGetQuery from "@/src/hooks/getQuery.hook";
import React, { useEffect, useState } from "react";
import {  useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import { AiOutlineFilePdf } from "react-icons/ai";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import moment from "moment";

const schema = yup.object({
  city: yup?.string()?.required("City is required"),
  name_of_customer: yup?.string()?.required("Name of customer is required"),
  property_owner: yup?.string()?.required("property owner is required"),
  property_address: yup?.string()?.required("Property address is required"),
  reserved_price: yup?.string()?.required("Property price is required"),
  emd_amount: yup?.string()?.required("Emd amount is required"),
  last_date_of_emd: yup?.string()?.required("last date of emd is required"),
  date_of_eauction: yup?.string()?.required("date of auction is required"),
});

const EAuction = () => {
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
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
      city: editComplience?.city,
      name_of_customer: editComplience?.name_of_customer,
      property_owner: editComplience?.property_owner,
      property_address: editComplience?.property_address,
      reserved_price: editComplience?.reserved_price,
      emd_amount: editComplience?.emd_amount,
      last_date_of_emd: editComplience?.last_date_of_emd,
      date_of_eauction: editComplience?.date_of_eauction,
    },
  });

  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.eAuction?.getAuction,
      onSuccess: (result) => {
        setData(result?.data);
        console.log(result?.data, "data of e-auction");
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    fetchedCompliences();
  }, [toggle]);


  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.eAuction?.deleteAuction(id),

      onSuccess: () => {
        setToggle(!toggle);
        toast.success("EAuction deleted successfully");
      },
      onError: (error) => {
        console.log(error);
      },
    });
  };



  const columns = [
    {
      Header: "Pdf_1",
      accessor: "publication_paper_one", 
      render: (value) => (
        <a 
          aria-label="publication_paper_one"
          className="cursor-pointer"
          target="_blank"
          href={value?.publication_paper_one}
        >
          {console.log(value, "pdfValue")}
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Pdf_2",
      accessor: "publication_paper_two", 
      render: (value) => (
        <a
          aria-label="publication_paper_two"
          className="cursor-pointer"
          target="_blank"
          href={value?.publication_paper_two}
        >
          {console.log(value, "pdfValue")}
          <AiOutlineFilePdf />
        </a>
      ),
    },
    {
      Header: "Pdf_3",
      accessor: "publication_paper_three", 
      render: (value) => (
        <a
           aria-label="publication_paper_three"
          className="cursor-pointer"
          target="_blank"
          href={value?.publication_paper_three}
        >
          {console.log(value, "pdfValue")}
          <AiOutlineFilePdf />
        </a>
      ),
    },

    { Header: "City", accessor: "city" },
    { Header: "Name of Customer", accessor: "name_of_customer" },
    { Header: "Property Owner", accessor: "property_owner" },
    { Header: "Property Address", accessor: "property_address" },
    { Header: "Reserved Price", accessor: "reserved_price" },
    { Header: "EMD Amount", accessor: "emd_amount" },
    { Header: "Last Date of EMD", accessor: "last_date_of_emd" },
    { Header: "Date of Inspection", accessor: "date_of_inspection" },
    { Header: "Date of E-Auction", accessor: "date_of_eauction" },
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
      accessor: "_id", 
      render: (row) => (
        <Flex>
          <IconButton
            zIndex={1}
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              router.push(`e-auction/add?id=${row._id}`);
              setEditComplience(row.original);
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



  if (loading ||  deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        <Button
          title="Add E-Auction"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("e-auction/add")}
        />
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

export default EAuction;
