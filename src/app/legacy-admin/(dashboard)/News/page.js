"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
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
import { useRouter } from "next/navigation";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import xlsx from "json-as-xlsx"; // Import json-as-xlsx for Excel export
import moment from "moment";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  date: yup.string().required("Date is required"),
  news_link: yup.string().required("News link is required"),
  news_type: yup.string().required("News type is required"),
});

const News = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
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
      title: editNews?.title,
      date: editNews?.date,
      news_link: editNews?.news_link,
      news_type: editNews?.news_type,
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
    { Header: "Date", accessor: "date" },
    { Header: "News Link", accessor: "news_link" },
    { Header: "News Type", accessor: "news_type" },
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
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              router.push(`News/add?id=${row._id}`);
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

  const handleDownloadExcel = () => {
    const dataForExcel = data.map((item) => ({
      Title: item.title,
      Date: item.date,
      "News Link": item.news_link,
      "News Type": item.news_type,
    }));

    const settings = {
      fileName: "News", // Name of the resulting spreadsheet
      extraLength: 3, // A bigger number means that columns will be wider
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
    };

    const sheetData = [
      {
        sheet: "News",
        columns: [
          { label: "Title", value: "Title" },
          { label: "Date", value: "Date" },
          { label: "News Link", value: "News Link" },
          { label: "News Type", value: "News Type" },
        ],
        content: dataForExcel,
      },
    ];

    xlsx(sheetData, settings);
  };

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editNews?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editNews?.title}
          inputProps={register("title")}
          name="Title"
          label="Title :"
          errors={errors?.title?.message}
        />
        <Controller
          defaultValue={editNews?.date}
          name="date"
          control={control}
          render={({ field: { onChange, value } }) => (
            <DateInput
              value={value}
              onChange={(date) => onChange(date)}
              error={errors?.date?.message}
            />
          )}
        />

        <SimpleInput
          value={editNews?.news_link}
          inputProps={register("news_link")}
          name="News Link"
          label="News Link :"
          errors={errors?.news_link?.message}
        />

        <Controller
          defaultValue={editNews?.news_type}
          name="news_type"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SimpleSelect
              label="Select News Type"
              value={value}
              options={[
                { value: "news", label: "News" },
                { value: "press-release", label: "Press Release" },
              ]}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Select new type"
              required={true}
              name="news_type"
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
          title="Add News"
          classNames="!bg-[#2c3e50]"
          onClick={() => setOpenModal(true)}
        />
        <Button
          title="Export to Excel"
          classNames="!bg-[#2c3e50] ml-2"
          onClick={handleDownloadExcel}
        />
      </div>
      <MyTable filterColumns={["news_type"]} data={data} columns={columns} />
      {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add News"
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

export default News;
