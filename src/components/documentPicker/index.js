import React, { useState, useEffect } from "react";
import styles from "./index.module.scss";
import { AiOutlineFilePdf } from "react-icons/ai";

const PDFPicker = ({
  id,
  onSelect = () => {},
  labelStyle = {},
  title = "",
  containerStyle = {},
  defaultPDF = "",
}) => {
  const [preview, setPreview] = useState(defaultPDF);
  const [error, setError] = useState("");

  useEffect(() => {
    setPreview(defaultPDF);
  }, [defaultPDF]);

  const handlePDFChange = (event) => {
    const file = event.target.files[0];
    const fileType = file?.type;
    if (fileType !== "application/pdf") {
      setError("Please select a PDF file");
      return;
    }

    if (file) {
      onSelect(file);
      setError("");
      setPreview(URL.createObjectURL(file));
    }
  };

  const getPDFIcon = () => {
    if (preview) {
      return (
        <embed
          className={styles.pdfPreview}
          src={preview}
          type="application/pdf"
        />
      );
    } else {
      return null;
    }
  };

  return (
    <div style={containerStyle} className={styles.pdfPickerContainer}>
      <input
        className={styles.pdfInput}
        type="file"
        accept=".pdf"
        onChange={handlePDFChange}
        id={id}
      />
      <label htmlFor={id} style={labelStyle} className={styles.pdfLabel}>
        {getPDFIcon()}
        {!preview && (
          <p
            style={{ color: "grey", marginTop: 0 }}
            className={styles.subHeading}
          >
            {title}
          </p>
        )}

        {error && (
          <p
            style={{ color: "#eb4d4b", marginTop: 20 }}
            className={styles.text}
          >
            {error}
          </p>
        )}
      </label>
    </div>
  );
};

export default PDFPicker;
