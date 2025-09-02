import React, { useState } from "react";
import LOGOIcon from "./assets/logo.png";
import { NavLink } from "react-router";

const Home = () => {
  const [activeTab, setActiveTab] = useState("Ticker");
  const [isConnected, setIsConnected] = useState(false);
  const connectWallet = () => {
    setIsConnected(true);
  };

  return (
    <div className="w-full homepage-bg min-h-screen p-4">
      {/* Header */}
      <header className="flex justify-between items-center px-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full opacity-80"></div>
          </div>
          <span className="text-xl font-bold text-gray-800">
            Sup<span className="text-purple-600">AR</span>
          </span>
        </div>

        {/* <nav className="hidden md:flex space-x-8 text-gray-600">
          <a href="#" className="hover:text-purple-600 transition-colors">
            products
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            developers
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            explore
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            contact
          </a>
        </nav> */}

        <div className="flex items-center space-x-4">
          {/* <button className="text-purple-600 hover:text-purple-700 transition-colors">
            Login
          </button> */}
          {isConnected && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-4 h-4 bg-green-400 rounded"></div>
              <span>Daily Driver</span>
              <span className="text-xs">0x3Cd...bF32x</span>
            </div>
          )}
          {!isConnected && (
            <button
              onClick={() => connectWallet()}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col lg:flex-row items-center justify-between px-6 py-12 max-w-7xl mx-auto mt-10">
        {/* Left Side - Hero Content */}
        <div className="lg:w-1/2 space-y-6 lg:pr-12">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-gray-800">Store Forever,</span>
            <br />
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Spend Smarter.
            </span>
          </h1>

          <p className="text-gray-600 text-lg max-w-md">
            Revolutionize your Arweave storage with AI-powered dollar-cost
            averaging that automatically uploads files when AR prices drop...
          </p>

          {isConnected && (
            <NavLink to="/app" end>
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                Upload Files
              </button>
            </NavLink>
          )}

          {!isConnected && (
            <button className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
              Download Wallet
            </button>
          )}
          <div className="flex space-x-6 text-sm text-gray-500">
            <span>• Permanent Storage</span>
            <span>• Files less than 500KB free</span>
            <span>• Easy File Management</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -bottom-60 left-0 w-96 bg-white   rounded-4xl p-5 shadow-xl  border border-white/20">
            <div className="cardone rounded-3xl p-3">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-800">$404.18</div>
                <div className="text-purple-500 text-sm">1,0285 ETH</div>
              </div>

              <div className="flex space-x-2 mb-6">
                <button className="flex-1 bg-purple-500 text-white py-2 rounded-full text-sm font-medium">
                  Buy AR
                </button>
                <button className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-full text-sm font-medium">
                  Sell AR
                </button>
              </div>
              <div className="flex border-b border-gray-200 mb-4">
                {["Ticker", "Upload History"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === tab
                        ? "text-purple-600 border-b-2 border-purple-600"
                        : "text-gray-500"
                    }`}>
                    {tab}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-800">
                    $0.056
                  </span>
                  <span className="text-green-500 text-sm">+2.34%</span>
                </div>

                {/* Simple Chart Visualization */}
                <div className="h-20 flex items-end space-x-1">
                  {[40, 60, 45, 70, 55, 80, 65, 90, 75, 85].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-purple-400 to-purple-200 rounded-t"
                      style={{ height: `${height}%` }}></div>
                  ))}
                </div>
              </div>
              <div className="text-center mt-4">
                <button className="bg-purple-500 hover:bg-purple-600 text-white px-20 py-3 rounded-lg font-medium transition-colors">
                  Wallet
                </button>
              </div>
            </div>
          </div>

          <div className="absolute left-30  bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-white/20 w-80">
            <div className="cardtwo rounded-3xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div className=" bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Blockweave
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-purple-600 font-bold">SupAR</span>
                </div>
              </div>
              <div className="mb-4 text-center rounded-3xl p-3 mt-10 bg-white/70">
                <img
                  src={LOGOIcon}
                  alt="Logo"
                  className="w-32 h-32 mx-auto mb-3 "
                />
                <div className="text-gray-500 text-sm">Welcome to</div>
                <div className="text-xl font-bold text-gray-800">
                  SupAR Wallet
                </div>
                <div className="text-center text-gray-500 text-xs mb-5">
                  Your gateway to the decentralized web
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Wallet Interface */}
        <div className="lg:w-1/3 mt-12 lg:mt-0">
          <div className="relative">
            {/* Main Wallet Card */}

            {/* Floating Elements */}

            {/* Welcome Card */}

            {/* Decorative Elements */}
            {/* <div className="absolute top-1/4 -left-8 w-4 h-16 bg-purple-400 rounded-full opacity-60"></div>
            <div className="absolute bottom-1/4 left-1/4 w-12 h-4 bg-pink-400 rounded-full opacity-60"></div> */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
