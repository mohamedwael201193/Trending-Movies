import React from "react";
import { NavLink } from "react-router-dom";
import SignUp from './../../pages/SignUp/SignUp';

function Navbar({ toggleTheme }) {
  return (
    <>
      <nav className="bg-white text-black shadow-2xl dark:bg-gray-800 dark:text-white">
        <div className="container flex items-center justify-between py-[25px]">
          <h1 className="text-2xl font-bold">ROUTE</h1>

          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 lg:hidden">
            <path d="M5.625 3.75a2.625 2.625 0 1 0 0 5.25h12.75a2.625 2.625 0 0 0 0-5.25H5.625ZM3.75 11.25a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75ZM3 15.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75ZM3.75 18.75a.75.75 0 0 0 0 1.5h16.5a.75.75 0 0 0 0-1.5H3.75Z" />
          </svg>

          <ul className="lg:flex hidden gap-14 text-md">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `before:w-full hover:before:absolute before:left-0 before:-bottom-1 relative before:transition-[width] before:duration-300 before:h-0.5 before:bg-blue-200 transition-colors duration-300 ${
                    isActive ? "text-blue-600 before:absolute" : "hover:text-blue-600"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `before:w-0 hover:before:w-full before:absolute before:left-0 before:-bottom-1 relative before:transition-[width] before:duration-300 before:h-0.5 before:bg-blue-200 transition-colors duration-300 ${
                    isActive ? "text-blue-600 before:w-full" : "hover:text-blue-600"
                  }`
                }
              >
                SignUp
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `before:w-0 hover:before:w-full before:absolute before:left-0 before:-bottom-1 relative before:transition-[width] before:duration-300 before:h-0.5 before:bg-blue-200 transition-colors duration-300 ${
                    isActive ? "text-blue-600 before:w-full" : "hover:text-blue-600"
                  }`
                }
              >
                login
              </NavLink>
            </li>
       
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6 cursor-pointer"
                onClick={toggleTheme}
              >
                <path
                  fillRule="evenodd"
                  d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z"
                  clipRule="evenodd"
                />
              </svg>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;