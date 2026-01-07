"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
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
} from "@chakra-ui/react";

const schema = yup.object({
  branch_location: yup.string().required("Location is required"),
  state: yup.string().required("State Name is required"),
  branch_address: yup.string().required("Address Role is required"),
});

const Add = () => {
  const [editCompliance, setEditCompliance] = useState({});
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  useEffect(() => {
    const getSingleDetails = async () => {
      if (id) {
        try {
          const result = await getQuery({
            url: `${apiUrls?.branchAddress?.getBranchAddress}`,
          });
          const singleData = result?.data.find((d) => d._id === id);
          setEditCompliance(singleData);
          console.log(singleData, "singleData");
        } catch (error) {
          console.error("Error fetching disclosure details:", error);
        }
      }
    };
    getSingleDetails();
  }, [id]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      branch_location: editCompliance?.branch_location || "",
      state: editCompliance?.state || "",
      branch_address: editCompliance?.branch_address || "",
    },
  });

  useEffect(() => {
    reset(editCompliance);
  }, [editCompliance, reset]);

  const onSubmit = async (values) => {
    try {
      await postQuery({
        url: apiUrls?.branchAddress?.addBranchAddress,
        postData: { ...values},
      });
      setToggle(!toggle);
      setEditCompliance({});
      reset();
      toast.success("Branch Address added successfully.");
      router.back();
    } catch (error) {
      console.error("Error adding branch:", error);
      toast.error("Failed to add branch.");
    }
  };

  const onUpdate = async (values) => {
    let updatedData = {
      _id: editCompliance?._id,
      branch_location: values?.branch_location,
      state: values?.state,
      branch_address: values?.branch_address,
    };
    try {
      await putQuery({
        url: apiUrls?.branchAddress?.updateBranchAddress,
        putData: updatedData,
      });

      setToggle(!toggle);
      setEditCompliance({});
      reset();
      toast.success("Address updated successfully.");
      router.back(); // Navigate back to the previous route
    } catch (error) {
      console.error("Error updating address:", error);
      toast.error("Failed to update address.");
    }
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
        {editCompliance?._id ? "Update Branch Address" : "Add Branch Address"}
      </Heading>
      <Button
        title="Back"
        classNames="!bg-[#2c3e50] mb-5"
        onClick={() => router.back()}
      />
      <form onSubmit={handleSubmit(editCompliance?._id ? onUpdate : onSubmit)}>
        <VStack spacing="4">
          <FormControl isInvalid={errors?.branch_location}>
            <FormLabel htmlFor="branch_location">Branch Location</FormLabel>
            <Input
              id="branch_location"
              placeholder="Enter branch location"
              {...register("branch_location")}
            />
            <FormErrorMessage>{errors?.branch_location?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.state}>
            <FormLabel htmlFor="state">State</FormLabel>
            <Input
              id="state"
              placeholder="Enter state"
              {...register("state")}
            />
            <FormErrorMessage>{errors?.state?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors?.branch_address}>
            <FormLabel htmlFor="branch_address">Branch Address</FormLabel>
            <Input
              id="branch_address"
              placeholder="Enter branch address"
              {...register("branch_address")}
            />
            <FormErrorMessage>{errors?.branch_address?.message}</FormErrorMessage>
          </FormControl>

          <Flex justify="flex-end" width="full">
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
