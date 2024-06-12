"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import SimpleInput from "@/src/components/simpleInput";
import SimpleSelect from "@/src/components/selectInput";
import Button from "@/src/components/button";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { toast } from "react-toastify";
import apiUrls from "@/src/apis/urls";
import { useRouter } from "next/navigation";

const schema = yup.object({
  address: yup.string().required("Address is required"),
  subAddress: yup.string().required("Sub address is required"),
  mobile: yup.string().required("Mobile is required"),
  email: yup.string().required("Email is required"),
  StatisticsTitle: yup.string().required("Statistics Title is required"),
  StatisticsCount: yup.number().required("Statistics Count is required"),
  LoansType: yup.string().required("Loan Type is required"),
  LoanTitle: yup.string().required("Loan title is required"),
  LoanImage: yup.string().required("Loan image is required"),
  LoanDescription: yup.string().required("Loan description is required"),
  Description: yup.string().required("Description is required"),
});

const Add = () => {
  const [editDashboard, setEditDashboard] = useState({});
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
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const router = useRouter();

  const onSubmit = (values) => {
    console.log("Form Data: ", values); // Add logging for form data

    postQuery({
      url: apiUrls?.dashboard?.addDashboardAmmenities,
      postData: { ...values },
      onSuccess: () => {
        toast.success("Dashboard added successfully");
        reset();
        router.push("/DashboardAmeneties");
      },
      onFail: (err) => {
        toast.error("Failed to add Dashboard");
        console.error(err);
      },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Dashboard Amenities
      </h2>
      <form onSubmit={() => onSubmit()}>
        <div className="flex space-x-4">
          <div>
            <SimpleInput
              value={editDashboard?.StatisticsTitle}
              inputProps={register("StatisticsTitle")}
              name="StatisticsTitle"
              label="Statistics Title:"
              errors={errors?.StatisticsTitle?.message}
              className="mb-4"
            />
            <SimpleInput
              value={editDashboard?.StatisticsCount}
              inputProps={register("StatisticsCount")}
              name="StatisticsCount"
              type="number"
              label="Sub Statistics Count:"
              errors={errors?.StatisticsCount?.message}
              className="mb-4"
            />
            <Controller
              name="LoansType"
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
                  className="mb-4"
                />
              )}
            />
            <SimpleInput
              value={editDashboard?.LoanTitle}
              inputProps={register("LoanTitle")}
              name="LoanTitle"
              label="Loan Title:"
              errors={errors?.LoanTitle?.message}
              className="mb-4"
            />
          </div>
          <div>
            <SimpleInput
              value={editDashboard?.LoanImage}
              inputProps={register("LoanImage")}
              name="LoanImage"
              label="Loan Image:"
              errors={errors?.LoanImage?.message}
              className="mb-4"
            />
            <SimpleInput
              value={editDashboard?.LoanDescription}
              inputProps={register("LoanDescription")}
              name="LoanDescription"
              label="Loan Description:"
              errors={errors?.LoanDescription?.message}
              className="mb-4"
            />
            <SimpleInput
              value={editDashboard?.Description}
              inputProps={register("Description")}
              name="Description"
              label="Description:"
              errors={errors?.Description?.message}
              className="mb-4"
            />
          </div>
        </div>

        <div className="flex justify-center mt-5">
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
