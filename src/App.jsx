import { useState } from "react";
import "./App.css";
import { Link } from "react-router";

function App() {
  return (
    <div className="page-container">
      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent  p-3.5 mb-4">
          Welcome to Socially
        </h1>
        <p className="text-gray-600 mb-6 max-w-md">
          Connect with people, share your moments, and discover new stories.
        </p>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="border border-blue-500 text-blue-500 px-6 py-2 rounded-lg hover:bg-blue-50 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default App;
