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
            url: `${apiUrls?.careers?.getCareer}`,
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

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      location: editCompliance?.location || "",
      state: editCompliance?.state || "",
      position: editCompliance?.position || "",
      product: editCompliance?.product || "",
      department: editCompliance?.department || "",
      experience_required: editCompliance?.experience_required || "",
      education: editCompliance?.education || "",
      jd: editCompliance?.jd || "",
      skill_set_required: editCompliance?.skill_set_required || "",
    },
  });

  useEffect(() => {
    reset(editCompliance);
  }, [editCompliance, reset]);

  const onSubmit = async (values) => {
    try {
      await postQuery({
        url: apiUrls?.careers?.addCareer,
        postData: { ...values },
      });

      setToggle(!toggle);
      setEditCompliance({});
      reset();
      toast.success("Careers added successfully.");
      router.back(); // Navigate back to the previous route
    } catch (error) {
      toast.error("Failed to add disclosure.");
    }
  };

  const onUpdate = async (values) => {
    let updatedData = {
      _id: editCompliance?._id,
      location: values?.location,
      state: values?.state,
      position: values?.position,
      product: values?.product,
      department: values?.department,
      experience_required: values?.experience_required,
      education: values?.education,
      jd: values?.jd,
      skill_set_required: values?.skill_set_required,
    };
    try {
      await putQuery({
        url: apiUrls?.careers?.updateCareer,
        putData: updatedData,
      });

      setToggle(!toggle);
      setEditCompliance({});
      reset();
      toast.success("Careers updated successfully.");
      router.back();
    } catch (error) {
      toast.error("Failed to update disclosure.");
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
        {editCompliance?._id ? "Update Career" : "Add Career"}
      </Heading>
      <Button
        title="Back"
        classNames="!bg-[#2c3e50] mb-5"
        onClick={() => router.back()}
      />
      <form onSubmit={handleSubmit(editCompliance?._id ? onUpdate : onSubmit)}>
        <VStack spacing="4">
          <FormControl isInvalid={errors?.location}>
            <FormLabel htmlFor="location">Location</FormLabel>
            <Input
              id="location"
              placeholder="Enter Location"
              {...register("location")}
            />
            <FormErrorMessage>{errors?.location?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.state}>
            <FormLabel htmlFor="state">State</FormLabel>
            <Input
              id="state"
              placeholder="Enter State"
              {...register("state")}
            />
            <FormErrorMessage>{errors?.state?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.position}>
            <FormLabel htmlFor="position">Position</FormLabel>
            <Input
              id="position"
              placeholder="Enter position"
              {...register("position")}
            />
            <FormErrorMessage>{errors?.position?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.product}>
            <FormLabel htmlFor="product">Product</FormLabel>
            <Input
              id="product"
              placeholder="Enter product"
              {...register("product")}
            />
            <FormErrorMessage>{errors?.product?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.department}>
            <FormLabel htmlFor="department">Department</FormLabel>
            <Input
              id="department"
              placeholder="Enter department"
              {...register("department")}
            />
            <FormErrorMessage>{errors?.department?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.experience_required}>
            <FormLabel htmlFor="experience_required">
              Experience Required
            </FormLabel>
            <Input
              id="experience_required"
              placeholder="Enter experience required"
              {...register("experience_required")}
            />
            <FormErrorMessage>
              {errors?.experience_required?.message}
            </FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.education}>
            <FormLabel htmlFor="education">Education</FormLabel>
            <Input
              id="education"
              placeholder="Enter Education"
              {...register("education")}
            />
            <FormErrorMessage>{errors?.education?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.jd}>
            <FormLabel htmlFor="jd">JD</FormLabel>
            <Input id="jd" placeholder="Enter JD" {...register("jd")} />
            <FormErrorMessage>{errors?.jd?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.skill_set_required}>
            <FormLabel htmlFor="skill_set_required">
              Skill Set Required
            </FormLabel>
            <Input
              id="skill_set_required"
              placeholder="Enter skill set required"
              {...register("skill_set_required")}
            />
            <FormErrorMessage>
              {errors?.skill_set_required?.message}
            </FormErrorMessage>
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
