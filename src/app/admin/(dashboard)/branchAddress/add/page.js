"use client";
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";
import apiUrls from "@/src/apis/urls";
import SimpleInput from "@/src/components/simpleInput";
import SimpleSelect from "@/src/components/selectInput";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { Loading } from "@/src/components/shared/Loading";

const schema = yup.object({
  branch_location: yup.string().required("Location is required"),
  state: yup.string().required("State Name is required"),
  branch_address: yup.string().required("Address Role is required"),
});
const Add = () => {
  const [editDashboard, setEditDashboard] = useState({});
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.branchAddress?.getBranchAddress}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditNews(singleData);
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
      branch_location: editNews?.branch_location,
      state: editNews?.state,
      branch_address: editNews?.branch_address,
    },
  });
  useEffect(() => {
    if (editNews) {
      reset(editNews);
    }
  }, [editNews, reset]);

  const fetchNews = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.branchAddress?.getBranchAddress,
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
      url: apiUrls?.branchAddress?.addBranchAddress,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Branch address added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.branchAddress?.deleteBranchAddress,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Branch address deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.branchAddress?.updateBranchAddress,
      putData: { ...values, _id: editNews?._id },
      onSuccess: () => {
        toast.success("Branch Address update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        handleClose();
      },
    });
  };

  const router = useRouter();

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Branch Address
      </h2>
      <form
        onSubmit={() => handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.branch_location}
            inputProps={register("branch_location")}
            name="Branch Location"
            label="Branch Location :"
            errors={errors?.branch_location?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.state}
            inputProps={register("state")}
            name="State"
            label="State :"
            errors={errors?.state?.message}
          />
        </div>
        <div className="md:col-span-2">
          <SimpleInput
            value={editNews?.branch_address}
            inputProps={register("branch_address")}
            name="Branch Address"
            label="Branch Address :"
            errors={errors?.branch_address?.message}
          />
        </div>
        <div className="col-span-2 flex justify-center mt-5">
          <Button
            classNames="!bg-[#2c3e50]"
            title="Submit"
            type="submit"
            disabled={addFormLoading}
          />
        </div>
      </form>
    </div>
  );
};

export default Add;
