import React from "react";

function Report() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Student Daily Details Report
        </h1>

        <p className="text-gray-600 text-center mb-6">
          This section shows the daily report of student activities and records.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="bg-blue-50 p-4 rounded-xl shadow-sm">
            <h2 className="font-semibold text-blue-700">Total Students</h2>
            <p className="text-2xl font-bold text-gray-800">120</p>
          </div>

          <div className="bg-green-50 p-4 rounded-xl shadow-sm">
            <h2 className="font-semibold text-green-700">Present Today</h2>
            <p className="text-2xl font-bold text-gray-800">110</p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-xl shadow-sm">
            <h2 className="font-semibold text-yellow-700">Absent</h2>
            <p className="text-2xl font-bold text-gray-800">10</p>
          </div>

          <div className="bg-purple-50 p-4 rounded-xl shadow-sm">
            <h2 className="font-semibold text-purple-700">Attendance %</h2>
            <p className="text-2xl font-bold text-gray-800">91.6%</p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Report;