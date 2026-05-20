import { useState } from "react";
import Student from "./Student";
import Class from "./Class";
import Home from "./Home";
import Report from "./Report";
import Logout from "./Logout";

function Dashboard({ showpage }) {
  const [p, setpage] = useState("Home");

  const btnStyle = (name) =>
    `px-4 py-2 rounded-lg font-medium transition duration-300 ${
      p === name
        ? "bg-white text-blue-600 shadow"
        : "text-white hover:bg-blue-500"
    }`;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="flex items-center gap-4 bg-blue-600 p-4 shadow-md">

        <button onClick={() => setpage("Home")} className={btnStyle("Home")}>
          Home
        </button>

        <button onClick={() => setpage("Student")} className={btnStyle("Student")}>
          Student
        </button>

        <button onClick={() => setpage("Class")} className={btnStyle("Class")}>
          Class
        </button>

        <button onClick={() => setpage("Report")} className={btnStyle("Report")}>
          View Report
        </button>

        {/* Push logout to right */}
        <div className="ml-auto">
          <Logout showpage={showpage} />
        </div>

      </div>

      {/* Page Content */}
      <div className="p-6">
        {p === "Home" && <Home />}
        {p === "Student" && <Student />}
        {p === "Class" && <Class />}
        {p === "Report" && <Report />}
      </div>

    </div>
  );
}

export default Dashboard;