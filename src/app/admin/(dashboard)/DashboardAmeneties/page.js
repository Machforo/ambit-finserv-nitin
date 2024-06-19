"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import SimpleInput from "@/src/components/simpleInput";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import SimpleSelect from "@/src/components/selectInput";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import usePutQuery from "@/src/hooks/putQuery.hook";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import { useRouter } from "next/navigation";

const schema = yup.object({
  // address: yup.string().required("address is required"),
  // mobile: yup.string().required("mobile is required"),
  // email: yup.string().required("email is required"),
  // subAddress: yup.string().required("sub address is required"),
});

const DashboardAmeneties = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editDashboard, setEditDashboard] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: upDateLoading } = usePutQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      dashboard_description: editDashboard?.dashboard_description,
    },
  });
  const router = useRouter();

  const fetchDashboard = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.dashboard?.getDashboardAmmenities,
      onSuccess: (result) => {
        console.log(result?.data, "setLogsss");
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
    fetchDashboard();
  }, [toggle]);

  const onSubmit = (values) => {
    postQuery({
      url: apiUrls?.dashboard?.addDashboardAmmenities,
      postData: { ...values },
      onSuccess: () => {
        setToggle(!toggle);
        setOpenModal(false);
        reset();
        toast.success("Dashboard added successfully");
      },
    });
  };

  const onClickDelete = (id) => {
    deleteQuery({
      url: apiUrls?.dashboard.deleteDashboardAmmenities(id),
      onSuccess: () => {
        setToggle(!toggle);
        toast.success("Dashboard deleted successfully");
      },
    });
  };

  const onUpdate = (values) => {
    putQuery({
      url: apiUrls?.dashboard?.updateDashboardAmmenities,
      putData: {
        _id: editDashboard?._id,
        dashboard_description: values?.dashboard_description,
        statistics: [
          {
            title: "CUSTOMERS",
            count: Number(values?.customers_count),
          },
          {
            title: "STATES",
            count: Number(values?.states_count),
          },
          {
            title: "BRANCHES",
            count: Number(values?.branches_count),
          },
          {
            title: "EMPLOYEES",
            count: Number(values?.employees_count),
          },
        ],
      },
      onSuccess: () => {
        toast.success("Dashboard update successful");
        setToggle(!toggle);
        setOpenModal(false);
        reset();
      },
    });
  };

  const columns = [
    { Header: "Dashboard Description", accessor: "dashboard_description" },
    {
      Header: "Statistics",
      accessor: "statistics",
      render: (row) => {
        return (
          <div>
            {row?.statistics?.map((item, index) => {
              return (
                <div key={index} style={{ marginBottom: 15 }}>
                  <div>{item?.count}</div>
                  <div>{item?.title}</div>
                </div>
              );
            })}
          </div>
        );
      },
    },
    {
      Header: "Action",
      accessor: "actions",
      render: (row) => (
        <Flex>
          <IconButton
            zIndex={1}
            icon={<EditIcon />}
            colorScheme="blue"
            aria-label="Edit"
            onClick={() => {
              console.log(row, "row");
              router.push(`DashboardAmeneties/add?id=${row._id}`);
            }}
            mr="2"
          />
          <IconButton
            icon={<DeleteIcon />}
            colorScheme="red"
            aria-label="Delete"
            onClick={() => {
              setDeleteId(row._id);
              onOpen();
            }}
          />
        </Flex>
      ),
    },
  ];

  const getModalContent = () => {
    return (
      <form
        onSubmit={handleSubmit(editDashboard?._id ? onUpdate : onSubmit)}
        className="w-[350px]"
      >
        <SimpleInput
          value={editDashboard?.dashboard_description}
          inputProps={register("dashboard_description")}
          name="Dashboard Description"
          label="Dashboard Description :"
          errors={errors?.description?.message}
        />
        <SimpleInput
          value={editDashboard?.statistics?.[0]?.count}
          inputProps={register("customers_count")}
          name="customers"
          type="number"
          label="Enter no. of customers :"
          errors={errors?.customers?.message}
        />

        <SimpleInput
          value={editDashboard?.statistics?.[1]?.count}
          inputProps={register("states_count")}
          name="states"
          type="number"
          label="Enter no. of states :"
          errors={errors?.states?.message}
        />
        <SimpleInput
          value={editDashboard?.statistics?.[2]?.count}
          inputProps={register("branches_count")}
          name="branches"
          type="number"
          label="Enter no. of branches :"
          errors={errors?.branches?.message}
        />

        <SimpleInput
          value={editDashboard?.statistics?.[3]?.count}
          inputProps={register("employees_count")}
          name="employees"
          type="number"
          label="Enter no. of employees :"
          errors={errors?.employees?.message}
        />

        {/* <Controller
          name="Loans Type"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SimpleSelect
              label="Loan Type"
              value={value}
              options={[
                {
                  value: "Udhyam-Loan",
                  label: "Udhyam Loan",
                },
                {
                  value: "Vyapar-Loan",
                  label: "Vyapar Loan",
                },
                {
                  value: "Parivahan-Loan",
                  label: "Parivahan Loan",
                },
              ]}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Select Loan Type"
              required={true}
              name="type"
            />
          )}
        /> */}
        {/* <SimpleInput
          value={editDashboard?.LoanTitle}
          inputProps={register("Loan title")}
          name="Loan title"
          label="Loan title :"
          errors={errors?.LoanTitle?.message}
        />
        <SimpleInput
          value={editDashboard?.LoanImage}
          inputProps={register("Loan image")}
          name="Loan image"
          label="Loan image :"
          errors={errors?.LoanImage?.message}
        />
        <SimpleInput
          value={editDashboard?.LoanTitle}
          inputProps={register("Loan description")}
          name="Loan description"
          label="Loan description :"
          errors={errors?.LoanTitle?.message}
        />
        <SimpleInput
          value={editDashboard?.Description}
          inputProps={register("Description")}
          name="Description"
          label="Description :"
          errors={errors?.Description?.message}
        /> */}
        <div className="flex justify-end mt-5">
          <Button classNames="!bg-[#2c3e50]" title="Submit" type="submit" />
        </div>
      </form>
    );
  };

  const handleClose = () => {
    reset();
    setEditDashboard({});
    setOpenModal(false);
  };

  if (loading || addFormLoading || upDateLoading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        {/* <Button
          title="Add Dashboard Ameneties"
          classNames="!bg-[#2c3e50]"
          onClick={() => setOpenModal(true)}
        /> */}
      </div>
      <MyTable data={data} columns={columns} />
      {/* {isOpenModal && (
        <CommonModal
          onModalClose={handleClose}
          Modaltitle="Add Dashboard Amenetties"
          renderContent={getModalContent}
          setOpenModal={setOpenModal}
          isOpenModal={isOpenModal}
        />
      )} */}
      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
    </Box>
  );
};

export default DashboardAmeneties;
