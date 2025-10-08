import React from "react";
import { Link, Links, Outlet } from "react-router";

export default function Navbar() {
    const isLogged = false;
  return (
    <div>
      <div className="w-3/4 m-auto flex justify-between items-center p-2.5">
        <div>
          <Link
            to="/"
            className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
          >
            Socially
          </Link>
        </div>
        <div className="flex flex-row gap-8">
            <Link className="nav-link">Feed</Link>
            {isLogged ? <Link className="nav-link">Profile</Link> : <Link className="nav-link">Login</Link>}
            {isLogged ? <Link className="nav-link">Notifications</Link> : <Link className="nav-link">Register</Link>}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
