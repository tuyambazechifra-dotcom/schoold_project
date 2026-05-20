import { useState } from "react";
import Login_Form from "./Login_Form";
import Create_account from "./Create_account";
import Dashboard from "./Dashboard";

function App() {
  const [page, showpage] = useState("Login_Form");

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <div className="flex justify-between items-center bg-blue-600 text-white px-6 py-4 shadow-md">

        <h1 className="text-xl font-bold">My System</h1>

        <div className="flex gap-4">

          {page !== "Dashboard" && (
            <>
              <button
                onClick={() => showpage("Login_Form")}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Login
              </button>

              <button
                onClick={() => showpage("Create_account")}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Create Account
              </button>
            </>
          )}

          {page === "Dashboard" && (
            <button
              onClick={() => showpage("Login_Form")}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}

        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="p-6">

        {page === "Login_Form" && (
          <Login_Form showpage={showpage} />
        )}

        {page === "Create_account" && (
          <Create_account showpage={showpage} />
        )}

        {page === "Dashboard" && (
          <Dashboard showpage={showpage} />
        )}

      </div>
    </div>
  );
}

export default App;