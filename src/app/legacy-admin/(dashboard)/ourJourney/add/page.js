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
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";
const schema = yup.object({
  year: yup.number().required("Year is required"),
  description: yup.string().required("Description is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editOurJourney, setEditOurJourney] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.ourJourney?.getOurJourney}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditOurJourney(singleData);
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
      year: editOurJourney?.year,
      description: editOurJourney?.description,
    },
  });
  useEffect(() => {
    if (editOurJourney) {
      reset(editOurJourney);
    }
  }, [editOurJourney, reset]);

  const fetchOurJourney = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.ourJourney?.getOurJourney,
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
    fetchOurJourney();
  }, [toggle]);

  const onSubmit = (values) => {
    console.log(values);
    reset();
    postQuery({
      url: apiUrls?.ourJourney?.addOurJourney,
      postData: { ...values, image: data?.data },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);

        toast.success("Our Journey added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.ourJourney?.deleteOurJourney,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Our Journey deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.ourJourney?.updateOurJourney,
      putData: { ...values, _id: editOurJourney?._id },
      onSuccess: () => {
        toast.success("Our Journey update successful");
        setToggle(!toggle);
        setOpenModal(false);
        handleClose();
        reset();
      },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Our Journey
      </h2>
      <form
        onSubmit={handleSubmit(editOurJourney?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <SimpleInput
            value={editOurJourney?.description}
            inputProps={register("description")}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
          />
        </div>
        <div>
          <SimpleInput
            value={editOurJourney?.year}
            inputProps={register("year")}
            name="year"
            type="number"
            label="Year :"
            errors={errors?.year?.message}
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
