// "use client";
// import apiUrls from "@/src/apis/urls";
// import Button from "@/src/components/button";
// import CommonModal from "@/src/components/commonModal";
// import CommonTable from "@/src/components/commonTable";
// import DateInput from "@/src/components/dateInput";
// import ImagePicker from "@/src/components/imagePicker";
// import SimpleInput from "@/src/components/simpleInput";
// import useGetQuery from "@/src/hooks/getQuery.hook";
// import usePostQuery from "@/src/hooks/postQuery.hook";
// import React, { useEffect, useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { toast } from "react-toastify";
// import { Loading } from "@/src/components/shared/Loading";
// import MyTable from "@/src/components/table";
// import { Box, Flex, IconButton } from "@chakra-ui/react";
// import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
// import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
// import usePatchQuery from "@/src/hooks/patchQuery.hook";
// // import ReactQuill from 'react-quill';
// import "react-quill/dist/quill.snow.css";
// import dynamic from "next/dynamic";
// import { useRouter, useSearchParams } from "next/navigation";
// import ReactQuill from "react-quill";

// const schema = yup.object({
//   address: yup.string().required("Address is required"),
//   subAddress: yup.string().required("Sub address is required"),
//   mobile: yup.string().required("Mobile is required"),
//   email: yup.string().required("Email is required"),
//   StatisticsTitle: yup.string().required("Statistics Title is required"),
//   StatisticsCount: yup.number().required("Statistics Count is required"),
//   LoansType: yup.string().required("Loan Type is required"),
//   LoanTitle: yup.string().required("Loan title is required"),
//   LoanImage: yup.string().required("Loan image is required"),
//   LoanDescription: yup.string().required("Loan description is required"),
//   Description: yup.string().required("Description is required"),
// });

// const Add = () => {
//   const [editDashboard, setEditDashboard] = useState({});
//   const [isOpenModal, setOpenModal] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [editBlogs, setEditBlogs] = useState({});
//   const [uploadImage, setUploadImage] = useState("");
//   const [data, setData] = useState([]);
//   const { getQuery } = useGetQuery();
//   const { patchQuery, loading: upDateLoading } = usePatchQuery();
//   const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
//   const [toggle, setToggle] = useState(false);
//   const searchParams = useSearchParams();
//   const id = searchParams.get("id");

//   const getSingleDetails = (id) => {
//     if (id) {
//       getQuery({
//         url: `${apiUrls?.blogs?.getAllBlogs}`,
//         onSuccess: (data) => {
//           console.log(data);
//           // Filter the data array based on the provided id
//           const singleData = data?.data.find((d) => d._id === id);
//           setEditBlogs(singleData);
//         },
//       });
//     }
//   };
//   useEffect(() => {
//     getSingleDetails(id);
//   }, [id]);
//   const {
//     register,
//     control,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       address: editDashboard?.address,
//       subAddress: editDashboard?.subAddress,
//       mobile: editDashboard?.mobile,
//       email: editDashboard?.email,
//     },
//   });
//   const { postQuery, loading: addFormLoading } = usePostQuery();
//   const router = useRouter();

//   const fetchedBlogs = async () => {
//     setLoading(true);
//     await getQuery({
//       url: apiUrls?.blogs?.getAllBlogs,
//       onSuccess: (result) => {
//         setData(result?.data);
//         setLoading(false);
//       },
//       onFail: (err) => {
//         console.log(err);
//         setLoading(false);
//       },
//     });
//   };

//   useEffect(() => {
//     fetchedBlogs();
//   }, [toggle]);

//   const onSubmit = (values) => {
//     if (!uploadImage) {
//       toast.error("Please add image");
//       return;
//     }

//     postQuery({
//       url: apiUrls?.upload?.uploadImage,
//       postData: {
//         base64String: uploadImage,
//         fileType: "image",
//       },
//       onSuccess: (data) => {
//         postQuery({
//           url: apiUrls?.blogs?.addBlogs,
//           postData: { ...values, image: data?.data, category: "blog" },
//           onSuccess: () => {
//             setToggle(!toggle);
//             setOpenModal(false);
//             reset();
//             toast.success("Blog added successfully");
//           },
//         });
//       },
//     });
//   };

