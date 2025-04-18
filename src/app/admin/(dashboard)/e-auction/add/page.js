"use client";
import apiUrls from "@/src/apis/urls";
import Button from "@/src/components/button";
import CommonModal from "@/src/components/commonModal";
import CommonTable from "@/src/components/commonTable";
import useGetQuery from "@/src/hooks/getQuery.hook";
import usePostQuery from "@/src/hooks/postQuery.hook";
import usePutQuery from "@/src/hooks/putQuery.hook";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form"; // Import Controller
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { Loading } from "@/src/components/shared/Loading";
import PDFPicker from "@/src/components/documentPicker";
import { AiOutlineFilePdf } from "react-icons/ai";
import SimpleSelect from "@/src/components/selectInput";

import MyTable from "@/src/components/table";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useRouter, useSearchParams } from "next/navigation";
import usePatchQuery from "@/src/hooks/patchQuery.hook";
import { Input } from "antd"; // Import Ant Design Input

const Add = () => {
  const [isOpenModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editComplience, setEditComplience] = useState({});
  const { patchQuery, loading: upDateLoading } = usePatchQuery();

  const [uploadDocument1, setUploadDocument1] = useState("");
  const [uploadDocument2, setUploadDocument2] = useState("");
  const [uploadDocument3, setUploadDocument3] = useState("");
  const [data, setData] = useState([]);
  const { getQuery } = useGetQuery();
  const { postQuery, loading: addFormLoading } = usePostQuery();
  const { putQuery, loading: updateLoading } = usePutQuery();
  const [toggle, setToggle] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [formData, setFormData] = useState({
    city: "",
    name_of_customer: "",
    property_owner: "",
    property_address: "",
    reserved_price: "",
    emd_amount: "",
    last_date_of_emd: "",
    date_of_inspection: "",
    date_of_eauction: "",
    publication_paper_one: "",
    publication_paper_two: "",
    publication_paper_three: "",
  });
  const router = useRouter();
  const getSingleDetails = (id) => {
    if (id) {
      getQuery({
        url: `${apiUrls?.eAuction?.getAuction}`,
        onSuccess: (data) => {
          console.log(data);
          const singleData = data?.data.find((d) => d._id === id);
          setFormData(singleData);
        },
      });
    }
  };

  useEffect(() => {
    getSingleDetails(id);
  }, [id]);

  const {
    control, // Use control instead of register
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      city: formData?.city,
      name_of_customer: formData?.name_of_customer,
      property_owner: formData?.property_owner,
      property_address: formData?.property_address,
      reserved_price: formData?.reserved_price,
      emd_amount: formData?.emd_amount,
      last_date_of_emd: formData?.last_date_of_emd,
      date_of_eauction: formData?.date_of_eauction,
      date_of_inspection: formData?.date_of_inspection,
    },
  });

  useEffect(() => {
    if (id && formData) {
      reset(formData);
    }
  }, [formData, reset, id]);

  const fetchedCompliences = async () => {
    setLoading(true);
    await getQuery({
      url: apiUrls?.eAuction?.getAuction,
      onSuccess: (result) => {
        setData(result?.data);
        console.log(result?.data, "data of e-auction");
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

  const onSubmit = async (values) => {
   
    if (!uploadDocument1 || !uploadDocument2 || !uploadDocument3) {
      toast.error("Please add all three PDFs");
      return;
    }

    try {
      const documentUploadPromises = [
        postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument1 },
        }),
        postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument2 },
        }),
        postQuery({
          url: apiUrls?.upload?.uploadDocument,
          postData: { base64String: uploadDocument3 },
        }),
      ];

      const [document1, document2, document3] = await Promise.all(
        documentUploadPromises
      );

      await postQuery({
        url: apiUrls?.eAuction?.postAuction,
        postData: {
          city: values?.city,
          name_of_customer: values?.name_of_customer,
          property_owner: values?.property_owner,
          property_address: values?.property_address,
          reserved_price: values?.reserved_price,
          emd_amount: values?.emd_amount,
          last_date_of_emd: values?.last_date_of_emd,
          date_of_eauction: values?.date_of_eauction,
          date_of_inspection: values?.date_of_inspection,
          publication_paper_one: document1.data,
          publication_paper_two: document2.data,
          publication_paper_three: document3.data,
        },
        onSuccess: () => {
          setToggle(!toggle);
          setOpenModal(false);
          reset();
          toast.success("EAuction added successfully");
          router.push("/admin/e-auction");
        },
        onError: (error) => {
          console.log(error);
        },
      });
    } catch (error) {
      console.error("Error uploading documents:", error);
      toast.error("Failed to upload documents");
    }
  };

  const onUpdate = async (values) => {
    try {
      const documentUploadPromises = [];
      if (uploadDocument1) {
        documentUploadPromises.push(
          postQuery({
            url: apiUrls?.upload?.uploadDocument,
            postData: { base64String: uploadDocument1 },
          })
        );
      }
      if (uploadDocument2) {
        documentUploadPromises.push(
          postQuery({
            url: apiUrls?.upload?.uploadDocument,
            postData: { base64String: uploadDocument2 },
          })
        );
      }
      if (uploadDocument3) {
        documentUploadPromises.push(
          postQuery({
            url: apiUrls?.upload?.uploadDocument,
            postData: { base64String: uploadDocument3 },
          })
        );
      }

      const documentResponses = await Promise.all(documentUploadPromises);

      const updatedData = {
        ...formData,
        publication_paper_one:
          documentResponses[0]?.data || formData.publication_paper_one,
        publication_paper_two:
          documentResponses[1]?.data || formData.publication_paper_two,
        publication_paper_three:
          documentResponses[2]?.data || formData.publication_paper_three,
      };
      console.log(updatedData, "data");

      await patchQuery({
        url: apiUrls?.eAuction?.updateAuction(id),
        postData: updatedData,
        onSuccess: () => {
          setToggle(!toggle);
          setOpenModal(false);
          reset();
          toast.success("EAuction updated successfully");
          router.push("/admin/e-auction");
        },
        onError: (error) => {
          console.log(error);
        },
      });
    } catch (error) {
      console.error("Error updating documents:", error);
      toast.error("Failed to update documents");
    }
  };

  const handleUploadDocument1 = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadDocument1(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUploadDocument2 = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadDocument2(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUploadDocument3 = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadDocument3(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add E-Auction</h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <div className="mb-4">
            <label htmlFor="city">City:</label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter City"
                  id="city"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.city?.message && (
              <p className="text-red-500">{errors?.city?.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="name_of_customer">Name of Customer:</label>
            <Controller
              name="name_of_customer"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter Customer Name"
                  id="name_of_customer"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.name_of_customer?.message && (
              <p className="text-red-500">
                {errors?.name_of_customer?.message}
              </p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="property_owner">Property Owner:</label>
            <Controller
              name="property_owner"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter Property Owner Name"
                  id="property_owner"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.property_owner?.message && (
              <p className="text-red-500">{errors?.property_owner?.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="property_address">Property Address:</label>
            <Controller
              name="property_address"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter Property Address"
                  id="property_address"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.property_address?.message && (
              <p className="text-red-500">
                {errors?.property_address?.message}
              </p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="reserved_price">Reserved Price:</label>
            <Controller
              name="reserved_price"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter Reserved Price"
                  id="reserved_price"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.reserved_price?.message && (
              <p className="text-red-500">{errors?.reserved_price?.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="emd_amount">EMD Amount:</label>
            <Controller
              name="emd_amount"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Enter EMD Amount"
                  id="emd_amount"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.emd_amount?.message && (
              <p className="text-red-500">{errors?.emd_amount?.message}</p>
            )}
          </div>
        </div>
        <div>
          <div className="mb-4">
            <label htmlFor="last_date_of_emd">Last Date of EMD:</label>
            <Controller
              name="last_date_of_emd"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Last date of emd"
                  type="date"
                  id="last_date_of_emd"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.last_date_of_emd?.message && (
              <p className="text-red-500">
                {errors?.last_date_of_emd?.message}
              </p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="date_of_inspection">Date of Inspection:</label>
            <Controller
              name="date_of_inspection"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Date of inspection"
                  type="date"
                  id="date_of_inspection"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.date_of_inspection?.message && (
              <p className="text-red-500">
                {errors?.date_of_inspection?.message}
              </p>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="date_of_eauction">Date of E-Auction:</label>
            <Controller
              name="date_of_eauction"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="Date of eauction"
                  type="date"
                  id="date_of_eauction"
                  {...field} // Spread field props onto Input
                />
              )}
            />
            {errors?.date_of_eauction?.message && (
              <p className="text-red-500">
                {errors?.date_of_eauction?.message}
              </p>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-2">Publication Paper One:</p>
          <PDFPicker
            id={"publication_paper_one"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "2px",
            }}
            defaultPDF={formData?.publication_paper_one}
            onSelect={(file) => handleUploadDocument1(file)}
          />
          <p className="text-sm text-gray-500 mt-2">Publication Paper Two:</p>
          <PDFPicker
            id={"publication_paper_two"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "2px",
            }}
            defaultPDF={formData?.publication_paper_two}
            onSelect={(file) => handleUploadDocument2(file)}
          />
          <p className="text-sm text-gray-500 mt-2">Publication Paper Three:</p>
          <PDFPicker
            id={"publication_paper_three"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "2px",
            }}
            defaultPDF={formData?.publication_paper_three}
            onSelect={(file) => handleUploadDocument3(file)}
          />
          <div className="flex justify-center mt-5">
            <Button
              classNames="!bg-[#2c3e50]"
              title="Submit"
              type="submit"
              disabled={addFormLoading || updateLoading}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Add;