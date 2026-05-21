import { useState } from "react";

import api from "../services/api";

import {
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import confetti from "canvas-confetti";

import {
  User,
  Mail,
  Lock,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

function Register() {

  const navigate =
    useNavigate();

  /* =========================
     STATES
  ========================= */

  const [
    fullName,
    setFullName
  ] = useState("");

  const [
    email,
    setEmail
  ] = useState("");

  const [
    password,
    setPassword
  ] = useState("");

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

    /* FULL NAME */

    if (!fullName.trim()) {

      newErrors.fullName =
        "Full name is required";

    }

    else if (
      fullName.trim().length < 3
    ) {

      newErrors.fullName =
        "Minimum 3 characters required";

    }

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
     REGISTER
  ========================= */

  const handleRegister =
    async (e) => {

      e.preventDefault();

      if (!validateForm())
        return;

      try {

        setLoading(true);

        await api.post(

          "/auth/register",

          {
            full_name:
              fullName,

            email,

            password
          }

        );

        /* SUCCESS */

        toast.success(

          "Registration Successful 🎉",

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

          particleCount: 180,

          spread: 120,

          origin: {
            y: 0.1
          }

        });

        /* RESET */

        setFullName("");
        setEmail("");
        setPassword("");

        setErrors({});

        /* REDIRECT */

        setTimeout(() => {

          navigate("/login");

        }, 2000);

      }

      catch (error) {

        console.log(error);

        const message =

          error?.response?.data
            ?.message ||

          "Registration Failed";

        toast.error(

          message,

          {
            duration: 3000,

            style: {

              background:
                "#dc2626",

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

    "w-full rounded-2xl border bg-slate-50 pl-11 pr-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-100";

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

              Create Account

            </h1>

            <p className="mt-2 text-sm text-slate-500">

              Register to continue shopping

            </p>

          </div>

        </div>

        {/* FORM */}

        <form
          onSubmit={
            handleRegister
          }
          className="px-6 sm:px-8 py-7"
        >

          {/* FULL NAME */}

          <div className="mb-5">

            <label className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-700">

              Full Name

              <span className="text-red-500">
                *
              </span>

            </label>

            <div className="relative">

              <User
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Enter your full name"
                value={
                  fullName
                }
                onChange={(e) => {

                  setFullName(
                    e.target.value
                  );

                  setErrors({

                    ...errors,

                    fullName:
                      ""

                  });

                }}
                className={`${inputClass} ${

                  errors.fullName

                    ? "border-red-400 focus:ring-red-100"

                    : "border-slate-200 focus:border-green-500"

                }`}
              />

            </div>

            {errors.fullName && (

              <p className="mt-2 text-[11px] font-medium text-red-500">

                {
                  errors.fullName
                }

              </p>

            )}

          </div>

          {/* EMAIL */}

          <div className="mb-5">

            <label className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-700">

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
                value={
                  email
                }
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

          <div className="mb-6">

            <label className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-700">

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
                type="password"
                placeholder="Create password"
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

          {/* BUTTON */}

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
              ? "Creating Account..."
              : "Register"}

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

              Already have an
              account?

              <span
                onClick={() =>
                  navigate(
                    "/login"
                  )
                }
                className="ml-1 cursor-pointer font-semibold text-green-700 hover:underline"
              >

                Login

              </span>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Register;