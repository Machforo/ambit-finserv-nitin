"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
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
import moment from "moment";
import xlsx from "json-as-xlsx";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
  type: yup.string().required("Type is required"),
});

const Disclosure = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const [uploadDocument, setUploadImage] = useState("");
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
      title: editComplience?.title,
      description: editComplience?.description,
      year: editComplience?.year,
    },
  });

  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.disclosure?.getDisclosure,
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
          url: apiUrls?.disclosure?.addDisclosure,
          postData: { ...values, upload_document: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Disclosure added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.disclosure?.deleteDisclosure,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Disclosure deleted successfully");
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
            url: apiUrls?.disclosure?.updateDisclosure,
            putData: {
              _id: editComplience?._id,
              title: values?.title,
              description: values?.description,
              upload_document: data?.data,
              year: values?.year,
              type: values?.type,
            },
            onSuccess: () => {
              toast.success("Disclosure update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.disclosure?.updateDisclosure,
        putData: {
          _id: editComplience?._id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Disclosure update successful");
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

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      Title: item.title,
      Description: item.description,
      Year: item.year,
      "Document URL": item.upload_document,
      "Created At": moment(item.updatedAt).format("DD/MMM/YYYY h:mm:ss A"),
      "Updated At": moment(item.updatedAt).format("DD/MMM/YYYY h:mm:ss A"),
    }));

    const settings = {
      fileName: "Disclosures", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "Policies",
        columns: [
          { label: "Title", value: "Title" },
          { label: "Description", value: "Description" },
          { label: "Year", value: "Year" },
          { label: "Document URL", value: "Document URL" },
          { label: "Created At", value: "Created At" },
          { label: "Updated At", value: "Updated At" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const columns = [
    { Header: "Type", accessor: "type" },
    {
      Header: "Pdf",
      accessor: "upload_document",
      render: (value) => (
        <a
          aria-label="upload-document"
          className="cursor-pointer"
          target="_blank"
          href={value?.upload_document}
        >
          <AiOutlineFilePdf />
        </a>
      ),
    },
    { Header: "Title", accessor: "title" },
    { Header: "Description", accessor: "description" },
    { Header: "Year", accessor: "year" },
   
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
              router.push(`disclosure/add?id=${row._id}`);
              setEditComplience(row);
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
            defaultPDF={editComplience?.upload_document}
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
                {
                  value: "public-notice-for-branch-closure",
                  label: "Public Notice for Branch Closure",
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
          title="Add Report"
          classNames="!bg-[#2c3e50]"
          onClick={() => router.push("disclosure/add")}
        />
        <Button
          title="Export to Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </div>
      <MyTable filterColumns={["type"]} data={data} columns={columns} />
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

export default Disclosure;
