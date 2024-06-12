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
import { useRouter } from "next/navigation";

// Dynamic schema function
const getSchema = (fields) => {
  const shape = {};
  fields.forEach((field) => {
    shape[field.name] = yup.string().required(`${field.label} is required`);
  });
  return yup.object().shape(shape);
};

export default function AddPage({ url, fields, PageName }) {
  const [editDashboard, setEditDashboard] = useState({});
  const schema = getSchema(fields);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: fields.reduce((acc, field) => {
      acc[field.name] = editDashboard[field.name] || "";
      return acc;
    }, {}),
  });

  const { postQuery, loading: addFormLoading } = usePostQuery();
  const router = useRouter();

  const onSubmit = (values) => {
    console.log("Form Data: ", values); // Add logging for form data

    postQuery({
      url: url,
      postData: { ...values },
      onSuccess: () => {
        toast.success(`${PageName} added successfully`);
        reset();
        router.push(`/${PageName}`);
      },
      onFail: (err) => {
        toast.error(`Failed to add ${PageName}`);
        console.error(err);
      },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">{PageName}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.name} className="">
              {field.type === "select" ? (
                <Controller
                  name={field.name}
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <SimpleSelect
                      label={field.label}
                      value={value}
                      options={field.options}
                      onChange={(e) => onChange(e.target.value)}
                      placeholder={field.placeholder}
                      required={field.required}
                      name={field.name}
                      className="mb-4"
                    />
                  )}
                />
              ) : (
                <SimpleInput
                  value={editDashboard[field.name]}
                  inputProps={register(field.name)}
                  name={field.name}
                  label={field.label}
                  type={field.type}
                  errors={errors[field.name]?.message}
                  className="mb-4"
                />
              )}
            </div>
          ))}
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
}
