import React from "react";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-10 text-center max-w-md w-full">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to Home Page
        </h1>

        <p className="text-gray-600 mb-6">
          This is a simple homepage designed using React and TailwindCSS.
        </p>

        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
          Get Started
        </button>

      </div>
    </div>
  );
}

export default Home;