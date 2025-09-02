import React, { useState, useRef } from "react";
import { Info } from "lucide-react";
import BuyARModal from "../BuyARModal";
import FileItem from "../FileItem";

// Step 2: File Upload Component
const StepTwo = ({
  files,
  removeFile,
  desiredLimit,
  setDesiredLimit,
  buyAmount,
  setBuyAmount,
}) => {
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [uploadAnyway, setUploadAnyway] = useState(false);
  const fileInputRef = useRef(null);

  return (
    <>
      <div className="max-w-4xl mx-auto ">
        {/* Left Panel - Configuration */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Desired Limit
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Enter a Desired Upload Limit
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Base limit
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={desiredLimit.min}
                        onChange={(e) =>
                          setDesiredLimit({
                            ...desiredLimit,
                            min: parseFloat(e.target.value) || 0,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="minimum e.g 3.6"
                        step="0.1"
                      />
                      <Info className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Max limit
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={desiredLimit.max}
                        onChange={(e) =>
                          setDesiredLimit({
                            ...desiredLimit,
                            max: parseFloat(e.target.value) || 0,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Maximum e.g 4.0"
                        step="0.1"
                      />
                      <Info className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">
                  Out of Tokens?
                  <button
                    onClick={() => setShowBuyModal(true)}
                    className="text-purple-600 hover:text-purple-700 ml-1 underline cursor-pointer">
                    Buy More here
                  </button>
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  {/* Toggle Switch */}
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      onChange={() => setUploadAnyway(!uploadAnyway)}
                    />
                    <div
                      className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                    dark:bg-gray-700 peer-checked:after:translate-x-full 
                    rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white 
                    after:content-[''] after:absolute after:top-[2px] after:start-[2px] 
                    after:bg-white after:border-gray-300 after:border after:rounded-full 
                    after:h-5 after:w-5 after:transition-all dark:border-gray-600 
                    peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
                  </label>

                  {/* Text Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">
                      Upload it anyway?
                    </h3>
                    <p className="text-sm text-gray-500">
                      Upload files at our best current rate
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-gray-600 mb-2">
                    Our Rate
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      disabled={!uploadAnyway}
                      value="3.6"
                      className="w-full px-3 py-2 border disabled:cursor-not-allowed border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="minimum e.g 3.6"
                      step="0.1"
                      readOnly
                    />
                    <Info className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={!uploadAnyway}
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 disabled:bg-purple-400 disabled:text-gray-200 disabled:cursor-not-allowed">
                  Upload Files
                </button>

                <p className="text-xs text-gray-400 mt-2 text-center">
                  Please make sure to fast/upload for free! service 7 days if
                  desired rate limit is not reached, so we will delete the files
                  after that.
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Files
              </h2>
              {files.map((file) => (
                <FileItem
                  key={file.id}
                  file={file}
                  onRemove={removeFile}
                  isUploading={false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <BuyARModal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        amount={buyAmount}
        setAmount={setBuyAmount}
      />
    </>
  );
};

export default StepTwo;
