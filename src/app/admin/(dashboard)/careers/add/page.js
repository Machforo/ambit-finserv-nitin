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
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import ImagePicker from "@/src/components/imagePicker";
import { useSearchParams } from "next/navigation";

const schema = yup.object({
  location: yup.string().required("Location is required"),
  state: yup.string().required("State is required"),
  position: yup.string().required("Position is required"),
  product: yup.string().required("Product is required"),
  department: yup.string().required("Department is required"),
  experience_required: yup.string().required("Department is required"),
  education: yup.string().required("Education is required"),
  jd: yup.string(),
  skill_set_required: yup.string(),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [isMassUploadOpenModal, setIsMassUploadOpenModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editNews, setEditNews] = useState({});
  const [selectedFile, setSelectedFile] = useState();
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
        url: `${apiUrls?.careers?.getCareer}`,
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
      location: editNews?.location,
      career_name: editNews?.description,
      career_role: editNews?.career_role,
      project_role: editNews?.project_role,
      business_area: editNews?.business_area,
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
      url: apiUrls?.careers?.getCareer,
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
      url: apiUrls?.careers?.addCareer,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Career added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.careers?.deleteCareer,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Career deleted successfully");
      },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add Careers</h2>
      <form
        onSubmit={() => handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.location}
            inputProps={register("location")}
            name="Location"
            label="Location :"
            errors={errors?.location?.message}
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
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.position}
            inputProps={register("position")}
            name="Position"
            label="Position :"
            errors={errors?.position?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.product}
            inputProps={register("product")}
            name="Product"
            label="Product :"
            errors={errors?.product?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.department}
            inputProps={register("department")}
            name="Department"
            label="Department :"
            errors={errors?.department?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.experience_required}
            inputProps={register("experience_required")}
            name="Experience Required"
            label="Experience Required :"
            errors={errors?.experience_required?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.education}
            inputProps={register("education")}
            name="Education"
            label="Education :"
            errors={errors?.education?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.jd}
            inputProps={register("jd")}
            name="JD"
            label="JD :"
            errors={errors?.jd?.message}
          />
        </div>
        <div className="md:col-span-1">
          <SimpleInput
            value={editNews?.skill_set_required}
            inputProps={register("skill_set_required")}
            name="Skill Set Required"
            label="Skill Set Required :"
            errors={errors?.skill_set_required?.message}
          />
        </div>
        <div className="md:col-span-2 flex justify-center mt-5">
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
