import { useState } from "react";

function UploadCard() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div>
      <h2>Upload Your Resume</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      {file && (
        <p>Selected File: {file.name}</p>
      )}

      <button>Analyze Resume</button>
    </div>
  );
}

export default UploadCard;