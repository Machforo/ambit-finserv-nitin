import React, { useState } from 'react';
import styles from './index.module.scss';
import { GrGallery } from 'react-icons/gr';

const ImagePicker = ({
  id,
  onSelect = () => {},
  labelStyle = {},
  title = '',
  containerStyle = {},
  defaultImage = '',
}) => {
  const [preview, setPreview] = useState(defaultImage || '');
  const [error, setError] = useState('');

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const fileSize = file?.size;
    const fileSizeInMB = (fileSize / (1024 * 1024)).toFixed(2);
    if (fileSizeInMB > '2') {
      setError('File size must be less than 2mb');
      return;
    }

    if (file) {
      onSelect(file);
      setError('');
      setPreview(URL.createObjectURL(file));
    }
  };

  const getImage = () => {
    if (preview) {
      return <img className="w-full h-full" src={preview} alt="gallery" />;
    } else {
      return <GrGallery size={30} />;
    }
  };

  return (
    <div style={containerStyle} className={styles.imagePickerContainer}>
      <input
        className={styles.imageInput}
        type="file"
        onChange={handleImageChange}
        id={id}
      />
      <label htmlFor={id} style={labelStyle} className={styles.imageLabel}>
        {getImage()}
        {!preview && (
          <p style={{ color: 'grey', marginTop: 20 }} className="subHeading">
            {title}
          </p>
        )}

        {error && (
          <p style={{ color: '#eb4d4b', marginTop: 20 }} className="text">
            {error}
          </p>
        )}
      </label>
    </div>
  );
};

export default ImagePicker;
