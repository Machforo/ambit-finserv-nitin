"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import SimpleSelect from "@/src/components/selectInput";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter, useSearchParams } from "next/navigation";

const schema = yup.object({
  address: yup.string().required("address is required"),
  mobile: yup.string().required("mobile is required"),
  email: yup.string().required("email is required"),
  subAddress: yup.string().required("sub address is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editDashboard, setEditDashboard] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { patchQuery, loading: upDateLoading } = usePatchQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  console.log(id, "id");
  const getSingleDetails = (id) => {
    if (id) {
      console.log("entered");
      getQuery({
        url: `${apiUrls?.dashboard?.getDashboardAmmenities}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditDashboard(singleData);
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
      address: editDashboard?.address,
      subAddress: editDashboard?.subAddress,
      mobile: editDashboard?.mobile,
      email: editDashboard?.email,
    },
  });

  const fetchDashboard = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.dashboard?.getDashboardAmmenities,
      onSuccess: (result) => {
        console.log(result?.data, "setLogsss");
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
    fetchDashboard();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.dashboard?.addDashboardAmmenities,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Dashboard added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.dashboard.deleteDashboardAmmenities(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Dashboard deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    patchQuery({
      url: apiUrls?.dashboard?.updateDashboardAmmenities(editDashboard?._id),
      patchData: {
        address: values?.address,
        subAddress: values?.subAddress,
        mobile: values?.mobile,
        email: values?.email,
      },
      onSuccess: () => {
        toast.success("Dashboard update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
      },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Dashboard Ameneties
      </h2>
      <form
        onSubmit={handleSubmit(editDashboard?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="md:col-span-1">
          <SimpleInput
            value={editDashboard?.StatisticsTitle}
            inputProps={register("Statistics Title")}
            name="Statistics Title"
            label="Statistics Title :"
            errors={errors?.StatisticsTitle?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editDashboard?.StatisticsCount}
            inputProps={register("Statistics Count")}
            name="Statistics Count"
            type="number"
            label="Statistics Count :"
            errors={errors?.StatisticsCount?.message}
          />
        </div>
        <div className="md:col-span-2">
          <Controller
            name="Loans Type"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SimpleSelect
                label="Loan Type"
                value={value}
                options={[
                  { value: "Udhyam-Loan", label: "Udhyam Loan" },
                  { value: "Vyapar-Loan", label: "Vyapar Loan" },
                  { value: "Parivahan-Loan", label: "Parivahan Loan" },
                ]}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Select Loan Type"
                required={true}
                name="type"
              />
            )}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editDashboard?.LoanTitle}
            inputProps={register("Loan title")}
            name="Loan title"
            label="Loan title :"
            errors={errors?.LoanTitle?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editDashboard?.LoanImage}
            inputProps={register("Loan image")}
            name="Loan image"
            label="Loan image :"
            errors={errors?.LoanImage?.message}
          />
        </div>
        <div className="md:col-span-2">
          <SimpleInput
            value={editDashboard?.LoanDescription}
            inputProps={register("Loan description")}
            name="Loan description"
            label="Loan description :"
            errors={errors?.LoanDescription?.message}
          />
        </div>
        <div className="md:col-span-2">
          <SimpleInput
            value={editDashboard?.Description}
            inputProps={register("Description")}
            name="Description"
            label="Description :"
            errors={errors?.Description?.message}
          />
        </div>
        <div className="md:col-span-2 flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Add;
