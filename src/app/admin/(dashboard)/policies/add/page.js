"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import PDFPicker from "@/src/components/documentPicker";
import { useSearchParams } from "next/navigation";
import {
  Box,
  Flex,
  Heading,
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
  VStack,
} from "@chakra-ui/react";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
});

const Add = () => {
  const [loading, setLoading] = useState(false);
  const [editCompliance, setEditCompliance] = useState({});
  const [uploadDocument, setUploadImage] = useState("");
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  // Fetch single disclosure details if editing
  useEffect(() => {
    const getSingleDetails = async () => {
      if (id) {
        try {
          const result = await getQuery({
            url: `${apiUrls?.disclosure?.getDisclosure}`,
          });
          const singleData = result?.data.find((d) => d._id === id);
          setEditCompliance(singleData);
        } catch (error) {
          console.error("Error fetching disclosure details:", error);
        }
      }
    };
    getSingleDetails();
  }, [id, getQuery]);

  // Form handling with react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: editCompliance?.title || "",
      description: editCompliance?.description || "",
      year: editCompliance?.year || "",
    },
  });

  // Reset form when editCompliance changes
  useEffect(() => {
    reset(editCompliance);
  }, [editCompliance, reset]);

  // Fetch all disclosures
  const fetchDisclosures = async () => {
    setLoading(true);
    try {
      const result = await getQuery({
        url: apiUrls?.disclosure?.getDisclosure,
      });
      setData(result?.data);
    } catch (error) {
      console.error("Error fetching disclosures:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisclosures();
  }, [toggle, getQuery]);

  // Handle form submission
  const onSubmit = async (values) => {
    if (!uploadDocument) {
      toast.error("Please add a PDF document.");
      return;
    }

    try {
      const uploadResult = await postQuery({
        url: apiUrls?.upload?.uploadDocument,
        postData: { base64String: uploadDocument },
      });

      await postQuery({
        url: apiUrls?.disclosure?.addDisclosure,
        postData: { ...values, upload_document: uploadResult?.data },
      });

      setToggle(!toggle);
      setOpenModal(false);
      reset();
      toast.success("Disclosure added successfully.");
    } catch (error) {
      console.error("Error adding disclosure:", error);
      toast.error("Failed to add disclosure.");
    }
  };

  // Handle update of existing disclosure
  const onUpdate = async (values) => {
    if (!uploadDocument && !editCompliance?.upload_document) {
      toast.error("Please add a PDF document.");
      return;
    }

    try {
      const uploadResult = await postQuery({
        url: apiUrls?.upload?.uploadDocument,
        postData: { base64String: uploadDocument },
      });

      await putQuery({
        url: apiUrls?.disclosure?.updateDisclosure,
        putData: {
          _id: editCompliance?._id,
          title: values?.title,
          description: values?.description,
          upload_document: uploadResult?.data || editCompliance?.upload_document,
          year: values?.year,
        },
      });

      setToggle(!toggle);
      setOpenModal(false);
      reset();
      toast.success("Disclosure updated successfully.");
    } catch (error) {
      console.error("Error updating disclosure:", error);
      toast.error("Failed to update disclosure.");
    }
  };

  // Handle file upload
  const handleUploadDocument = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadDocument(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <Box
      maxW="2xl" mx="auto" mt="10" p="5" borderWidth="1px" rounded="lg" shadow="lg" bg="white"
    >
      <Heading as="h2" size="xl" textAlign="center" mb="5">
        {editCompliance?._id ? "Update Policies" : "Add Policies"}
      </Heading>
      <form onSubmit={handleSubmit(editCompliance?._id ? onUpdate : onSubmit)}>
        <VStack spacing="4">
          <FormControl isInvalid={errors?.title}>
            <FormLabel htmlFor="title">Title</FormLabel>
            <Input
              id="title"
              placeholder="Enter title"
              {...register("title")}
              defaultValue={editCompliance?.title}
            />
            <FormErrorMessage>{errors?.title?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.description}>
            <FormLabel htmlFor="description">Description</FormLabel>
            <Input
              id="description"
              placeholder="Enter description"
              {...register("description")}
              defaultValue={editCompliance?.description}
            />
            <FormErrorMessage>{errors?.description?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.year}>
            <FormLabel htmlFor="year">Year</FormLabel>
            <Input
              id="year"
              placeholder="Enter year"
              type="number"
              {...register("year")}
              defaultValue={editCompliance?.year}
            />
            <FormErrorMessage>{errors?.year?.message}</FormErrorMessage>
          </FormControl>
          <Box width="full">
            <PDFPicker
              id="fileUpload"
              containerStyle={{
                height: "140px",
                width: "100%",
                margin: "0 auto",
                marginTop: "20px",
              }}
              defaultPDF={editCompliance?.upload_document}
              onSelect={handleUploadDocument}
            />
          </Box>
          <Flex justify="flex-end" width="full">
            <Button
              title={editCompliance?._id ? "Update" : "Submit"}
              type="submit"
            />
          </Flex>
        </VStack>
      </form>
    </Box>
  );
};

export default Add;
