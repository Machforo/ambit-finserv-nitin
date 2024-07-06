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
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editFaq, setEditFaq] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: patchQueryLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteQueryLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.faq?.getFaq}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditFaq(singleData);
        },
      });
    }
  };
  useEffect(() => {
    getSingleDetails(id);
  }, [id]);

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
  useEffect(() => {
    if (editFaq) {
      reset(editFaq);
    }
  }, [editFaq, reset]);

  const fetchFaq = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.faq?.getFaq,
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

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add FAQ</h2>
      <form
        onSubmit={handleSubmit(editFaq?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <SimpleInput
            value={editFaq?.title}
            inputProps={register("title")}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editFaq?.description}
            inputProps={register("description")}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
          />
        </div>
        <div className="col-span-2 flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Add;