//   const onClickDelete = (id) => {
//     deleteQuery({
//       url: apiUrls?.blogs.deleteBlog(id),
//       onSuccess: () => {
//         setToggle(!toggle);
//         toast.success("Blog deleted successfully");
//       },
//     });
//   };

//   const onUpdate = (values) => {
//     if (!uploadImage && !editBlogs?.image) {
//       toast.error("Please add image");
//       return;
//     }

//     if (uploadImage) {
//       postQuery({
//         url: apiUrls?.upload?.uploadImage,
//         postData: {
//           base64String: uploadImage,
//           fileType: "image",
//         },
//         onSuccess: (data) => {
//           patchQuery({
//             url: apiUrls?.blogs?.updateBlog(editBlogs?._id),
//             patchData: {
//               title: values?.title,
//               description: values?.description,
//               date: values?.date,
//               image: data?.data,
//               category: "blog",
//             },
//             onSuccess: () => {
//               toast.success("Blog update successful");
//               setToggle(!toggle);
//               reset();
//               setOpenModal(false);
//             },
//           });
//         },
//       });
//     } else {
//       patchQuery({
//         url: apiUrls?.blogs?.updateBlog(editBlogs?._id),
//         patchData: {
//           ...values,
//         },
//         onSuccess: () => {
//           toast.success("Blog update successful");
//           setToggle(!toggle);
//           setOpenModal(false);
//         },
//       });
//     }
//   };

//   const handleUploadImage = (selectedFile) => {
//     if (selectedFile) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64String = reader.result.split(",")[1];
//         setUploadImage(base64String);
//       };
//       reader.readAsDataURL(selectedFile);
//     }
//   };
//   return (
//     <div className="w-full max-w-2xl mx-auto mt-10 p-5 border rounded-lg shadow-lg bg-white">
//       <h2 className="text-2xl font-semibold text-center mb-5">Add Blogs</h2>
//       <form
//         onSubmit={() => handleSubmit(id ? onUpdate : onSubmit)}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4"
//       >
//         <div className="col-span-2 flex justify-center">
//           <ImagePicker
//             id={"fileUpload"}
//             containerStyle={{
//               height: "140px",
//               width: "60%",
//               margin: "0 auto",
//               marginTop: "20px",
//             }}
//             defaultImage={editBlogs?.image}
//             onSelect={handleUploadImage}
//             errors={errors?.image?.message}
//           />
//         </div>
//         <div className="md:col-span-2">
//           <SimpleInput
//             inputProps={register("title")}
//             value={editBlogs?.title}
//             name="title"
//             label="Title :"
//             errors={errors?.title?.message}
//           />
//         </div>
//         <div className="md:col-span-2">
//           <Controller
//             defaultValue={editBlogs?.description}
//             control={control}
//             name="description"
//             render={({ field }) => (
//               <ReactQuill
//                 {...field}
//                 theme="snow"
//                 modules={{
//                   toolbar: [
//                     [{ header: "1" }, { header: "2" }, { font: [] }],
//                     [{ size: [] }],
//                     ["bold", "italic", "underline", "strike", "blockquote"],
//                     [
//                       { list: "ordered" },
//                       { list: "bullet" },
//                       { indent: "-1" },
//                       { indent: "+1" },
//                     ],
//                     ["link", "image", "video"],
//                     ["clean"],
//                   ],
//                 }}
//               />
//             )}
//           />
//         </div>
//         <div className="md:col-span-2">
//           <Controller
//             defaultValue={editBlogs?.date}
//             name="date"
//             control={control}
//             render={({ field: { onChange, value }, formState: { errors } }) => (
//               <DateInput
//                 value={value}
//                 onChange={(date) => onChange(date)}
//                 error={errors?.date?.message}
//               />
//             )}
//           />
//         </div>
//         <div className="col-span-2 flex justify-center mt-5">
//           <Button
//             classNames="!bg-[#2c3e50]"
//             title="Submit"
//             type="submit"
//             disabled={addFormLoading}
//           />
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Add;
import React from 'react'

const Add = () => {
  return (
    <div>Add</div>
  )
}

export default Add