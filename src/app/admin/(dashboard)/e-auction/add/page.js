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
import { Controller, useForm } from "react-hook-form";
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
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      city: editComplience?.city,
      name_of_customer: editComplience?.name_of_customer,
      property_owner: editComplience?.property_owner,
      property_address: editComplience?.property_address,
      reserved_price: editComplience?.reserved_price,
      emd_amount: editComplience?.emd_amount,
      last_date_of_emd: editComplience?.last_date_of_emd,
      date_of_eauction: editComplience?.date_of_eauction,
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
          ...values,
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
    <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-semibold text-center mb-5">Add E-Auction</h2>
      <form
        onSubmit={handleSubmit(id ? onUpdate : onSubmit)}
        className="grid grid-cols-2 gap-4"
      >
        <div>
          <SimpleInput
            inputProps={register("city")}
            value={formData?.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            name="city"
            label="City:"
            errors={errors?.city?.message}
          />
          <SimpleInput
            inputProps={register("name_of_customer")}
            value={formData?.name_of_customer}
            onChange={(e) =>
              setFormData({ ...formData, name_of_customer: e.target.value })
            }
            name="name_of_customer"
            label="Name of Customer:"
            errors={errors?.name_of_customer?.message}
          />
          <SimpleInput
            inputProps={register("property_owner")}
            value={formData?.property_owner}
            onChange={(e) =>
              setFormData({ ...formData, property_owner: e.target.value })
            }
            name="property_owner"
            label="Property Owner:"
            errors={errors?.property_owner?.message}
          />
          <SimpleInput
            inputProps={register("property_address")}
            value={formData?.property_address}
            onChange={(e) =>
              setFormData({ ...formData, property_address: e.target.value })
            }
            name="property_address"
            label="Property Address:"
            errors={errors?.property_address?.message}
          />
          <SimpleInput
            inputProps={register("reserved_price")}
            value={formData?.reserved_price}
            onChange={(e) =>
              setFormData({ ...formData, reserved_price: e.target.value })
            }
            name="reserved_price"
            label="Reserved Price:"
            errors={errors?.reserved_price?.message}
          />
          <SimpleInput
            inputProps={register("emd_amount")}
            value={formData?.emd_amount}
            onChange={(e) =>
              setFormData({ ...formData, emd_amount: e.target.value })
            }
            name="emd_amount"
            label="EMD Amount:"
            errors={errors?.emd_amount?.message}
          />
        </div>
        <div>
          <SimpleInput
            inputProps={register("last_date_of_emd")}
            value={formData?.last_date_of_emd}
            onChange={(e) =>
              setFormData({ ...formData, last_date_of_emd: e.target.value })
            }
            name="last_date_of_emd"
            label="Last Date of EMD:"
            errors={errors?.last_date_of_emd?.message}
          />
          <SimpleInput
            inputProps={register("date_of_inspection")}
            value={formData?.date_of_inspection}
            onChange={(e) =>
              setFormData({ ...formData, date_of_inspection: e.target.value })
            }
            name="date_of_inspection"
            label="Date of Inspection:"
            errors={errors?.date_of_inspection?.message}
          />
          <SimpleInput
            inputProps={register("date_of_eauction")}
            value={formData?.date_of_eauction}
            onChange={(e) =>
              setFormData({ ...formData, date_of_eauction: e.target.value })
            }
            name="date_of_eauction"
            label="Date of E-Auction:"
            errors={errors?.date_of_eauction?.message}
          />
          <PDFPicker
            id={"publication_paper_one"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultPDF={formData?.publication_paper_one}
            // defaultImage={formData?.publication_paper_one}
            onSelect={(file) => handleUploadDocument1(file)}
          />
          <PDFPicker
            id={"publication_paper_two"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultPDF={formData?.publication_paper_two}
            // defaultImage={formData?.publication_paper_two}
            onSelect={(file) => handleUploadDocument2(file)}
          />
          <PDFPicker
            id={"publication_paper_three"}
            containerStyle={{
              height: "140px",
              width: "100%",
              margin: "0 auto",
              marginTop: "20px",
            }}
            defaultPDF={formData?.publication_paper_three}
            // defaultImage={formData?.publication_paper_three}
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
