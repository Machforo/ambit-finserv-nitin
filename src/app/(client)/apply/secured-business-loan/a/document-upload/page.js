"use client";
import React, { useEffect, useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import VyaparLoanApply from "@/src/assets/images/document-upload/secure-bussiness-loan-web.jpg";
import VyaparLoanApply2 from "@/src/assets/images/document-upload/secure-bussiness-loan.jpg";
import ManImage from "@/src/assets/images/document-upload/man.png";
import "../apply.css";
import apiUrls from "@/src/apis/urls";
import axios from "axios";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";
import { useRouter, useSearchParams } from "next/navigation";
import WhyChooseUs from "@/src/components/WhyChooseUs/WhyChooseUs";
import usePutQuery from "@/src/hooks/putQuery.hook";
import checkImage from "@/src/assets/images/check.png";
import Image from "next/image";
import { FaChevronRight, FaFilePdf, FaImage } from "react-icons/fa";
import usePostQuery from "@/src/hooks/postQuery.hook";
import { MdVerified } from "react-icons/md";
import Link from "next/link";
import SelectionInput from "@/src/components/SelectionInput";
import SecureBusinessLoanBannerMob from "@/src/components/Banner-affiliate/SecureBannerMob";
import BusinessLoanBanner from "@/src/components/Banner-affiliate/SecureBanner";
// import {
//   cloneArrayBuffer,
//   loadPdfWithPasswordHandling,
//   removePdfPasswordAndGetFile,
// } from "@/src/utils/helpers";
// import { PasswordResponses } from "pdfjs-dist";

const DocumentUpload = () => {
  const entityOptions = [
    { value: "proprietorship_firm", label: "Proprietorship Firm" },
    {
      value: "partnership_firm_llp",
      label: "Partnership Firm/Limited Liability Partnership Firm",
    },
    { value: "trust", label: "Trust" },
    {
      value: "company",
      label: "Company",
    },
  ];

  const optionsMap = {
    proprietorship_firm: [
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By The Govt. Authorities",
      },
      {
        value: "Sales And Income Tax Returns",
        label: "Sales And Income Tax Returns",
      },
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
    ],
    trust: [
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
      { value: "Trust Deed", label: "Trust Deed" },
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By The Govt. Authorities",
      },
    ],
    partnership_firm_llp: [
      {
        value: "License Issued By The Govt. Authorities",
        label: "License Issued By Govt. Authorities",
      },
      { value: "Partnership Deed", label: "Partnership Deed" },
      {
        value: "Sales And Income Tax Returns",
        label: "Sales And Income Tax Returns",
      },
      { value: "VAT/GST Certificate", label: "VAT/GST Certificate" },
    ],
    company: [
      {
        value: "Certificate Of Incorporation",
        label: "Certificate Of Incorporation",
      },
      {
        value: "Memorandum & Articles Of Association",
        label: "Memorandum & Articles Of Association",
      },
      { value: "Business Pan Card", label: "Business Pan Card" },
    ],
  };

  const [uniqueID, setUniqueID] = useState(null);
  const router = useRouter();
  const [ownershipOptions, setOwnershipOptions] = useState([]);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source") || " ";
  const medium = searchParams.get("utm_medium") || " ";
  const campaign = searchParams.get("utm_campaign") || " ";

  const handleConstitutionChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      constitution: value,
      ownership_proof: "",
    }));
    setOwnershipOptions(optionsMap[value] || []);
  };

  const InputValue = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const constitution = searchParams.get("constitution");
    const ownershipProof = searchParams.get("ownershipProof");

    if (constitution) {
      const options = optionsMap[constitution] || [];
      setOwnershipOptions(options);
      setTimeout(() => {
        setFormData((prev) => ({
          ...prev,
          constitution,
          ownership_proof: options.some((opt) => opt.value === ownershipProof)
            ? ownershipProof
            : "",
        }));
      }, 0);
    }
  }, [searchParams]);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("uniqueIDAffiliate="))
      ?.split("=")[1];

    setUniqueID(cookie);

    // if (!cookie) {
    //   router.push("/affiliate-marketing");
    // }
    if (!cookie) {
      router.push("/apply/secured-business-loan/a");
    }
  }, [router]);

  const [formData, setFormData] = useState({
    Applicant_Aadhar_Card: null,
    CoApplicant_Aadhar_Card: null,
    Applicant_PAN_Card: null,
    CoApplicant_PAN_Card: null,
    oneYear_Bank_Statement: null,
    GST_Returns: null,
    Business_Registration_Document: null,
    Electricity_Bill_Home: null,
    Electricity_Bill_Office: null,
  });

  // const searchParams = useSearchParams();
  const { postQuery, loading, setLoading } = usePostQuery();
  const { putQuery } = usePutQuery();
  const [isOpenModal, setOpenModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);
  // Add state for checkboxes
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedComms, setAgreedComms] = useState(false);
  const [hasCamera, setHasCamera] = useState(false);
  const [pendingBankStatementFile, setPendingBankStatementFile] =
    useState(null);

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: 0,
      width: "800px",
      height: "400px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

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

  const passwordModalStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      padding: "20px",
      width: "350px",
      zIndex: 50,
    },
    overlay: {
      zIndex: 50,
    },
  };

  const handleFileChange = async (e) => {
    const { name, files } = e.target;
    const file = files[0];
    setShowUploadModal(false);
    if (name === "oneYear_Bank_Statement") {
      setPendingBankStatementFile(file);
      setShowPasswordModal(true);
      return;
    }
    // toast.success("File selected successfully!");
    // toast.info("Uploading file...");
    try {
      const base64String = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      });
      const fileType = file.type.startsWith("image/") ? "image" : "document";
      let postData =
        fileType === "image" ? { base64String, fileType } : { base64String };
      if (name === "Business_Registration_Document") {
        postData = {
          ...postData,
          constitution: formData.constitution,
          ownership_proof: formData.ownership_proof,
        };
      }
      const uploadUrl =
        fileType === "image"
          ? apiUrls?.upload?.uploadImage
          : apiUrls?.upload?.uploadDocument;
      await postQuery({
        url: uploadUrl,
        postData,
        onSuccess: (response) => {
          setFormData((prev) => ({
            ...prev,
            [name]: { url: response?.data, _localFile: file }, // store server response and local file for preview
          }));
          // toast.success("File uploaded successfully!");
        },
        onFail: (error) => {
          toast.error(`Failed to upload ${name}. Please try again.`);
        },
      });
    } catch (error) {
      toast.error("An error occurred while uploading. Please try again.");
    }
  };

  // Handle password modal save for bank statement
  const handleBankStatementPasswordSave = async () => {
    if (!formData.password) {
      toast.error("Password is required");
      return;
    }
    if (!pendingBankStatementFile) {
      toast.error("No bank statement file selected.");
      return;
    }
    setShowPasswordModal(false);
    try {
      const file = pendingBankStatementFile;
      const base64String = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      });
      const postData = { base64String, password: formData.password };
      const uploadUrl = apiUrls?.upload?.uploadDocument;
      await postQuery({
        url: uploadUrl,
        postData,
        onSuccess: (response) => {
          setFormData((prev) => ({
            ...prev,
            oneYear_Bank_Statement: { url: response?.data, _localFile: file },
          }));
          setPendingBankStatementFile(null);
        },
        onFail: (error) => {
          toast.error("Failed to upload bank statement. Please try again.");
          setPendingBankStatementFile(null);
        },
      });
    } catch (error) {
      toast.error("An error occurred while uploading. Please try again.");
      setPendingBankStatementFile(null);
    }
  };

  // Update handleSubmit to only send uploaded file references
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreedTerms || !agreedComms) {
      toast.error(
        "Please agree to the Terms and Conditions and Communications."
      );
      return;
    }
    if (uniqueID) {
      setLoading(true);
      try {
        // Prepare uploadedFiles object from formData (use only server response, not local file)
        const uploadedFiles = {
          Applicant_Aadhar_Card: formData.Applicant_Aadhar_Card.url,
          CoApplicant_Aadhar_Card: formData.CoApplicant_Aadhar_Card.url,
          Applicant_PAN_Card: formData.Applicant_PAN_Card.url,
          CoApplicant_PAN_Card: formData.CoApplicant_PAN_Card.url,
          oneYear_Bank_Statement: formData.oneYear_Bank_Statement.url,
          GST_Returns: formData.GST_Returns.url,
          Business_Registration_Document:
            formData.Business_Registration_Document.url,
          Electricity_Bill_Home: formData.Electricity_Bill_Home.url,
          Electricity_Bill_Office: formData.Electricity_Bill_Office.url,
        };
        // Remove _localFile before sending
        Object.keys(uploadedFiles).forEach((key) => {
          if (uploadedFiles[key] && uploadedFiles[key]._localFile) {
            delete uploadedFiles[key]._localFile;
          }
        });
        putQuery({
          url: apiUrls?.affiliateMarketing?.updateAffiliateMarketing,
          putData: {
            uniqueID,
            ...uploadedFiles,
            constitution: formData.constitution,
            ownership_proof: formData.ownership_proof,
            utm_source: source,
            utm_medium: medium,
            utm_campaign: campaign,
          },
          onSuccess: () => {
            localStorage.setItem("thankyou", "form");
            toast.success("Loan Application added successfully");
            document.cookie =
              "uniqueIDAffiliate=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            // router.push("/thank-you");
            // Delay navigation by 3 seconds
            setTimeout(() => {
              router.push("/thank-you?type=secured-business-loan-cmp");
            }, 3000); // 3000ms = 3 seconds
            setLoading(false);
          },
          onFail: (error) => {
            console.error(error);
            toast.error("Submission failed. Please try again.");
            setLoading(false);
          },
        });
      } catch (error) {
        console.error("Error during submission:", error);
        toast.error("An error occurred. Please try again.");
        setLoading(false);
      }
    } else {
      toast.error("Unique ID not found. Please try again.");
    }
  };

  const openUploadModal = async (documentName) => {
    setCurrentDocument(documentName);
    setShowUploadModal(true);
    // Check for camera devices
    if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const hasVideoInput = devices.some(
          (device) => device.kind === "videoinput"
        );
        setHasCamera(hasVideoInput);
      } catch (e) {
        setHasCamera(false);
      }
    } else {
      setHasCamera(false);
    }
  };

  const handleCameraClick = () => {
    setShowUploadModal(false);
    setShowCamera(true);
    navigator.mediaDevices
      .getUserMedia({
        video: {
          facingMode: { exact: "environment" },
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
            toast.error("Could not access camera. Please check permissions.");
          });
      });
  };

  // const handleCapturePhoto = () => {
  //   if (videoRef.current) {
  //     const canvas = document.createElement("canvas");
  //     canvas.width = videoRef.current.videoWidth;
  //     canvas.height = videoRef.current.videoHeight;
  //     canvas.getContext("2d").drawImage(videoRef.current, 0, 0);

  //     canvas.toBlob((blob) => {
  //       const file = new File([blob], `${currentDocument}_${Date.now()}.jpg`, {
  //         type: "image/jpeg",
  //       });
  //       setFormData((prev) => ({
  //         ...prev,
  //         [currentDocument]: file,
  //       }));
  //       setShowCamera(false);
  //       if (cameraStream) {
  //         cameraStream.getTracks().forEach((track) => track.stop());
  //       }
  //       setCameraStream(null);
  //       toast.success("Photo captured successfully!");
  //     }, "image/jpeg");
  //   }
  // };

  const handleCapturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext("2d").drawImage(videoRef.current, 0, 0);

      canvas.toBlob(async (blob) => {
        const file = new File([blob], `${currentDocument}_${Date.now()}.jpg`, {
          type: "image/jpeg",
        });

        // Upload the captured image just like handleFileChange does
        try {
          const base64String = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
          });
          const fileType = "image";
          const postData = { base64String, fileType };
          const uploadUrl = apiUrls?.upload?.uploadImage;
          await postQuery({
            url: uploadUrl,
            postData,
            onSuccess: (response) => {
              setFormData((prev) => ({
                ...prev,
                [currentDocument]: { url: response?.data, _localFile: file },
              }));
              // toast.success("Photo captured and uploaded successfully!");
            },
            onFail: (error) => {
              toast.error("Failed to upload captured photo. Please try again.");
            },
          });
        } catch (error) {
          toast.error("An error occurred while uploading. Please try again.");
        }

        setShowCamera(false);
        if (cameraStream) {
          cameraStream.getTracks().forEach((track) => track.stop());
        }
        setCameraStream(null);
      }, "image/jpeg");
    }
  };

  const DocumentUploadField = ({
    label,
    name,
    formData,
    openUploadModal,
    handleFileChange,
  }) => (
    <div className="relative showHeader">
      <label className="block font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex flex-col space-y-2">
        <button
          type="button"
          onClick={() => openUploadModal(name)}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 w-full"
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
        {formData[name] && formData[name]._localFile && (
          <div className="text-sm text-gray-600 relative flex items-center gap-3 overflow-hidden mx-2">
            {formData[name]._localFile.type.startsWith("image/") ? (
              <Link
                href={URL.createObjectURL(formData[name]._localFile)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-100 transition duration-300 shadow-sm"
                title="Preview Image"
              >
                <FaImage
                  size={30}
                  className="text-gray-700 hover:text-blue-500 transition-transform duration-300 transform hover:scale-110"
                />
              </Link>
            ) : formData[name]._localFile.type === "application/pdf" ? (
              <Link
                href={URL.createObjectURL(formData[name]._localFile)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-100 transition duration-300 shadow-sm"
              >
                <FaFilePdf
                  size={30}
                  className="text-gray-700 hover:text-red-600 transition-transform duration-300 transform hover:scale-110"
                />
              </Link>
            ) : null}
            <span className="absolute right-0 bg-white">
              <Image src={checkImage} alt="check" className="w-5 h-5" />
            </span>
          </div>
        )}
        {/* Only bank statement triggers password modal, all others upload directly */}
        {name === "oneYear_Bank_Statement" ? (
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
            name={name}
            id={`${name}_input`}
          />
        ) : (
          <input
            type="file"
            accept={
              name === "Business_Registration_Document"
                ? ".pdf"
                : ".pdf,.jpg,.jpeg,.png"
            }
            className="hidden"
            onChange={handleFileChange}
            name={name}
            id={`${name}_input`}
          />
        )}
      </div>
    </div>
  );

  const CollapsibleForm = ({ handleFileChange, formData }) => {
    const [activeSection, setActiveSection] = useState("kycDocuments");

    const toggleSection = (section) => {
      setActiveSection((prev) => (prev === section ? null : section));
    };

    const areAllKycFieldsFilled = () => {
      const kycFields = [
        "Applicant_Aadhar_Card",
        "CoApplicant_Aadhar_Card",
        "Applicant_PAN_Card",
        "CoApplicant_PAN_Card",
      ];
      return kycFields.every((field) => formData[field]);
    };

    const areAllFinancialFieldsFilled = () => {
      const financialFields = ["oneYear_Bank_Statement", "GST_Returns"];
      return financialFields.every((field) => formData[field]);
    };

    const areAllBusinessFieldsFilled = () => {
      const businessFields = ["Business_Registration_Document"];
      return businessFields.every((field) => formData[field]);
    };
    const areAllAddressFieldsFilled = () => {
      const addressFields = [
        "Electricity_Bill_Home",
        "Electricity_Bill_Office",
      ];
      return addressFields.every((field) => formData[field]);
    };

    useEffect(() => {
      const kycFields = [
        "Applicant_Aadhar_Card",
        "CoApplicant_Aadhar_Card",
        "Applicant_PAN_Card",
        "CoApplicant_PAN_Card",
      ];
      const financialFields = ["oneYear_Bank_Statement", "GST_Returns"];
      const businessFields = ["Business_Registration_Document"];
      const addressFields = [
        "Electricity_Bill_Home",
        "Electricity_Bill_Office",
      ];

      const areAllFilled = (fields) => fields.every((field) => formData[field]);

      if (!areAllFilled(kycFields)) {
        setActiveSection("kycDocuments");
      } else if (!areAllFilled(financialFields)) {
        setActiveSection("financialDocuments");
      } else if (!areAllFilled(businessFields)) {
        setActiveSection("businessRegistrationProof");
      } else {
        setActiveSection("proofOfAddress");
      }
    }, [formData]);

    return (
      <form className="flex flex-col gap-5 showHeader transition-all duration-150">
        {/* KYC Documents Section */}
        <div>
          <h3
            className="font-semibold text-lg cursor-pointer flex items-center justify-between"
            onClick={() => toggleSection("kycDocuments")}
          >
            <div className="flex items-center gap-3">
              KYC Documents
              {areAllKycFieldsFilled() && <MdVerified color="green" />}
            </div>
            <FaChevronRight
              className={`transition-transform duration-200 ${
                activeSection === "kycDocuments" ? "rotate-90" : "rotate-0"
              }`}
            />
          </h3>
          {activeSection === "kycDocuments" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
              <DocumentUploadField
                label="Applicant – Aadhar Card"
                name="Applicant_Aadhar_Card"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
              <DocumentUploadField
                label="Co-Applicant – Aadhar Card"
                name="CoApplicant_Aadhar_Card"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
              <DocumentUploadField
                label="Applicant – PAN Card"
                name="Applicant_PAN_Card"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
              <DocumentUploadField
                label="Co-Applicant – PAN Card"
                name="CoApplicant_PAN_Card"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
            </div>
          )}
        </div>

        {/* Financial Documents Section */}
        <div>
          <h3
            className="font-semibold text-lg cursor-pointer flex items-center justify-between"
            onClick={() => toggleSection("financialDocuments")}
          >
            <div className="flex items-center gap-3">
              Financial Documents
              {areAllFinancialFieldsFilled() && <MdVerified color="green" />}
            </div>
            <FaChevronRight
              className={`transition-transform duration-200 ${
                activeSection === "financialDocuments"
                  ? "rotate-90"
                  : "rotate-0"
              }`}
            />
          </h3>
          {activeSection === "financialDocuments" && (
            <div className="mt-2 flex flex-col gap-2">
              <DocumentUploadField
                label="12-Month Bank Statement"
                name="oneYear_Bank_Statement"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
              <DocumentUploadField
                label="GST Returns (Last 3 Years)"
                name="GST_Returns"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
            </div>
          )}
        </div>

        {/* Business Registration Proof Section */}
        <div>
          <h3
            className="font-semibold text-lg cursor-pointer flex items-center justify-between"
            onClick={() => toggleSection("businessRegistrationProof")}
          >
            <div className="flex items-center gap-3">
              Business Ownership Document
              {areAllBusinessFieldsFilled() && <MdVerified color="green" />}
            </div>
            <FaChevronRight
              className={`transition-transform duration-200 ${
                activeSection === "businessRegistrationProof"
                  ? "rotate-90"
                  : "rotate-0"
              }`}
            />
          </h3>
          {activeSection === "businessRegistrationProof" && (
            <div className="mt-2">
              <div className="mb-3 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative w-full">
                  <SelectionInput
                    title="Select Constitution"
                    label="Select Constitution"
                    type="select"
                    name="constitution"
                    options={entityOptions}
                    placeholder="Select Constitution"
                    value={formData.constitution}
                    onChange={handleConstitutionChange}
                  />
                </div>
                <div className="relative w-full">
                  <SelectionInput
                    title="Proof Of Business Ownership"
                    label="Proof Of Business Ownership"
                    type="select"
                    name="ownership_proof"
                    options={ownershipOptions}
                    placeholder="Select Ownership Proof"
                    value={formData.ownership_proof}
                    onChange={InputValue}
                  />
                </div>
              </div>
              <DocumentUploadField
                label={formData.ownership_proof}
                name="Business_Registration_Document"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
            </div>
          )}
        </div>

        {/* Proof of Address Section */}
        <div>
          <h3
            className="font-semibold text-lg cursor-pointer flex items-center justify-between"
            onClick={() => toggleSection("proofOfAddress")}
          >
            <div className="flex items-center gap-3">
              Proof of Address
              {areAllAddressFieldsFilled() && <MdVerified color="green" />}
            </div>
            <FaChevronRight
              className={`transition-transform duration-200 ${
                activeSection === "proofOfAddress" ? "rotate-90" : "rotate-0"
              }`}
            />
          </h3>
          {activeSection === "proofOfAddress" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
              <DocumentUploadField
                label="Electricity Bill (Home)"
                name="Electricity_Bill_Home"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
              <DocumentUploadField
                label="Electricity Bill (Shop/Office)"
                name="Electricity_Bill_Office"
                formData={formData}
                openUploadModal={openUploadModal}
                handleFileChange={handleFileChange}
              />
            </div>
          )}
        </div>

        {/* Agreement Section */}
        <div className="relative col-span-1 md:col-span-2">
          <div className="flex items-start md:items-center mt-4 pt-1 md:mt-0 md:mb-2 mb-3">
            <label className="flex items-start md:items-center cursor-pointer w-full">
              <input
                type="checkbox"
                required
                className="w-4 h-4 text-[#f30402] mt-1"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
              />
              <span
                className="md:text-[0.65rem] text-base italic text-center ml-2 select-none"
                onClick={() => {
                  if (!agreedTerms) setAgreedTerms(true);
                }}
              >
                I agree to{" "}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenModal(true);
                    if (!agreedTerms) setAgreedTerms(true);
                  }}
                  className="text-red-500 cursor-pointer hover:text-red-600 underline"
                >
                  Terms and Conditions
                </span>{" "}
                and authorize Ambit Finvest to contact me.
              </span>
            </label>
          </div>
          <div className="flex items-start md:items-center">
            <label className="flex items-start md:items-center cursor-pointer w-full">
              <input
                type="checkbox"
                required
                className="w-4 h-4 text-[#f30402] mt-1"
                checked={agreedComms}
                onChange={(e) => setAgreedComms(e.target.checked)}
              />
              <span
                className="md:text-[0.65rem] text-base italic text-center ml-2 select-none"
                onClick={() => {
                  if (!agreedComms) setAgreedComms(true);
                }}
              >
                I agree to receive communications and authorize Ambit Finvest to
                contact me through RCS, SMS, Mail and Whatsapp.
              </span>
            </label>
          </div>
        </div>
      </form>
    );
  };

  // Helper to check if all required fields are filled and valid for document upload
  const isFormValid = () => {
    // All document fields must be uploaded (i.e., have server response, not just File)
    const requiredFields = [
      "Applicant_Aadhar_Card",
      "CoApplicant_Aadhar_Card",
      "Applicant_PAN_Card",
      "CoApplicant_PAN_Card",
      "oneYear_Bank_Statement",
      "GST_Returns",
      "Business_Registration_Document",
      "Electricity_Bill_Home",
      "Electricity_Bill_Office",
      "constitution",
      "ownership_proof",
    ];
    for (const field of requiredFields) {
      // For file fields, check for either _localFile OR at least one server response key (id or url)
      if (
        [
          "Applicant_Aadhar_Card",
          "CoApplicant_Aadhar_Card",
          "Applicant_PAN_Card",
          "CoApplicant_PAN_Card",
          "oneYear_Bank_Statement",
          "GST_Returns",
          "Business_Registration_Document",
          "Electricity_Bill_Home",
          "Electricity_Bill_Office",
        ].includes(field)
      ) {
        if (
          !formData[field] ||
          (!formData[field]._localFile &&
            !formData[field].id &&
            !formData[field].url)
        ) {
          return false;
        }
      } else {
        // For select fields
        if (!formData[field]) {
          return false;
        }
      }
    }
    // Both checkboxes must be checked
    if (!agreedTerms || !agreedComms) {
      return false;
    }
    return true;
  };

  return (
    <div className="pt-[65px] md:pt-[75px] lg:pt-[60px] ">
      <div className="xl:flex flex-col xl:h-[820px] w-screen relative flex justify-end xl:items-end">
        <div className="absolute top-0 left-0 w-full hidden xl:block h-full z-0">
          {/* <img
            src={VyaparLoanApply.src}
            className="h-full object-cover object-top hidden xl:block w-full"
          /> */}
          <BusinessLoanBanner />
        </div>
        <div className="w-full xl:hidden block h-[350px] md:h-[500px] z-0">
          {/* <img
            src={VyaparLoanApply2.src}
            className="h-full w-full object-cover object-center xl:hidden block"
          /> */}
          <SecureBusinessLoanBannerMob />
        </div>

        <div className="pt-8 md:pt-0 z-10 md:mr-10 w-full xl:max-w-[42%] xl:mb-11">
          <div className="">
            <div className="w-[100%] py-[10px] px-[25px] rounded-[20px] border-solid border-[#ccc] shadow-lg my-[20px] bg-white">
              <h1 className="uppercase text-md font-semibold text-center my-1">
                Secured Business Loan (Vyapar Loan)
              </h1>
              <h2 className="uppercase text-sm font-normal text-[#000] mb-2 whitespace-nowrap text-center">
                <span className="text-[#000] font-normal">
                  Loan Application Form
                </span>
              </h2>

              <div className="">
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-center w-full px-4 py-4">
                    <div className="flex items-center space-x-2 w-full max-w-[80%]">
                      {/* Step 1 - Active */}
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center font-semibold">
                          1
                        </div>
                        <span className="text-gray-700 font-medium whitespace-nowrap">
                          Personal Information
                        </span>
                      </div>

                      {/* Line */}
                      <div className="flex w-full h-0.5 bg-red-300"></div>

                      {/* Step 2 - Inactive */}
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-semibold">
                          2
                        </div>
                        <span className=" text-red-500 font-medium whitespace-nowrap">
                          Upload Document
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="transition-all duration-300 ease-in-out max-h-[2000px] opacity-100 overflow-hidden">
                    <div className="p-6">
                      <CollapsibleForm
                        handleFileChange={handleFileChange}
                        formData={formData}
                      />
                      <div className="flex justify-center pt-4">
                        <button
                          type="submit"
                          onClick={handleSubmit}
                          className={`bg-[#f30402] text-white font-bold py-2 px-10 rounded-full transition-colors duration-200 ${
                            loading || !isFormValid()
                              ? "opacity-50 cursor-not-allowed"
                              : "hover:bg-[#d40302]"
                          }`}
                          disabled={loading || !isFormValid()}
                        >
                          {loading ? (
                            <div className="flex items-center">
                              <svg
                                className="animate-spin h-5 w-5 mr-2 text-white"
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
                                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                ></path>
                              </svg>
                              Submitting...
                            </div>
                          ) : (
                            "Submit"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WhyChooseUs />
      <ToastContainer />

      {/* Terms and Conditions Modal */}
      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className="absolute top-1 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className="text-sm flex flex-col space-y-2 p-4">
          {/* Terms and conditions content */}
        </div>
      </Modal>

      {/* Upload Options Modal */}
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
                accept={
                  currentDocument === "oneYear_Bank_Statement" ||
                  currentDocument === "Business_Registration_Document"
                    ? ".pdf"
                    : ".pdf,.jpg,.jpeg,.png"
                }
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
            {currentDocument !== "oneYear_Bank_Statement" &&
              currentDocument !== "Business_Registration_Document" &&
              hasCamera && (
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
              )}
          </div>
          <button
            onClick={() => setShowUploadModal(false)}
            className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={isOpenModal}
        onRequestClose={() => setOpenModal(false)}
        style={customStyles}
      >
        <button
          className=" absolute top-1 right-0 w-[30px] h-[30px]"
          style={{ color: "black" }}
          onClick={() => setOpenModal(false)}
        >
          <RxCross2 size={24} />
        </button>
        <div className=" text-sm flex flex-col space-y-2 p-4">
          <p>
            By proceeding, I/We hereby confirm that I/We have read, understood,
            accept and hereby agree to abide by all terms and conditions
            including the disclaimer pertaining to the aforementioned loan
            facility which is available in the website of the Company and I/We
            hereby voluntarily accord my Aadhaar consent and also hereby
            authorize the Company and its representatives to contact me/us
            through phone call, SMS, WhatsApp and/or any other mode (this shall
            override any registration by myself/us under DNC/NDNC) and also to
            make any enquires regarding my/our aforementioned application as
            they may consider necessary at their sole discretion. I/We also
            authorize the Company to make any enquiry(ies) with NSDL/Credit
            bureau and/ or any regulatory authority and/ or any such third party
            regarding my/our PAN, Credit history and/ or for any other
            verification(s).
          </p>
          <p>
            I/We have no insolvency proceedings initiated against me/any of us,
            nor have I/We ever been adjudicated as insolvent except for the
            legal proceedings, the particulars whereof are given herein below.
          </p>
          <p>
            I hereby confirm that I am not a Politically Exposed Person in terms
            of applicable regulations prescribed by Reserve Bank of India.
          </p>
          <p>
            I/We confirm that no amount of the Credit Facility shall be used for
            anti-social purposes or for money laundering activities or for any
            purpose other than the purpose for which the Credit Facility is
            sanctioned and that the Company has the right to recall the entire
            amount of the Credit Facility, if the Credit Facility is used for
            any purpose other than as declared by me/us.
          </p>
          <p>
            I/We hereby provide my consent and authorize the Company and/or its
            affiliated partners to download my &#39;Know Your Customer&#39;
            records/information from the Central KYC Registry. I am/We are aware
            that my/our KYC records/information would be downloaded from the
            Central KYC Registry, solely for performing customer due diligence
            on me/us in order to process my/ our loan application. I/We further
            declare that the data/ information on the Central KYC Registry is
            updated and has not been subjected to any change, as on the date of
            making the loan application.
          </p>
          <p>
            I/We hereby also confirm that all the documents submitted and also
            the information furnished to the Company to process my/our loan
            application are true, correct and complete and up to date in all
            respects and I/We have not suppressed and/ or withheld any
            information provided otherwise whether in writing or orally for the
            Credit Facility applied for.
          </p>
          <p>
            I/ We declare that I/ We have not made any payment in cash,
            bearer&#39;s cheques and/ or by any other mode along with or in
            connection with this Application Form to the person collecting
            my/our Application Form. I/ We shall not hold the Company&#39;s
            employees/ representatives/ authorized agents/ service providers
            liable for any such payment made by me/ us to the person collecting
            this Application Form.
          </p>
          <p>
            I/We acknowledge that the Company does not in any manner make any
            representation, promise, statement and/ or endorsement in respect of
            any other product or services, which may be provided by the Company
            and I/ we will not be responsible or liable in any manner whatsoever
            for the same. I/ We understand that the Company is a LENDER,
            registered with the RBI and would be lending in the required Credit
            Facility.
          </p>
          <p>
            I/We hereby also confirm that my/ our consent and declarations as
            provided herein will remain valid and abiding on me/ us even if any
            of the details mentioned herein above (including my/ our e-mail and/
            or mobile number) changes, in which case, I/we shall forthwith
            inform the Company about such change.
          </p>
          <p>
            I/We have no objection to sharing of my name, mobile number, e-mail
            ID, PAN and /or such other information, with the Company and/ or its
            group companies and/ or its agents, representatives for providing
            me/us information on various products, offers and services provided
            by the Company and/ or its group companies through any mode
            (including but not limited to telephone calls, SMS/e-mails, letters
            etc.).
          </p>
          <p>
            I/ We understand that status of this Application Form will be known
            to me/ us within seven working days, on my e-mail ID and/or mobile
            number specified in this Application Form, from the date of
            submission of this Application Form along with all necessary
            documents desired by the Company duly signed by the applicant/
            co-applicant(s) and guarantor(s), as the case may be.
          </p>
          <p>
            I/We hereby agree that the rate of interest is in accordance with
            Interest Rate Policy of the Company.
          </p>
        </div>
      </Modal>

      {/* Password Modal */}
      <Modal
        isOpen={showPasswordModal}
        onRequestClose={() => {
          if (!formData.password) {
            toast.error("Password is required for bank statement");
            return;
          }
          setShowPasswordModal(false);
        }}
        style={passwordModalStyles}
      >
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-medium text-center">
            Enter Bank Statement Password
          </h3>
          <p className="text-sm text-gray-600">
            Please enter the password for your 12-month bank statement PDF.
          </p>
          <input
            type="text"
            className="border border-gray-300 rounded-lg p-2"
            placeholder="Enter password"
            value={formData.password}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
            required
          />
          <div className="flex justify-between space-x-4">
            <button
              onClick={handleBankStatementPasswordSave}
              className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200 flex-1"
            >
              Save Password
            </button>
          </div>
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
                onClick={() => {
                  setShowCamera(false);
                  if (cameraStream) {
                    cameraStream.getTracks().forEach((track) => track.stop());
                  }
                  setCameraStream(null);
                }}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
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
            <div className="mt-4 flex justify-center">
              <button
                onClick={handleCapturePhoto}
                className="bg-[#f30402] text-white py-2 px-6 rounded-full hover:bg-[#d40302] transition-colors duration-200"
              >
                Capture Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;
