import React, { useState, useRef } from "react";
import { Upload, X, FileText, DollarSign, Info } from "lucide-react";
import { NavLink } from "react-router";

const Header = () => (
  <div className="flex justify-between items-center mb-8">
    <NavLink to="/" end>
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-full opacity-80"></div>
        </div>
        <span className="text-xl font-bold text-gray-800">
          Sup<span className="text-purple-600">AR</span>
        </span>
      </div>
    </NavLink>
    <div className="flex items-center space-x-2 text-sm text-gray-600">
      <div className="w-4 h-4 bg-green-400 rounded"></div>
      <span>Daily Driver</span>
      <span className="text-xs">0x3Cd...bF32x</span>
    </div>
  </div>
);

export default Header;
