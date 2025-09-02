import React, { useState, useRef } from "react";
import { Upload, X, FileText, DollarSign, Info } from "lucide-react";
import BuyARModal from "../BuyARModal";
import FileItem from "../FileItem";

// Step 2: File Upload Component
const StepOne = ({
  files,
  setFiles,
  removeFile,
  buyAmount,
  setBuyAmount,
  goToStepTwo,
}) => {
  const [showBuyModal, setShowBuyModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);

    selectedFiles.forEach((file, index) => {
      const newFile = {
        id: Date.now() + index,
        name: file.name,
        size: `${Math.round(file.size / 1024)} KB`,
        status: "uploading",
        price: file.size > 500000 ? Math.random() * 0.05 + 0.01 : 0,
        progress: 0,
      };

      // Add file to files state immediately with uploading status
      setFiles((prevFiles) => [...prevFiles, newFile]);

      // Simulate upload progress
      const interval = setInterval(() => {
        setFiles((prevFiles) =>
          prevFiles.map((f) => {
            if (f.id === newFile.id && f.progress < 100) {
              const newProgress = f.progress + 10;
              return {
                ...f,
                progress: newProgress,
                status: newProgress >= 100 ? "completed" : "uploading",
              };
            }
            return f;
          })
        );
      }, 200);

      // Clear interval when upload completes
      setTimeout(() => {
        clearInterval(interval);
      }, 2000);
    });
  };

  const totalPrice = files.reduce((sum, file) => sum + (file.price || 0), 0);

  return (
    <>
      <div className="max-w-xl mx-auto">
        {/* Right Panel - Files */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {/* <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Files</h2>
          </div> */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Upload Files
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Select and upload files of your choice
          </p>

          {/* File Upload Area */}
          <div
            className="border-2 border-dashed border-gray-200 rounded-xl p-8 mb-6 text-center hover:border-purple-300 transition-colors duration-200 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              Choose a file or drag & drop it here
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              JPEG, PNG, PDF, and MP4 formats, up to 50MB
            </p>
            <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Browse File
            </button>
          </div>
          {/* Uploaded Files */}
          <div className="space-y-3 mb-6">
            {files.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                onRemove={removeFile}
                isUploading={file.status === "uploading"}
              />
            ))}
          </div>

          {/* Set Target Upload Price */}
          <button
            onClick={() => goToStepTwo()}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 mb-2">
            Set Target Upload Price
          </button>
          <p className="text-center text-purple-600 text-sm">
            ${totalPrice.toFixed(2)} ~ Approx Total
          </p>
        </div>
      </div>

      <BuyARModal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        amount={buyAmount}
        setAmount={setBuyAmount}
      />

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".jpeg,.jpg,.png,.pdf,.mp4"
        onChange={handleFileUpload}
        className="hidden"
      />
    </>
  );
};

export default StepOne;
