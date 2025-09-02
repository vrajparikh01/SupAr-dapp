import React, { useState, useRef } from "react";
import { Upload, X, FileText, DollarSign, Info } from "lucide-react";

// Buy AR Modal Component
const BuyARModal = ({ isOpen, onClose, amount, setAmount }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-brightness-50 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-green-400 rounded"></div>
            <span className="text-sm text-gray-600">Daily Driver</span>
            <span className="text-xs text-gray-500">0x3Cd...bF32x</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">Buy AR</h2>

        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">
            Enter Amount
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Amount eg. 3.6"
              step="0.1"
            />
            <DollarSign className="absolute right-3 top-3.5 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
          Buy on Onramp
        </button>
      </div>
    </div>
  );
};

export default BuyARModal;
