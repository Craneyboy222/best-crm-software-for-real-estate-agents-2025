import React, { useState } from 'react';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const [error, setError] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      onUpload(files);
    } else {
      setError('File upload failed.');
    }
  };

  return (
    <div className={className} aria-label="File Upload">
      <input type="file" onChange={handleFileChange} />
      {error && <div role="alert" className="text-red-500">{error}</div>}
    </div>
  );
};

export default FileUpload;