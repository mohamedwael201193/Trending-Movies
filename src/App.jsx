import { useState } from "react";
import {  RouterProvider, createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home";
import SignUp from "./pages/SignUp/SignUp";
import SginIn from "./pages/Login/Login";
import NotFound from "./component/NotFound/NotFound";

function App() {
  const [theme, setTheme] = useState("light");
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  const routers = createBrowserRouter([{
    path: "/",
    element: <Home toggleTheme={toggleTheme} />,
  },
  {path: "/login", element: <SginIn toggleTheme={toggleTheme} />},
  {path: "/signup", element: <SignUp toggleTheme={toggleTheme} />},
  {path: "*", element: <NotFound />}

])
  return (
    <div className={`${theme === "dark" ? "dark" : ""} h-screen`}>
    <RouterProvider router={routers}/>
    </div>
  );
}

export default App;
