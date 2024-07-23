"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import NewsLetter from "@/src/components/newsLetter";
import "../../../../components/CareerForm/CareerForm.css";
import Button from "@/src/components/button";
import { useRouter, useSearchParams } from "next/navigation";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import PDFPicker from "@/src/components/documentPicker";
import apiUrls from "@/src/apis/urls";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { Loading } from "@/src/components/shared/Loading";
import { toast } from "react-toastify";

const schema = yup.object().shape({
  firstname: yup.string().required("First name is required"),
  lastname: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  city: yup.string().required("Current location is required"),
  number: yup.string().required("Mobile number is required"),
  state: yup.string().required("State is required"),
});

const Page = () => {
  const searchParams = useSearchParams();
  const type = searchParams?.get("type");
  const product = searchParams?.get("product");
  const branch = searchParams?.get("branch");
  const department = searchParams?.get("department");
  const position = searchParams?.get("position");
  const router = useRouter();
  const [uploadedDocument, setUploadedDocument] = useState("");
  const { postQuery, loading } = usePostQuery();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (values) => {
    if (!uploadedDocument) {
      toast.error("Please add pdf");
      return;
    }
    postQuery({
      url: apiUrls?.upload?.uploadDocument,
      postData: {
        base64String: uploadedDocument,
      },
      onSuccess: (data) => {
        postQuery({
          url: apiUrls?.careers?.addJobResume,
          postData: {
            first_name: values?.firstname,
            last_name: values?.lastname,
            email: values?.email,
            mobile_number: values?.number,
            current_location: values?.city,
            state: values?.state,
            preferred_location: values?.preferredLocation,
            resume: data?.data,
            type_of_resume: type,
            product: product ? product : values?.product,
            branch: branch ? branch : values?.branch,
            department: department ? department : values?.department,
            position: position ? position : " ",
          },
          onSuccess: () => {
            localStorage.setItem("thankyou", "career");
            toast.success("Thank you your response is submitted");
            reset();
            router.push("/thank-you")
          },
          onFail: () => {
            toast.error("Something went wrong, please try again later");
          },
        });
      },
    });
  };

  const indianStates = [
    { value: "Andhra Pradesh", label: "Andhra Pradesh" },
    { value: "Arunachal Pradesh", label: "Arunachal Pradesh" },
    { value: "Assam", label: "Assam" },
    { value: "Bihar", label: "Bihar" },
    { value: "Chhattisgarh", label: "Chhattisgarh" },
    { value: "Goa", label: "Goa" },
    { value: "Gujarat", label: "Gujarat" },
    { value: "Haryana", label: "Haryana" },
    { value: "Himachal Pradesh", label: "Himachal Pradesh" },
    { value: "Jharkhand", label: "Jharkhand" },
    { value: "Karnataka", label: "Karnataka" },
    { value: "Kerala", label: "Kerala" },
    { value: "Madhya Pradesh", label: "Madhya Pradesh" },
    { value: "Maharashtra", label: "Maharashtra" },
    { value: "Manipur", label: "Manipur" },
    { value: "Meghalaya", label: "Meghalaya" },
    { value: "Mizoram", label: "Mizoram" },
    { value: "Nagaland", label: "Nagaland" },
    { value: "Odisha", label: "Odisha" },
    { value: "Punjab", label: "Punjab" },
    { value: "Rajasthan", label: "Rajasthan" },
    { value: "Sikkim", label: "Sikkim" },
    { value: "Tamil Nadu", label: "Tamil Nadu" },
    { value: "Telangana", label: "Telangana" },
    { value: "Tripura", label: "Tripura" },
    { value: "Uttar Pradesh", label: "Uttar Pradesh" },
    { value: "Uttarakhand", label: "Uttarakhand" },
    { value: "West Bengal", label: "West Bengal" },
    {
      value: "Andaman and Nicobar Islands",
      label: "Andaman and Nicobar Islands",
    },
    { value: "Chandigarh", label: "Chandigarh" },
    {
      value: "Daman and Diu",
      label: "Daman and Diu",
    },
    { value: "Lakshadweep", label: "Lakshadweep" },
    { value: "Delhi", label: "Delhi" },
    { value: "Puducherry", label: "Puducherry" },
  ];

  const bg2 = "/OfferingsBg.jpeg";

  const handleUploadDocument = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setUploadedDocument(base64String);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div
      className=""
      style={{
        backgroundImage: `url("${bg2}")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "cover",
        backgroundSize: "cover",
      }}
    >
      <div>
        <div
          onClick={() => router.push("/career")}
          className="hover:scale-110 fixed  cursor-pointer  top-36 left-8 flex items-center border pr-2 bg-[#F30402] rounded-lg"
        >
          <div>
            <MdOutlineKeyboardArrowLeft className="h-6 w-6" fill="white" />
          </div>
          <div className="text-lg -ml-1 text-white">Back</div>
        </div>
        <div className="flex justify-center items-center pt-40 top-[55px] left-0 w-full h-full">
          <div className="bg-white mx-2 w-[800px] max-h-[680px] p-[20px] flex flex-col rounded-xl">
            <h4 className="text-lg font-bold mb-6 text-center">
              Welcome to Ambit
            </h4>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-wrap justify-center"
            >
              <div className="w-1/2 pr-4">
                <label>
                  First Name <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  {...register("firstname")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                />
                {errors.firstname && (
                  <p className="text-red-600">{errors.firstname.message}</p>
                )}

                <label>
                  Email <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                />
                {errors.email && (
                  <p className="text-red-600">{errors.email.message}</p>
                )}

                {type === "adhoc" && (
                  <>
                    <label>
                      Department <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="department"
                      {...register("department")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                    {errors.department && (
                      <p className="text-red-600">
                        {errors.department.message}
                      </p>
                    )}
                  </>
                )}
                {type === "adhoc" && (
                  <>
                    <label>
                      Product Name <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="product"
                      {...register("product")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                    {errors.product && (
                      <p className="text-red-600">{errors.product.message}</p>
                    )}
                  </>
                )}
                {type === "adhoc" && (
                  <>
                    <label>
                      Branch Name <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="branch"
                      {...register("branch")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                    {errors.branch && (
                      <p className="text-red-600">{errors.branch.message}</p>
                    )}
                  </>
                )}
                {type === "resume" && (
                  <>
                    <label>
                      Current Location <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("city")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                    {errors.city && (
                      <p className="text-red-600">{errors.city.message}</p>
                    )}
                  </>
                )}
                {type === "resume" && (
                  <>
                    <label>Preferred Job Location</label>
                    <input
                      type="text"
                      {...register("preferredLocation")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                  </>
                )}
              </div>

              <div className="w-1/2 pl-4">
                <label>
                  Last Name <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  {...register("lastname")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                />
                {errors.lastname && (
                  <p className="text-red-600">{errors.lastname.message}</p>
                )}

                <label>
                  Mobile Number <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="tel"
                  {...register("number")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                />
                {errors.number && (
                  <p className="text-red-600">{errors.number.message}</p>
                )}

                <label>
                  State <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  {...register("state")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                >
                  {indianStates.map((state, index) => (
                    <option key={index} value={state.value}>
                      {state.label}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p className="text-red-600">{errors.state.message}</p>
                )}
                {type === "adhoc" && (
                  <>
                    <label>
                      Current Location <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("city")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                    {errors.city && (
                      <p className="text-red-600">{errors.city.message}</p>
                    )}
                  </>
                )}
                {type === "adhoc" && (
                  <>
                    <label>Preferred Job Location</label>
                    <input
                      type="text"
                      {...register("preferredLocation")}
                      className="border-2 rounded-md p-2 mb-4 w-full"
                    />
                  </>
                )}

                <label>
                  Add Resume <span style={{ color: "red" }}>*</span>
                </label>
                <PDFPicker
                  id={"fileUpload"}
                  containerStyle={{
                    // height: "140px",
                    // width: "60%",
                    margin: "0 auto",
                    marginTop: "10px",
                  }}
                  // defaultImage={editComplience?.upload_document}
                  onSelect={handleUploadDocument}
                />

                {/* <input
                  type="file"
                  {...register("resume")}
                  className="border-2 rounded-md p-2 mb-4 w-full"
                /> */}
                {errors.resume && (
                  <p className="text-red-600">{errors.resume.message}</p>
                )}
              </div>
              <Button classNames="mt-10" type="submit" />
            </form>
          </div>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
};

export default Page;
