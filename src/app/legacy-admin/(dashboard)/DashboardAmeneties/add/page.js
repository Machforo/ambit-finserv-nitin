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
} from "@chakra-ui/react";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  year: yup.number().required("Year is required"),
  dashboard_description: yup.string().required("Dashboard description is required"),
  customers: yup.number().required("Customers count is required"),
  states: yup.number().required("States count is required"),
  branches: yup.number().required("Branches count is required"),
  employees: yup.number().required("Employees count is required"),
});

const Add = () => {
  const [editCompliance, setEditCompliance] = useState({});
  const { getQuery } = useGetQuery();
  const { putQuery } = usePutQuery();
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  useEffect(() => {
    const getSingleDetails = async () => {
      if (id) {
        try {
          const result = await getQuery({
            url: `${apiUrls?.dashboard?.getDashboardAmmenities}`,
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
    // resolver: yupResolver(schema),
    defaultValues: {
      dashboard_description: editCompliance?.dashboard_description,
      customers: editCompliance?.statistics?.[0]?.count,
      states: editCompliance?.statistics?.[1]?.count,
      branches: editCompliance?.statistics?.[2]?.count,
      employees: editCompliance?.statistics?.[3]?.count,
    },
  });

  useEffect(() => {
    reset({
      dashboard_description: editCompliance?.dashboard_description || "",
      customers: editCompliance?.statistics?.[0]?.count || "",
      states: editCompliance?.statistics?.[1]?.count || "",
      branches: editCompliance?.statistics?.[2]?.count || "",
      employees: editCompliance?.statistics?.[3]?.count || "",
    });
  }, [editCompliance, reset]);

  const onUpdate = async (values) => {
    let updatedData = {
      _id: editCompliance?._id,
      dashboard_description: values.dashboard_description,
      statistics: [
        { title: "CUSTOMERS", count: values.customers },
        { title: "STATES", count: values.states },
        { title: "BRANCHES", count: values.branches },
        { title: "EMPLOYEES", count: values.employees },
      ],
    };

    try {
      await putQuery({
        url: apiUrls?.dashboard?.updateDashboardAmmenities,
        putData: updatedData,
      });
      toast.success("Policy updated successfully.");
      router.back();
    } catch (error) {
      console.error("Error updating disclosure:", error);
      toast.error("Failed to update disclosure.");
    }
  };

  return (
    <Box maxW="2xl" mx="auto" mt="10" p="5" borderWidth="1px" rounded="lg" shadow="lg" bg="white">
      <Heading as="h2" size="xl" textAlign="center" mb="5">
        {editCompliance?._id ? "Update Dashboard" : "Add Policies"}
      </Heading>
      <Button title="Back" classNames="!bg-[#2c3e50] mb-5" onClick={() => router.back()} />
      <form onSubmit={handleSubmit(onUpdate)}>
        <VStack spacing="4">
          <FormControl isInvalid={errors?.dashboard_description}>
            <FormLabel>Dashboard Description</FormLabel>
            <Input placeholder="Enter description" {...register("dashboard_description")} />
            <FormErrorMessage>{errors?.dashboard_description?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.customers}>
            <FormLabel>Customers</FormLabel>
            <Input type="number" placeholder="Enter customers count" {...register("customers")} />
            <FormErrorMessage>{errors?.customers?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.states}>
            <FormLabel>States</FormLabel>
            <Input type="number" placeholder="Enter states count" {...register("states")} />
            <FormErrorMessage>{errors?.states?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.branches}>
            <FormLabel>Branches</FormLabel>
            <Input type="number" placeholder="Enter branches count" {...register("branches")} />
            <FormErrorMessage>{errors?.branches?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors?.employees}>
            <FormLabel>Employees</FormLabel>
            <Input type="number" placeholder="Enter employees count" {...register("employees")} />
            <FormErrorMessage>{errors?.employees?.message}</FormErrorMessage>
          </FormControl>

          <Button type="submit" classNames="!bg-[#28a745]">Submit</Button>
        </VStack>
      </form>
    </Box>
  );
};

export default Add;
