"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Modal from "react-modal";
import apiClient from "@/src/apis/apiClient";
import apiUrls from "@/src/apis/urls";
import { message } from "antd";
import { FaImage, FaFilePdf } from "react-icons/fa";

export default function QRCForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    loanNumber: "",
    concernType: "",
    loanRelatedType: "",
    documentRelatedType: "",
    serviceRelatedType: "",
    message: "",
    supportingDocuments: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  // Handle file change
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      // Validate file
      const error = validateSupportingDocuments(file);
      if (error) {
        setErrors({ ...errors, [name]: error });
        return;
      }

      setFormData({ ...formData, [name]: file });
      // Clear any existing error
      if (errors[name]) {
        setErrors({ ...errors, [name]: "" });
      }
      setShowUploadModal(false);
      message.success("File selected successfully!");
    }
  };

  // Open upload modal
  const openUploadModal = (fieldName) => {
    setCurrentDocument(fieldName);
    setShowUploadModal(true);
  };

  // Handle camera click
  const handleCameraClick = () => {
    setShowUploadModal(false);
    setShowCamera(true);
    navigator.mediaDevices
      .getUserMedia({
        video: {
          facingMode: { exact: "environment" }, // Try back camera first
        },
      })
      .then((stream) => {
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Error accessing back camera:", err);
        // If back camera fails, try any available camera
        navigator.mediaDevices
          .getUserMedia({ video: true })
          .then((stream) => {
            setCameraStream(stream);
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
            }
          })
          .catch((fallbackErr) => {
            console.error("Error accessing any camera:", fallbackErr);
            setShowCamera(false);
            message.error(
              "Could not access camera. Please check permissions and try again."
            );
          });
      });
  };

  // Handle photo capture
  const handleCapturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext("2d").drawImage(videoRef.current, 0, 0);

      canvas.toBlob(
        (blob) => {
          const file = new File(
            [blob],
            `${currentDocument}_${Date.now()}.jpg`,
            {
              type: "image/jpeg",
            }
          );

          // Validate the captured photo
          const error = validateSupportingDocuments(file);
          if (error) {
            setErrors({ ...errors, [currentDocument]: error });
            message.error(error);
          } else {
            setFormData({ ...formData, [currentDocument]: file });
            // Clear any existing error
            if (errors[currentDocument]) {
              setErrors({ ...errors, [currentDocument]: "" });
            }
            message.success("Photo captured successfully!");
          }

          // Close camera
          setShowCamera(false);
          if (cameraStream) {
            cameraStream.getTracks().forEach((track) => track.stop());
          }
          setCameraStream(null);
        },
        "image/jpeg",
        0.8
      ); // 0.8 quality to reduce file size
    }
  };

  // Handle camera close
  const handleCameraClose = () => {
    setShowCamera(false);
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
    }
    setCameraStream(null);
  };

  // Validation functions
  const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    if (name.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email";
    return "";
  };

  const validateContact = (contact) => {
    if (!contact.trim()) return "Mobile number is required";
    if (contact.length !== 10) return "Mobile number must be exactly 10 digits";
    if (!/^[6-9]\d{9}$/.test(contact))
      return "Please enter a valid Indian mobile number";
    return "";
  };

  const validateLoanNumber = (loanNumber) => {
    if (!loanNumber.trim()) return "Loan number is required";
    if (loanNumber.length !== 15)
      return "Loan number must be exactly 15 digits";
    return "";
  };

  const validateMessage = (
    message,
    concernType,
    loanRelatedType,
    documentRelatedType,
    serviceRelatedType
  ) => {
    // Message is only required when "Other" is selected
    const isOtherSelected =
      concernType === "Other" ||
      loanRelatedType === "Other" ||
      documentRelatedType === "Other" ||
      serviceRelatedType === "Other";

    if (!isOtherSelected) return ""; // Message not required if "Other" is not selected

    if (!message.trim()) return "Message is required";
    if (message.trim().length < 10)
      return "Message must be at least 10 characters";
    if (message.trim().length > 500)
      return "Message must not exceed 500 characters";
    return "";
  };

  const validateSupportingDocuments = (file) => {
    // File is optional, so no error if no file is selected
    if (!file) return "";

    // Check file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) return "File size must be less than 5MB";
    return "";
  };

  const validateConcernType = (concernType) => {
    if (!concernType) return "Please select nature of your concern";
    return "";
  };

  const validateSubCategory = (
    concernType,
    loanRelatedType,
    documentRelatedType,
    serviceRelatedType
  ) => {
    if (concernType === "Loan Related" && !loanRelatedType) {
      return "Please select a loan related option";
    }
    if (concernType === "Documents Related" && !documentRelatedType) {
      return "Please select a document related option";
    }
    if (concernType === "Service Related" && !serviceRelatedType) {
      return "Please select a service related option";
    }
    return "";
  };

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return validateName(value);
      case "email":
        return validateEmail(value);
      case "contact":
        return validateContact(value);
      case "loanNumber":
        return validateLoanNumber(value);
      case "concernType":
        return validateConcernType(value);
      case "supportingDocuments":
        return validateSupportingDocuments(value);
      case "message":
        return validateMessage(
          value,
          formData.concernType,
          formData.loanRelatedType,
          formData.documentRelatedType,
          formData.serviceRelatedType
        );
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "contact") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 10) {
        setFormData({ ...formData, [name]: numericValue });
        // Clear error when user starts typing
        if (errors[name]) {
          setErrors({ ...errors, [name]: "" });
        }
      }
    } else {
      setFormData({ ...formData, [name]: value });
      // Clear error when user starts typing
      if (errors[name]) {
        setErrors({ ...errors, [name]: "" });
      }

      // Reset sub-category when main concern type changes
      if (name === "concernType") {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
          loanRelatedType: "",
          documentRelatedType: "",
          serviceRelatedType: "",
          message: value === "Other" ? prev.message : "", // Clear message if not "Other"
        }));
      }

      // Clear message if switching away from "Other" in sub-categories
      if (
        name === "loanRelatedType" ||
        name === "documentRelatedType" ||
        name === "serviceRelatedType"
      ) {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
          message:
            value === "Other" || prev.concernType === "Other"
              ? prev.message
              : "",
        }));
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const validateForm = () => {
    const newErrors = {};

    newErrors.name = validateName(formData.name);
    newErrors.email = validateEmail(formData.email);
    newErrors.contact = validateContact(formData.contact);
    newErrors.loanNumber = validateLoanNumber(formData.loanNumber);
    newErrors.supportingDocuments = validateSupportingDocuments(
      formData.supportingDocuments
    );
    newErrors.concernType = validateConcernType(formData.concernType);
    newErrors.subCategory = validateSubCategory(
      formData.concernType,
      formData.loanRelatedType,
      formData.documentRelatedType,
      formData.serviceRelatedType
    );
    newErrors.message = validateMessage(
      formData.message,
      formData.concernType,
      formData.loanRelatedType,
      formData.documentRelatedType,
      formData.serviceRelatedType
    );

    // Remove empty errors
    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitSuccess(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Show loading toast message
    message.loading({
      content: "Submitting your request...",
      key: "submitting",
      duration: 0, // Don't auto-hide
      style: {
        marginTop: "60px",
      },
    });

    try {
      let supportingDocumentUrl = "";

      // First, upload the supporting document if it exists
      if (formData.supportingDocuments) {
        try {
          // Convert file to base64
          const base64String = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(formData.supportingDocuments);
          });

          // Determine file type and upload endpoint
          const fileType = formData.supportingDocuments.type.startsWith(
            "image/"
          )
            ? "image"
            : "document";

          const uploadData =
            fileType === "image"
              ? { base64String, fileType }
              : { base64String };

          const uploadUrl =
            fileType === "image"
              ? "https://dev.3.108.103.172.nip.io/api/v1/upload/uploadImage"
              : "https://dev.3.108.103.172.nip.io/api/v1/upload/uploadDocument";

          // Upload the file
          const uploadResponse = await apiClient.post(uploadUrl, uploadData, {
            headers: {
              "Content-Type": "application/json",
            },
          });

          console.log("Upload Response:", uploadResponse);

          if (uploadResponse.data && uploadResponse.data.data) {
            supportingDocumentUrl = uploadResponse.data.data;
            console.log("File uploaded successfully:", supportingDocumentUrl);
          } else if (uploadResponse.data && uploadResponse.data.url) {
            supportingDocumentUrl = uploadResponse.data.url;
            console.log(
              "File uploaded successfully (alt path):",
              supportingDocumentUrl
            );
          } else {
            console.error(
              "Upload response format unexpected:",
              uploadResponse.data
            );
            throw new Error("Upload response does not contain expected data");
          }
        } catch (uploadError) {
          console.error("Error uploading file:", uploadError);
          message.error(
            "Failed to upload supporting document. Please try again."
          );
          // Hide loading message on error
          message.destroy("submitting");
          setIsSubmitting(false);
          return;
        }
      }

      // Prepare form data for QRC submission
      const qrcFormData = {
        name: formData.name,
        email: formData.email,
        contact: formData.contact,
        loanNumber: formData.loanNumber,
        concernType: formData.concernType,
        loanRelatedType: formData.loanRelatedType,
        documentRelatedType: formData.documentRelatedType,
        serviceRelatedType: formData.serviceRelatedType,
        message: formData.message,
      };

      if (supportingDocumentUrl) {
        qrcFormData.supportingDocuments = supportingDocumentUrl;
      }

      console.log("QRC Form Data being sent:", qrcFormData);
      console.log("Supporting Document URL:", supportingDocumentUrl);

      const response = await apiClient.post(
        apiUrls.qrcForm.addQRCForm,
        qrcFormData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Form submitted successfully:", response.data);
      setSubmitSuccess(true);

      // Call Simplify360 API to create ticket
      try {
        const simplify360Data = {
          customer: {
            emailId: formData.email,
            name: formData.name,
          },
          form: [
            {
              label: "Name",
              value: formData.name,
            },
            {
              label: "Email ID",
              value: formData.email,
            },
            {
              label: "Contact Number",
              value: `+91${formData.contact}`,
            },
            {
              label: "Loan Number",
              value: formData.loanNumber,
            },
            {
              label: "Type of Concern",
              value: formData.concernType,
            },
            {
              label: "Sub Category",
              value:
                formData.loanRelatedType ||
                formData.documentRelatedType ||
                formData.serviceRelatedType ||
                "N/A",
            },
            {
              label: "Explanation of Concern",
              value:
                formData.message ||
                `${formData.concernType} - ${
                  formData.loanRelatedType ||
                  formData.documentRelatedType ||
                  formData.serviceRelatedType ||
                  "General Query"
                }`,
            },
            {
              label: "Supporting Documents",
              value: supportingDocumentUrl || "No documents uploaded",
            },
          ],
        };

        const simplify360Response = await fetch(
          "/api/simplify360/createticket",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              CustomerId: "5",
              Authorization: "Bearer UPsujtdKhLmjGN2hMiFV7EwUPoGMNn43",
              "X-API-Key": "{{token}}",
            },
            body: JSON.stringify(simplify360Data),
          }
        );

        if (simplify360Response.ok) {
          const simplify360Result = await simplify360Response.json();
          console.log(
            "Simplify360 ticket created successfully:",
            simplify360Result
          );
        } else {
          console.error(
            "Simplify360 API error:",
            simplify360Response.status,
            simplify360Response.statusText
          );
        }
      } catch (simplify360Error) {
        console.error("Error calling Simplify360 API:", simplify360Error);
        // Don't show error to user as the main form submission was successful
      }

      message.success({
        content:
          "Your request has been submitted successfully! We'll get back to you shortly.",
        duration: 3,
        key: "submitting", // This will replace the loading message
        style: {
          marginTop: "60px",
        },
      });

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        contact: "",
        loanNumber: "",
        concernType: "",
        loanRelatedType: "",
        documentRelatedType: "",
        serviceRelatedType: "",
        message: "",
        supportingDocuments: null,
      });
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrors({ submit: "Failed to submit form. Please try again." });
      message.error({
        content: "Failed to submit your request. Please try again later.",
        duration: 3,
        key: "submitting", // This will replace the loading message
        style: {
          marginTop: "60px",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Modal styles
  const uploadModalStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: "20px",
      width: "400px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

  const DocumentUploadField = ({
    label,
    name,
    formData,
    openUploadModal,
    handleFileChange,
  }) => (
    <div className="relative">
      <label className="block font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex flex-col">
        <button
          type="button"
          onClick={() => openUploadModal(name)}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 w-full"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          <span>Upload Document</span>
        </button>

        {formData[name] && (
          <div className="text-sm text-gray-600 relative flex items-center gap-3 overflow-hidden mx-2 mt-2">
            {formData[name].type && formData[name].type.startsWith("image/") ? (
              <Link
                href={URL.createObjectURL(formData[name])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-100 transition duration-300 shadow-sm"
                title="Preview Image"
              >
                <FaImage
                  size={20}
                  className="text-gray-700 hover:text-blue-500 transition-transform duration-300 transform hover:scale-110"
                />
              </Link>
            ) : formData[name].type === "application/pdf" ? (
              <Link
                href={URL.createObjectURL(formData[name])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-100 transition duration-300 shadow-sm"
                title="Preview PDF"
              >
                <FaFilePdf
                  size={20}
                  className="text-gray-700 hover:text-red-600 transition-transform duration-300 transform hover:scale-110"
                />
              </Link>
            ) : (
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 transition duration-300 shadow-sm">
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            )}

            <div className="flex-1">
              <p className="text-green-600 text-sm font-medium">
                ✓ {formData[name].name}
              </p>
              <p className="text-gray-500 text-xs">
                {(formData[name].size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setFormData({ ...formData, [name]: null });
                const fileInput = document.getElementById(`${name}_input`);
                if (fileInput) fileInput.value = "";
              }}
              className="text-red-500 hover:text-red-700 p-1"
              title="Remove file"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        )}

        {errors[name] && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {errors[name]}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="pt-40 md:pt-36 lg:pt-28">
      <div className="bg-white shadow-2xl overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left Side - Image */}
          <div className="relative ">
            {/* <div className="text-center text-white space-y-6"> */}
            <div className="relative mx-auto w-full h-full">
              <Image
                src="/query.jpg"
                alt="Contact Us"
                fill
                className="object-cover object-bottom filter brightness-110"
              />
            </div>
            {/* <h1 className="text-4xl font-bold mb-4">
                We&apos;re Here to Help
              </h1>
              <p className="text-lg opacity-90 leading-relaxed">
                Have a question, request, or complaint? We value your feedback
                and are committed to providing you with the best service
                possible.
              </p> */}
            {/* <div className="flex items-center justify-center space-x-4 mt-8">
                <div className="w-12 h-1 bg-white/30 rounded"></div>
                <div className="w-8 h-1 bg-white rounded"></div>
                <div className="w-12 h-1 bg-white/30 rounded"></div>
              </div> */}
            {/* </div> */}
          </div>

          {/* Right Side - Form */}
          <div className="p-8 md:p-12">
            <div className=" mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-6">
                Fill out the form below and we&apos;ll get back to you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    className={`w-full border-2 p-4 md:p-3 rounded-md focus:outline-none transition-colors duration-200 ${
                      errors.name
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-red-500"
                    }`}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={formData.name}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className={`w-full border-2 p-4 md:p-3 rounded-md focus:outline-none transition-colors duration-200 ${
                      errors.email
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-red-500"
                    }`}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={formData.email}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Mobile No <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    placeholder="Enter your 10-digit mobile number"
                    className={`w-full border-2 p-4 md:p-3 rounded-md focus:outline-none transition-colors duration-200 ${
                      errors.contact
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-red-500"
                    }`}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={formData.contact}
                    maxLength="10"
                    pattern="[0-9]{10}"
                    inputMode="numeric"
                  />
                  {errors.contact && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="loanNumber"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Loan Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="loanNumber"
                    name="loanNumber"
                    placeholder="Enter your loan number"
                    className={`w-full border-2 p-4 md:p-3 rounded-md focus:outline-none transition-colors duration-200 ${
                      errors.loanNumber
                        ? "border-red-500 focus:border-red-600"
                        : "border-gray-200 focus:border-red-500"
                    }`}
                    onChange={(e) => {
                      // Convert input to uppercase and update form state
                      const uppercaseValue = e.target.value.toUpperCase();
                      setFormData({ ...formData, loanNumber: uppercaseValue });
                    }}
                    onBlur={handleBlur}
                    value={formData.loanNumber}
                    maxLength="15"
                  />

                  {errors.loanNumber && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.loanNumber}
                    </p>
                  )}
                </div>

                <DocumentUploadField
                  label="Supporting Documents"
                  name="supportingDocuments"
                  formData={formData}
                  openUploadModal={openUploadModal}
                  handleFileChange={handleFileChange}
                />

                <div>
                  <label
                    htmlFor="concernType"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nature of your Concern{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <div className="pl-4">
                    <div className="flex items-center space-x-2 mt-3">
                      <input
                        type="radio"
                        name="concernType"
                        value="Loan Related"
                        id="loan"
                        checked={formData.concernType === "Loan Related"}
                        onChange={handleChange}
                      />
                      <label
                        htmlFor="loan"
                        className="text-sm font-medium text-gray-700"
                      >
                        Loan Related
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 mt-3">
                      <input
                        type="radio"
                        name="concernType"
                        value="Service Related"
                        id="service"
                        checked={formData.concernType === "Service Related"}
                        onChange={handleChange}
                      />
                      <label
                        htmlFor="service"
                        className="text-sm font-medium text-gray-700"
                      >
                        Service Related
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 mt-3">
                      <input
                        type="radio"
                        name="concernType"
                        value="Documents Related"
                        id="documents"
                        checked={formData.concernType === "Documents Related"}
                        onChange={handleChange}
                      />
                      <label
                        htmlFor="documents"
                        className="text-sm font-medium text-gray-700"
                      >
                        Documents Related
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 mt-3">
                      <input
                        type="radio"
                        name="concernType"
                        value="Other"
                        id="other"
                        checked={formData.concernType === "Other"}
                        onChange={handleChange}
                      />
                      <label
                        htmlFor="other"
                        className="text-sm font-medium text-gray-700"
                      >
                        Other
                      </label>
                    </div>
                  </div>
                  {errors.concernType && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.concernType}
                    </p>
                  )}
                </div>

                {/* Loan Related Sub-questions */}
                {formData.concernType === "Loan Related" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Loan Related - Please select from below{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="pl-4 space-y-3">
                      {[
                        {
                          value: "Submission of EMI Payment",
                          label: "Submission of EMI Payment",
                        },
                        {
                          value: "Submission of Loan Foreclosure",
                          label: "Submission of Loan Foreclosure",
                        },
                        { value: "TDS Refund", label: "TDS Refund" },
                        {
                          value: "NACH/ECS Activation",
                          label: "NACH/ECS Activation",
                        },
                        {
                          value: "CIC Reporting Rectification",
                          label: "CIC Reporting Rectification",
                        },
                        {
                          value: "Excess EMI Refund",
                          label: "Excess EMI Refund",
                        },
                        {
                          value: "Insurance Policy Surrender Refund",
                          label: "Insurance Policy Surrender Refund",
                        },
                        { value: "Other", label: "Other" },
                      ].map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            name="loanRelatedType"
                            value={option.value}
                            id={`loan_${option.value}`}
                            checked={formData.loanRelatedType === option.value}
                            onChange={handleChange}
                          />
                          <label
                            htmlFor={`loan_${option.value}`}
                            className="text-sm font-medium text-gray-700"
                          >
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                    {errors.subCategory &&
                      formData.concernType === "Loan Related" && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {errors.subCategory}
                        </p>
                      )}
                  </div>
                )}

                {/* Document Related Sub-questions */}
                {formData.concernType === "Documents Related" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Document Related - Please select from below{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="pl-4 space-y-3">
                      {[
                        {
                          value: "Statement of Account",
                          label: "Statement of Account",
                        },
                        {
                          value: "Repayment Schedule",
                          label: "Repayment Schedule",
                        },
                        {
                          value: "Loan Foreclosure Letter",
                          label: "Loan Foreclosure Letter",
                        },
                        {
                          value: "Loan Closure Letter",
                          label: "Loan Closure Letter",
                        },
                        { value: "NOC/NDC", label: "NOC/NDC" },
                        {
                          value: "Copy of Insurance Policy",
                          label: "Copy of Insurance Policy",
                        },
                        { value: "Other", label: "Other" },
                      ].map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            name="documentRelatedType"
                            value={option.value}
                            id={`doc_${option.value}`}
                            checked={
                              formData.documentRelatedType === option.value
                            }
                            onChange={handleChange}
                          />
                          <label
                            htmlFor={`doc_${option.value}`}
                            className="text-sm font-medium text-gray-700"
                          >
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                    {errors.subCategory &&
                      formData.concernType === "Documents Related" && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {errors.subCategory}
                        </p>
                      )}
                  </div>
                )}

                {/* Service Related Sub-questions */}
                {formData.concernType === "Service Related" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Service Related - Please select from below{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="pl-4 space-y-3">
                      {[
                        {
                          value: "Delay in Service at Branch",
                          label: "Delay in Service at Branch",
                        },
                        {
                          value: "Misbehavior by Employee",
                          label: "Misbehavior by Employee",
                        },
                        {
                          value: "Miscommunication by Employee",
                          label: "Miscommunication by Employee",
                        },
                        {
                          value: "Rectification in CIC Reporting",
                          label: "Rectification in CIC Reporting",
                        },
                        { value: "Other", label: "Other" },
                      ].map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            name="serviceRelatedType"
                            value={option.value}
                            id={`service_${option.value}`}
                            checked={
                              formData.serviceRelatedType === option.value
                            }
                            onChange={handleChange}
                          />
                          <label
                            htmlFor={`service_${option.value}`}
                            className="text-sm font-medium text-gray-700"
                          >
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                    {errors.subCategory &&
                      formData.concernType === "Service Related" && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {errors.subCategory}
                        </p>
                      )}
                  </div>
                )}

                {/* Show message field only when "Other" is selected */}
                {(formData.concernType === "Other" ||
                  formData.loanRelatedType === "Other" ||
                  formData.documentRelatedType === "Other" ||
                  formData.serviceRelatedType === "Other") && (
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Please write your query in Detail{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Please describe your query, request, or complaint in detail (minimum 10 characters)"
                      className={`w-full border-2 p-4 rounded-md h-32 focus:outline-none transition-colors duration-200 resize-none ${
                        errors.message
                          ? "border-red-500 focus:border-red-600"
                          : "border-gray-200 focus:border-red-500"
                      }`}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={formData.message}
                      maxLength="500"
                    ></textarea>
                    <div className="flex justify-between items-center mt-1">
                      {errors.message ? (
                        <p className="text-red-500 text-sm flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {errors.message}
                        </p>
                      ) : (
                        <div></div>
                      )}
                      <span className="text-sm text-gray-500">
                        {formData.message.length}/500
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full p-4 md:p-3 rounded-md font-semibold text-lg shadow-lg transition-all duration-200 tracking-wide ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 hover:shadow-xl transform hover:-translate-y-0.5"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </div>
                  ) : (
                    "Submit Request"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadModal}
        onRequestClose={() => setShowUploadModal(false)}
        style={uploadModalStyles}
      >
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-medium text-center">
            Upload {currentDocument?.replace(/_/g, " ")}
          </h3>
          <div className="flex flex-col space-y-3">
            <label className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer">
              <input
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={(e) =>
                  handleFileChange({
                    target: {
                      name: currentDocument,
                      files: e.target.files,
                    },
                  })
                }
              />
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              <span>Upload File</span>
            </label>
            <button
              onClick={handleCameraClick}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Take Photo</span>
            </button>
          </div>
          <button
            onClick={() => setShowUploadModal(false)}
            className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </Modal>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg w-[90%] max-w-md">
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full rounded-lg"
              />
              <button
                onClick={handleCameraClose}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="mt-4 flex justify-center space-x-4">
              <button
                onClick={handleCapturePhoto}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-full transition-colors duration-200 flex items-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Capture Photo</span>
              </button>
              <button
                onClick={handleCameraClose}
                className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-full transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
