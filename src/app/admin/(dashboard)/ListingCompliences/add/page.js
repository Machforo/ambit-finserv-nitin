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
        url: `${apiUrls?.listingComplience?.getComplience}`,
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
  useEffect(() => {
    if (editComplience) {
      reset(editComplience);
    }
  }, [editComplience, reset]);

  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.listingComplience?.getComplience,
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
          url: apiUrls?.listingComplience?.addComplience,
          postData: { ...values, upload_document: data?.data },
          onSuccess: () => {
            setToggle(!toggle);
            setOpenModal(false);
            reset();
            toast.success("Complience added successfully");
          },
        });
      },
    });
  };

  const onClickDelete = (id) => {
    postQuery({
      url: apiUrls?.listingComplience?.deleteComplience,
      postData: {
        id: id,
      },
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Complience deleted successfully");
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
            url: apiUrls?.listingComplience?.updateComplience,
            putData: {
              _id: id,
              title: values?.title,
              description: values?.description,
              upload_document: data?.data,
              year: values?.year,
            },
            onSuccess: () => {
              toast.success("Complience update successful");
              setToggle(!toggle);
              reset();
              setOpenModal(false);
            },
          });
        },
      });
    } else {
      putQuery({
        url: apiUrls?.listingComplience?.updateComplience,
        putData: {
          _id: id,
          ...values,
        },
        onSuccess: () => {
          toast.success("Complience update successful");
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
      <h2 className="text-2xl font-semibold text-center mb-5">
        Add Listing Compliances
      </h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="flex flex-wrap justify-between"
      >
        <div className="w-full md:w-1/2 mb-4">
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
        </div>
        <div className="w-full md:w-1/2 mb-4">
          <SimpleInput
            inputProps={register("title")}
            value={editComplience?.title}
            name="title"
            label="Title :"
            errors={errors?.title?.message}
          />
        </div>
        <div className="w-full md:w-1/2 mb-4">
          <SimpleInput
            value={editComplience?.description}
            inputProps={register("description")}
            name="description"
            label="Description :"
            errors={errors?.description?.message}
          />
        </div>
        <div className="w-full md:w-1/2 mb-4">
          <SimpleInput
            value={editComplience?.year}
            inputProps={register("year")}
            name="Year"
            label="Year :"
            errors={errors?.year?.message}
          />
        </div>
        <div className="w-full mt-5">
          <div className="flex justify-end">
            <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Add;
