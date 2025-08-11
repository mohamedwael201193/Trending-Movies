import { useFormik } from "formik";
import * as yup from "yup";
import Navbar from "../../component/Navbar/Navbar";

function Login({ toggleTheme }) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  const Schema = yup.object({
    email: yup
      .string()
      .required("Email is required")
      .matches(regexEmail, "Invalid email format"),
    password: yup
      .string()
      .required("Password is required")
      .matches(
        regexPassword,
        "Password must be at least 8 characters long and contain at least one letter and one number"
      ),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Schema,
    onSubmit: (values) => {
      console.log("Login submitted!", values);
    },
  });

  return (
    <div className=" dark:bg-gray-900 text-black dark:text-white">
      <Navbar toggleTheme={ toggleTheme }/>
      <div className="container flex flex-col items-center min-h-screen">
        <div className="title flex gap-2 mt-12 text-4xl font-bold">
          <h1>Login</h1>
        </div>
        <form
          className="w-full text-center space-y-5 mt-5"
          onSubmit={formik.handleSubmit}
        >
          <div className="email">
            <input
              type="email"
              className="form-input placeholder-gray-900 dark:placeholder-gray-200 "
              placeholder="Your Email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.email && formik.touched.email ? (
              <p className="text-red-700 ">*{formik.errors.email}</p>
            ) : (
              ""
            )}
          </div>
          <div className="password">
            <input
              type="password"
              className="form-input placeholder-gray-900 dark:placeholder-gray-200 "
              placeholder="Password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.password && formik.touched.password ? (
              <p className="text-red-700 ">*{formik.errors.password}</p>
            ) : (
              ""
            )}
          </div>
          <button className="btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;