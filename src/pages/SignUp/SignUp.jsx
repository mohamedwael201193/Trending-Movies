import { useFormik } from "formik";
import Navbar from "../../component/Navbar/Navbar";
import * as yup from "yup";

function SignUp({ toggleTheme }) {
  // Regular expressions for validation
  const regexName = /^[a-zA-Z ]{2,30}$/;
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  // Yup validation schema
  const Schema = yup.object({
    name: yup
      .string()
      .required("Name is required")
      .matches(
        regexName,
        "Name must be 2-30 characters long and contain only letters and spaces"
      ),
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
    confirmPassword: yup
      .string()
      .required("Confirm Password is required")
      .oneOf([yup.ref("password"), null], "Passwords must match"),
  });

  // Function to handle form submission
  function submitHandler(values) {
    // This function can be used to handle form submission, e.g., sending data to an API
    console.log("Form submitted successfully!", { values });
  }

  // Formik setup
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Schema,
    onSubmit: submitHandler,
  });

  return (
    <div className=" dark:bg-gray-900 text-black dark:text-white">
      <Navbar toggleTheme={toggleTheme } />
      <div className="container flex flex-col items-center min-h-screen  ">
        <div className="title flex gap-2 mt-12 text-4xl font-bold">
          <h1>Signup </h1>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-10"
          >
            <path
              fillRule="evenodd"
              d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <form
          className="w-full text-center space-y-5 mt-5"
          onSubmit={formik.handleSubmit}
        >
          <div className="name">
            <input
              type="text"
              className="form-input placeholder-gray-900 dark:placeholder-gray-200 "
              placeholder="Your name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.name && formik.touched.name ? (
              <p className="text-red-700 ">*{formik.errors.name}</p>
            ) : (
              ""
            )}
          </div>

          <div className="email">
            <input
              type="email"
              className="form-input placeholder-gray-900 dark:placeholder-gray-200"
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
              className="form-input placeholder-gray-900 dark:placeholder-gray-200"
              placeholder="New password"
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
          <div className="confirm-password">
            <input
              type="password"
              className="form-input placeholder-gray-900 dark:placeholder-gray-200"
              placeholder="confirm password"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.confirmPassword && formik.touched.confirmPassword ? (
              <p className="text-red-700 ">*{formik.errors.confirmPassword}</p>
            ) : (
              ""
            )}
          </div>
          <button className="btn" type="submit">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
