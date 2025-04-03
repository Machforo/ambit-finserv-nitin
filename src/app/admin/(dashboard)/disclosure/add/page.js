"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState, useRef } from "react"; // Import useRef
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import PDFPicker from "@/src/components/documentPicker";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Box,
  Flex,
  Heading,
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
  VStack,
  Button as ChakraButton,
  Select
} from "@chakra-ui/react";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
  type: yup.string().required("Type is required")
});

const Add = () => {
  const [editCompliance, setEditCompliance] = useState({});
  const [uploadDocument, setUploadDocument] = useState("");
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  const yearInputRef = useRef(null); // Create a ref for the year input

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
  }, [id]);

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
      type:editCompliance?.type || ""
    },
  });

  useEffect(() => {
    reset(editCompliance);
  }, [editCompliance, reset]);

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
      setEditCompliance({});
      reset();
      toast.success("Disclosure added successfully.");
      router.back(); // Navigate back to the previous route
    } catch (error) {
      console.error("Error adding disclosure:", error);
      toast.error("Failed to add disclosure.");
    }
  };

  const onUpdate = async (values) => {
    let updatedData = {
      _id: editCompliance?._id,
      title: values?.title,
      description: values?.description,
      year: values?.year,
      type:values?.type
    };

    if (uploadDocument) {
      try {
        const uploadResult = await postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument },
        });

        updatedData.upload_document = uploadResult?.data;
      } catch (error) {
        console.error("Error uploading document:", error);
        toast.error("Failed to upload document.");
        return;
      }
    } else {
      updatedData.upload_document = editCompliance?.upload_document;
    }

    try {
      await putQuery({
        url: apiUrls?.disclosure?.updateDisclosure,
        putData: updatedData,
      });

      setToggle(!toggle);
      setEditCompliance({});
      reset();
      toast.success("Disclosure updated successfully.");
      router.back(); // Navigate back to the previous route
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

  const handleDownloadDocument = () => {
    if (editCompliance?.upload_document) {
      const link = document.createElement("a");
      link.href = editCompliance.upload_document; // Assuming this is a URL or base64 string
      link.download = "document.pdf"; // Change filename as needed
      link.click();
    } else {
      toast.error("No document available for download.");
    }
  };

  const handleWheel = (event) => {
    if (yearInputRef.current) {
      yearInputRef.current.blur(); // Blur the input on wheel
    }
    event.preventDefault(); // Still prevent default just in case, though blurring should be enough
  };

  return (
    <Box
      maxW="2xl"
      mx="auto"
      mt="10"
      p="5"
      borderWidth="1px"
      rounded="lg"
      shadow="lg"
      bg="white"
    >
      <Heading as="h2" size="xl" textAlign="center" mb="5">
        {editCompliance?._id ? "Update Disclosure" : "Add Disclosure"}
      </Heading>
      <Button
        title="Back"
        classNames="!bg-[#2c3e50] mb-5"
        onClick={() => router.back()}
      />
      <form onSubmit={handleSubmit(editCompliance?._id ? onUpdate : onSubmit)}>
        <VStack spacing="4">
          <FormControl isInvalid={errors?.title}>
            <FormLabel htmlFor="title">Title</FormLabel>
            <Input
              id="title"
              placeholder="Enter title"
              {...register("title")}
            />
            <FormErrorMessage>{errors?.title?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.description}>
            <FormLabel htmlFor="description">Description</FormLabel>
            <Input
              id="description"
              placeholder="Enter description"
              {...register("description")}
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
              onWheel={handleWheel} // Added onWheel event handler here
              ref={yearInputRef} // Attach the ref to the input
            />
            <FormErrorMessage>{errors?.year?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.type}>
            <FormLabel htmlFor="type">Result</FormLabel>

            <Select id="type" placeholder="Select Type" {...register("type")}>
              <option value="liquidity-risk-management-framework">liquidity risk management framework</option>
              <option value="secured-assets-possessed-under-the-sarfaesi-act-2002">secured assets possessed under the sarfaesi act 2002</option>
              <option value="public-notice-for-branch-closure">public notice for branch closure</option>
              <option value="notice-of-general-meetings">notice of general meetings</option>
              <option value="other-disclosures">other disclosures</option>
            </Select>
            <FormErrorMessage>{errors?.type?.message}</FormErrorMessage>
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
            {editCompliance?._id && (
              <Button
                title="Download Current Document"
                onClick={handleDownloadDocument}
                colorScheme="blue"
                containerStyle={{ marginRight: 4 }}
              />
            )}

            <Button
              title={editCompliance?._id ? "Update" : "Submit"}
              type="submit"
              isLoading={addFormLoading || upDateLoading}
            />
          </Flex>
        </VStack>
      </form>
    </Box>
  );
};

export default Add;