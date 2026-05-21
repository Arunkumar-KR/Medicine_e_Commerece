import { useState } from "react";

import api from "../services/api";

import toast from "react-hot-toast";

import confetti from "canvas-confetti";

import {
  useNavigate
} from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

function Login() {

  /* =========================
     NAVIGATION
  ========================= */

  const navigate =
    useNavigate();

  /* =========================
     STATES
  ========================= */

  const [
    email,
    setEmail
  ] = useState("");

  const [
    password,
    setPassword
  ] = useState("");

  const [
    showPassword,
    setShowPassword
  ] = useState(false);

  const [
    errors,
    setErrors
  ] = useState({});

  const [
    loading,
    setLoading
  ] = useState(false);

  /* =========================
     VALIDATION
  ========================= */

  const validateForm = () => {

    const newErrors = {};

    /* EMAIL */

    if (!email.trim()) {

      newErrors.email =
        "Email is required";

    }

    else if (

      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )

    ) {

      newErrors.email =
        "Enter a valid email";

    }

    /* PASSWORD */

    if (!password.trim()) {

      newErrors.password =
        "Password is required";

    }

    else if (
      password.length < 6
    ) {

      newErrors.password =
        "Minimum 6 characters required";

    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );

  };

  /* =========================
     LOGIN
  ========================= */

  const handleLogin =
    async (e) => {

      e.preventDefault();

      if (!validateForm())
        return;

      try {

        setLoading(true);

        const response =
          await api.post(

            "/auth/login",

            {
              email,
              password
            }

          );

        /* STORE TOKEN */

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "full_name",
          response.data.user
            .full_name
        );

        localStorage.setItem(
          "role",
          response.data.user
            .role
        );

        /* SUCCESS */

        toast.success(

          "Login Successful 🎉",

          {
            duration: 3000,

            style: {

              background:
                "#16a34a",

              color: "#fff",

              padding:
                "16px",

              borderRadius:
                "16px"

            }
          }

        );

        /* CONFETTI */

        confetti({

          particleCount: 200,

          spread: 90,

          origin: {
            y: 0.1
          }

        });

        /* NAVIGATE */

        navigate(
          "/medicines"
        );

      }

      catch (error) {

        console.log(error);

        const message =

          error?.response?.data
            ?.message ||

          "Invalid credentials, please try again";

        toast.error(

          message,

          {
            duration: 3000,

            style: {

              background:
                "#a31616",

              color: "#fff",

              padding:
                "16px",

              borderRadius:
                "16px"

            }
          }

        );

      }

      finally {

        setLoading(false);

      }

    };

  /* =========================
     INPUT STYLE
  ========================= */

  const inputClass =

    "w-full rounded-2xl border bg-slate-50 pl-11 pr-11 py-3 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-100";

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100 px-4 py-6">

      {/* CARD */}

      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-300/30">

        {/* TOP */}

        <div className="border-b border-slate-100 px-6 sm:px-8 pt-8 pb-7">

          {/* LOGO */}

          <div className="flex flex-col items-center justify-center">

            {/* ICON */}

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900 shadow-lg shadow-slate-900/20">

              <ShieldCheck className="h-8 w-8 text-green-400" />

            </div>

            {/* BRAND */}

            <div className="flex items-center text-3xl font-bold tracking-tight">

              <span className="text-slate-900">
                Medi
              </span>

              <span className="text-green-600">
                Care+
              </span>

            </div>

            {/* SUBTITLE */}

            <p className="mt-2 text-center text-xs text-slate-500">

              Trusted Digital Healthcare Platform

            </p>

          </div>

          {/* TITLE */}

          <div className="mt-7 text-center">

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">

              Welcome Back

            </h1>

            <p className="mt-2 text-sm text-slate-500">

              Login to continue shopping

            </p>

          </div>

        </div>

        {/* FORM */}

        <form
          onSubmit={
            handleLogin
          }
          className="px-6 sm:px-8 py-6"
        >

          {/* EMAIL */}

          <div className="mb-5">

            <label className="flex items-center gap-1 mb-2 text-xs font-semibold text-slate-700">

              Email Address

              <span className="text-red-500">
                *
              </span>

            </label>

            <div className="relative">

              <Mail
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {

                  setEmail(
                    e.target.value
                  );

                  setErrors({

                    ...errors,

                    email: ""

                  });

                }}
                className={`${inputClass} ${

                  errors.email

                    ? "border-red-400 focus:ring-red-100"

                    : "border-slate-200 focus:border-green-500"

                }`}
              />

            </div>

            {errors.email && (

              <p className="mt-2 text-[11px] font-medium text-red-500">

                {
                  errors.email
                }

              </p>

            )}

          </div>

          {/* PASSWORD */}

          <div className="mb-3">

            <label className="flex items-center gap-1 mb-2 text-xs font-semibold text-slate-700">

              Password

              <span className="text-red-500">
                *
              </span>

            </label>

            <div className="relative">

              <Lock
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={
                  password
                }
                onChange={(e) => {

                  setPassword(
                    e.target.value
                  );

                  setErrors({

                    ...errors,

                    password:
                      ""

                  });

                }}
                className={`${inputClass} ${

                  errors.password

                    ? "border-red-400 focus:ring-red-100"

                    : "border-slate-200 focus:border-green-500"

                }`}
              />

              {/* TOGGLE */}

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
              >

                {showPassword ? (

                  <EyeOff
                    size={16}
                  />

                ) : (

                  <Eye
                    size={16}
                  />

                )}

              </button>

            </div>

            {errors.password ? (

              <p className="mt-2 text-[11px] font-medium text-red-500">

                {
                  errors.password
                }

              </p>

            ) : (

              <p className="mt-2 text-[11px] text-slate-500">

                Use minimum 6 characters

              </p>

            )}

          </div>

          {/* FORGOT PASSWORD */}

          <div className="flex justify-end mb-6">

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/forgot-password"
                )
              }
              className="text-xs font-medium text-green-700 hover:text-green-800 transition"
            >

              Forgot Password?

            </button>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all duration-300 ${

              loading

                ? "bg-green-400 cursor-not-allowed text-white"

                : "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/20 hover:scale-[1.01]"

            }`}
          >

            {loading
              ? "Signing In..."
              : "Login"}

            {!loading && (

              <ChevronRight
                size={16}
              />

            )}

          </button>

        </form>

        {/* FOOTER */}

        <div className="px-6 sm:px-8 pb-7">

          <div className="border-t border-slate-100 pt-5">

            <p className="text-center text-sm text-slate-600">

              Don’t have an
              account?

              <span
                onClick={() =>
                  navigate(
                    "/register"
                  )
                }
                className="text-green-700 font-semibold cursor-pointer hover:underline ml-1"
              >

                Register

              </span>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;