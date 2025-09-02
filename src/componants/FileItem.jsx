import React, { useState, useRef } from "react";
import { Upload, X, FileText, DollarSign, Info, Trash } from "lucide-react";

// File Item Component
const FileItem = ({ file, onRemove, isUploading = false }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-3">
    <div className="flex items-center space-x-3 flex-1">
      <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
        <FileText className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-800">{file.name}</p>
        <p className="text-xs text-gray-500 mb-1">{file.size}</p>

        {isUploading ? (
          <>
            <div className="w-full bg-gray-200 rounded-full h-1 mb-1">
              <div
                className="bg-purple-500 h-1 rounded-full transition-all duration-300"
                style={{ width: `${file.progress || 0}%` }}></div>
            </div>
            <p className="text-xs text-blue-600">Uploading...</p>
          </>
        ) : (
          <div className="flex items-center space-x-2">
            <span className="text-xs text-green-600 flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
              Completed
            </span>
          </div>
        )}

        {file.price !== undefined &&
          (file.price > 0 ? (
            <p className="text-xs text-gray-600">
              ${file.price.toFixed(2)} ~ Approx
            </p>
          ) : (
            <p className="text-xs text-green-600">Free - Less than 500 KB</p>
          ))}
      </div>
    </div>
    <button
      onClick={() => onRemove(file.id)}
      className="p-1 hover:bg-gray-200 rounded transition-colors duration-200">
      {isUploading ? (
        <X className="w-4 h-4 text-gray-500" />
      ) : (
        <Trash className="w-4 h-4 text-gray-500" />
      )}
    </button>
  </div>
);

export default FileItem;
