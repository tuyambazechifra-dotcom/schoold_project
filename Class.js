import React from "react";

function Class() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Class Registration Form
        </h1>

        <form className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Level
            </label>
            <input
              type="number"
              placeholder="Enter Level"
              required
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Department
            </label>
            <input
              type="text"
              placeholder="Enter Department"
              required
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Save
          </button>

        </form>

      </div>
    </div>
  );
}

export default Class;