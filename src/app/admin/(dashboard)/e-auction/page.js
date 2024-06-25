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
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import PDFPicker from "@/src/components/documentPicker";
import { AiOutlineFilePdf } from "react-icons/ai";
import SimpleSelect from "@/src/components/selectInput";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";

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
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const [uploadDocument, setUploadImage] = useState("");
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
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

  const onSubmit = (values) => {
    if (!uploadDocument) {
      toast.error("Please add pdf");
      return;
    }

    postQuery({
      url: apiUrls?.upload?.uploadDocument,
      postData: {
        base64String: uploadDocument,
      },
      onSuccess: (data) => {
        postQuery({
          url: apiUrls?.eAuction?.postAuction,
          postData: { ...values, upload_document: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("EAuction added successfully");
          },
        });
      },
    });
  };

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

  const onUpdate = (values) => {
    if (!uploadDocument && !editComplience?.image) {
      toast.error("Please add file");
      return;
    }

    if (uploadDocument) {
      postQuery({
        url: apiUrls?.upload?.uploadDocument,
        postData: {
          base64String: uploadDocument,
        },
        onSuccess: (data) => {
          putQuery({
            url: apiUrls?.eAuction?.updateAuction,
            putData: {
              _id: editComplience?._id,
              title: values?.title,
              description: values?.description,
              upload_document: data?.data,
              year: values?.year,
              type: values?.type,
            },
            onSuccess: () => {
              toast.success("EAuction update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.eAuction?.updateAuction,
        putData: {
          _id: editComplience?._id,
          ...values,
        },
        onSuccess: () => {
          toast.success("EAuction update successful");
          setToggle(!toggle);
          setOpenModal(false);
        },
      });
    }
  };

  const handleUploadDocument = (selectedFile) => {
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
      Header: "Pdf_1",
      accessor: "publication_paper_one", // Assuming this accessor matches the field name
      render: (value) => (
        <a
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
      accessor: "publication_paper_two", // Assuming this accessor matches the field name
      render: (value) => (
        <a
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
      accessor: "publication_paper_three", // Assuming this accessor matches the field name
      render: (value) => (
        <a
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
      Header: "Action",
      accessor: "_id", // Assuming your data object has an _id field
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

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editComplience?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <div className="flex justify-center">
          <PDFPicker
            id={"fileUpload"}
            containerStyle={{
              height: "140px",
              width: "60%",
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultImage={editComplience?.upload_document}
            onSelect={handleUploadDocument}
          />
        </div>
        <SimpleInput
          inputProps={register("title")}
          value={editComplience?.title}
          name="title"
          label="Title :"
          errors={errors?.title?.message}
        />
        <SimpleInput
          value={editComplience?.description}
          inputProps={register("description")}
          name="description"
          label="Description :"
          errors={errors?.description?.message}
        />
        <SimpleInput
          value={editComplience?.year}
          inputProps={register("year")}
          name="Year"
          label="Year :"
          errors={errors?.year?.message}
        />
        <Controller
          defaultValue={editComplience?.type}
          name="type"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SimpleSelect
              label="Select Type"
              value={value}
              options={[
                {
                  value: "liquidity-risk-management-framework",
                  label: "Liquidity Risk Management Framework",
                },
                {
                  value: "secured-assets-possessed-under-the-sarfaesi-act-2002",
                  label:
                    "Secured assets possessed under the SARFAESI Act, 2002",
                },
              ]}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Select type"
              required={true}
              name="type"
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
    setEditComplience({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading) {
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
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Report"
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

export default EAuction;
