"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import PDFPicker from "@/src/components/documentPicker";
import { AiOutlineFilePdf } from "react-icons/ai";
import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useSearchParams } from "next/navigation";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
});

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const [uploadDocument, setUploadImage] = useState("");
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
        url: `${apiUrls?.policies?.getOurPolicies}`,
        onSuccess: (data) => {
          console.log(data);
          // Filter the data array based on the provided id
          const singleData = data?.data.find((d) => d._id === id);
          setEditComplience(singleData);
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
      title: editComplience?.title,
      description: editComplience?.description,
      year: editComplience?.year,
    },
  });

  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.policies?.getOurPolicies,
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
          url: apiUrls?.policies?.addPolicies,
          postData: { ...values, upload_document: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Policies added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.policies?.deletePolicies,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Policy deleted successfully");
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
            url: apiUrls?.policies?.updatePolicies,
            putData: {
              _id: editComplience?._id,
              title: values?.title,
              description: values?.description,
              upload_document: data?.data,
              year: values?.year,
            },
            onSuccess: () => {
              toast.success("Policy update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.policies?.updatePolicies,
        putData: {
          _id: editComplience?._id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Policy update successful");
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

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add Policies</h2>
      <form
        onSubmit={handleSubmit(editComplience?._id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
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
        </div>
        <div>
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
        </div>
        <div className="col-span-2 flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default Add;
