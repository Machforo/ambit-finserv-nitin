"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import SimpleInput from "@/src/components/simpleInput";
import SimpleSelect from "@/src/components/selectInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import PDFPicker from "@/src/components/documentPicker";
import { Box, Button as ChakraButton, FormControl, FormErrorMessage, FormLabel, Grid, Heading, Spinner, Stack } from "@chakra-ui/react";
import { useSearchParams, useRouter } from "next/navigation";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
  type: yup.string().required("Type is required"),
});

const Disclosure = () => {
  const [editDisclosure, setEditDisclosure] = useState({});
  const [uploadDocument, setUploadDocument] = useState("");
  const [loading, setLoading] = useState(false);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: updateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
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
          setEditDisclosure(singleData);
        } catch (error) {
          console.error("Error fetching disclosure details:", error);
        }
      }
    };
    getSingleDetails();
  }, [id, getQuery]);

  // Form handling with react-hook-form
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
    register
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: editDisclosure?.title || "",
      description: editDisclosure?.description || "",
      year: editDisclosure?.year || "",
      type: editDisclosure?.type || "",
    },
  });

  // Reset form when editDisclosure changes
  useEffect(() => {
    reset(editDisclosure);
  }, [editDisclosure, reset]);

  // Handle form submission
  const onSubmit = async (values) => {
    if (!uploadDocument && !editDisclosure?.upload_document) {
      toast.error("Please add a PDF document.");
      return;
    }

    try {
      let uploadResult;
      if (uploadDocument) {
        uploadResult = await postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument },
        });
      }

      await postQuery({
        url: apiUrls?.disclosure?.addDisclosure,
        postData: { 
          ...values, 
          upload_document: uploadResult?.data || editDisclosure?.upload_document 
        },
      });

      setToggle(!toggle);
      router.back(); // Navigate back to the previous route
      toast.success("Disclosure added successfully.");
    } catch (error) {
      console.error("Error adding disclosure:", error);
      toast.error("Failed to add disclosure.");
    }
  };

  const onUpdate = async (values) => {
    if (!uploadDocument && !editDisclosure?.upload_document) {
      toast.error("Please add a PDF document.");
      return;
    }

    try {
      let uploadResult;
      if (uploadDocument) {
        uploadResult = await postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument },
        });
      }

      await putQuery({
        url: apiUrls?.disclosure?.updateDisclosure,
        putData: {
          _id: editDisclosure?._id,
          title: values?.title,
          description: values?.description,
          upload_document: uploadResult?.data || editDisclosure?.upload_document,
          year: values?.year,
          type: values?.type,
        },
      });

      setToggle(!toggle);
      router.back(); // Navigate back to the previous route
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

  // Handle document download
  const handleDownloadDocument = () => {
    if (editDisclosure?.upload_document) {
      const link = document.createElement("a");
      link.href = editDisclosure.upload_document; // Assuming this is a URL or base64 string
      link.download = "document.pdf"; // Change filename as needed
      link.click();
    } else {
      toast.error("No document available for download.");
    }
  };

  return (
    <Box maxW="2xl" mx="auto" mt="10" p="5" borderWidth="1px" rounded="lg" shadow="lg" bg="white">
      <Heading as="h2" size="xl" textAlign="center" mb="5">
        {editDisclosure?._id ? "Update Disclosure" : "Add Disclosure"}
      </Heading>
      <Button
        title="Back"
        classNames="!bg-[#2c3e50] mb-5"
        onClick={() => router.back()}
      />
      <form onSubmit={handleSubmit(editDisclosure?._id ? onUpdate : onSubmit)}>
        <Stack spacing="6">
          <FormControl isInvalid={errors.title}>
            <FormLabel htmlFor="title">Title</FormLabel>
            <SimpleInput
              id="title"
              inputProps={register("title")}
              placeholder="Enter title"
            />
            <FormErrorMessage>{errors.title?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors.description}>
            <FormLabel htmlFor="description">Description</FormLabel>
            <SimpleInput
              id="description"
              inputProps={register("description")}
              placeholder="Enter description"
            />
            <FormErrorMessage>{errors.description?.message}</FormErrorMessage>
          </FormControl>

          <Grid gap="4">
            <FormControl isInvalid={errors.year}>
              <FormLabel htmlFor="year">Year</FormLabel>
              <SimpleInput
                id="year"
                inputProps={register("year")}
                placeholder="Enter year"
                type="number"
              />
              <FormErrorMessage>{errors.year?.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={errors.type}>
              <FormLabel htmlFor="type">Type</FormLabel>
              <Controller
                name="type"
                control={control}
                defaultValue={editDisclosure?.type}
                render={({ field }) => (
                  <SimpleSelect
                    id="type"
                    options={[
                      { value: "liquidity-risk-management-framework", label: "Liquidity Risk Management Framework" },
                      { value: "secured-assets-possessed-under-the-sarfaesi-act-2002", label: "Secured Assets Possessed under the SARFAESI Act, 2002" },
                      { value: "public-notice-for-branch-closure", label: "Public Notice for Branch Closure" },
                      { value: "notice-of-general-meetings", label: "Notice of General Meetings" },
                    ]}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    placeholder="Select type"
                  />
                )}
              />
              <FormErrorMessage>{errors.type?.message}</FormErrorMessage>
            </FormControl>
          </Grid>

          <PDFPicker
            id="fileUpload"
            containerStyle={{ height: "140px", width: "100%", margin: "0 auto" }}
            defaultPDF={editDisclosure?.upload_document}
            onSelect={handleUploadDocument}
          />

          <Stack spacing="4">
            {editDisclosure?._id && (
              <ChakraButton
                onClick={handleDownloadDocument}
                colorScheme="blue"
                width="full"
              >
                Download Current Document
              </ChakraButton>
            )}

            <ChakraButton
              type="submit"
              colorScheme="blue"
              size="lg"
              width="full"
              isLoading={addFormLoading || updateLoading}
              loadingText="Submitting"
              spinner={<Spinner color="white" size="sm" />}
            >
              {editDisclosure?._id ? "Update Disclosure" : "Add Disclosure"}
            </ChakraButton>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default Disclosure;
