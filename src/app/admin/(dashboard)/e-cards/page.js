"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import { Loading } from "@/src/components/shared/Loading";
import MyTable from "@/src/components/table";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import useGetQuery from "@/src/hooks/getQuery.hook";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { Box, Flex, IconButton, useDisclosure } from "@chakra-ui/react";
import moment from "moment";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const ECards = () => {
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const fetchedECards = async () => {
    setLoading(true);
    await getQuery({
      url: `https://3.7.244.206.nip.io/api/v1/e-cards/get`,
      onSuccess: (result) => {
        setData(result?.data);
        console.log(result?.data, "e-cards");
        setLoading(false);
      },
      onFail: (err) => {
        console.log(err);
        setLoading(false);
      },
    });
  };

  useEffect(() => {
    fetchedECards();
  }, [toggle]);

  const onClickDelete = (id) => {
    // deleteQuery({
    //   url: apiUrls?.eAuction?.deleteAuction(id),
    //   onSuccess: () => {
    //     setToggle(!toggle);
    //     toast.success("EAuction deleted successfully");
    //   },
    //   onError: (error) => {
    //     console.log(error);
    //   },
    // });
  };

  const columns = [
    {
      Header: "First Name",
      accessor: "first_name",
    },
    {
      Header: "Last Name",
      accessor: "last_name",
    },
    {
      Header: "Mobile",
      accessor: "mobile",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Date of Birth",
      accessor: "dob",
      render: (value) => {
        return <p>{moment(value?.dob).format("DD MMM YYYY")}</p>;
      },
    },
    {
      Header: "City",
      accessor: "city",
    },
    {
      Header: "Pincode",
      accessor: "pincode",
    },
    {
      Header: "State",
      accessor: "state",
    },
    {
      Header: "Loan Type",
      accessor: "loan_type",
    },
    {
      Header: "Date",
      accessor: "updatedAt",
      render: (value) => {
        return <p>{moment(value?.updatedAt).format("DD MMM YYYY")}</p>;
      },
    },
    {
      Header: "Time",
      accessor: "updatedAt",
      render: (value) => {
        return <p>{moment(value?.updatedAt).format("h:mm A")}</p>;
      },
    },
    // {
    //   Header: "Action",
    //   accessor: "_id",
    //   render: (row) => (
    //     <Flex>
    //       <IconButton
    //         zIndex={1}
    //         icon={<EditIcon />}
    //         colorScheme="blue"
    //         aria-label="Edit"
    //         onClick={() => {
    //           //   router.push(`loan-application/edit?id=${row._id}`);
    //           setEditComplience(row.original);
    //         }}
    //         mr="2"
    //       />
    //       <IconButton
    //         icon={<DeleteIcon />}
    //         colorScheme="red"
    //         aria-label="Delete"
    //         onClick={() => {
    //           setDeleteId(row._id);
    //           onOpen();
    //         }}
    //       />
    //     </Flex>
    //   ),
    // },
  ];

  if (loading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white">
      <div className="flex justify-end mb-5">
        {/* <Button
          title="Add E-Cards"
          classNames="!bg-[#2c3e50]"
          //   onClick={() => router.push("e-auction/add")}
        /> */}
      </div>
      <MyTable filterColumns={["loan_type"]} data={data} columns={columns} />
      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
    </Box>
  );
};

export default ECards;
