import { useEffect, useState } from "react";

import {
  useNavigate,
  useLocation
} from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";

import {
  MapPin,
  Phone,
  CreditCard,
  Landmark,
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  ChevronUp
} from "lucide-react";

function Checkout() {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  const totalPrice =
    location.state?.totalAmount ||
    0;

  /* =========================
     STATES
  ========================= */

  const [showScrollTop, setShowScrollTop] =
    useState(false);

  const [formData, setFormData] =
    useState({
      delivery_address: "",
      city: "",
      pincode: "",
      phone_number: "",
      payment_method:
        "CARD"
    });

  /* =========================
     SCROLL TOP
  ========================= */

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(
        window.scrollY > 300
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  /* =========================
     COMMON INPUT STYLE
  ========================= */

  const inputClass =
    "w-full border border-slate-200 rounded-2xl px-3 py-2.5 text-[11px] sm:text-xs bg-white focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-200";

  /* =========================
     HANDLE CHANGE
  ========================= */

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  /* =========================
     HANDLE PAYMENT
  ========================= */

  const handlePayment =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        /* =========================
           CREATE ORDER
        ========================= */

        const orderResponse =
          await api.post(
            "/orders/create",
            formData,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const createdOrderId =
          orderResponse.data
            .order_id;

        /* =========================
           CREATE RAZORPAY ORDER
        ========================= */

        const response =
          await api.post(
            "/payment/create-order",
            {
              amount:
                totalPrice
            },
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const order =
          response.data;

        /* =========================
           RAZORPAY OPTIONS
        ========================= */

        const options = {
          key: "rzp_test_SrDIdaxUm7rgOZ",

          amount:
            order.amount,

          currency:
            order.currency,

          name: "MediCare+",

          description:
            "Medicine Purchase",

          image:
            "https://cdn-icons-png.flaticon.com/512/4320/4320337.png",

          order_id:
            order.id,

          /* =========================
             PAYMENT SUCCESS
          ========================= */

          handler:
            async function (
              response
            ) {
              try {
                const verifyResponse =
                  await api.post(
                    "/payment/verify-payment",
                    {
                      razorpay_order_id:
                        response.razorpay_order_id,

                      razorpay_payment_id:
                        response.razorpay_payment_id,

                      razorpay_signature:
                        response.razorpay_signature,

                      order_id:
                        createdOrderId
                    },
                    {
                      headers: {
                        Authorization: `Bearer ${token}`
                      }
                    }
                  );

                if (
                  verifyResponse
                    .data
                    .success
                ) {
                  toast.success(
                    "Payment Successful 🎉",
                    {
                      duration: 3000,

                      position:
                        "top-center",

                      style: {
                        background:
                          "#16a34a",

                        color:
                          "#fff",

                        borderRadius:
                          "14px"
                      }
                    }
                  );

                  confetti({
                    particleCount: 150,
                    spread: 90,
                    origin: {
                      y: 0.1
                    }
                  });

                  setTimeout(
                    () => {
                      navigate(
                        "/medicines"
                      );
                    },
                    1500
                  );
                }
              } catch (error) {
                console.log(
                  error
                );

                toast.error(
                  "Payment Verification Failed",
                  {
                    position:
                      "top-center"
                  }
                );
              }
            },

          /* =========================
             PREFILL
          ========================= */

          prefill: {
            name:
              localStorage.getItem(
                "full_name"
              ) || "User",

            email:
              localStorage.getItem(
                "email"
              ) ||
              "user@gmail.com",

            contact:
              formData.phone_number ||
              "9876543210"
          },

          notes: {
            address:
              formData.delivery_address
          },

          theme: {
            color:
              "#16a34a"
          },

          /* =========================
             MODAL DISMISS
          ========================= */

          modal: {
            ondismiss:
              function () {
                toast.error(
                  "Payment Cancelled",
                  {
                    position:
                      "top-center"
                  }
                );
              }
          }
        };

        const razorpay =
          new window.Razorpay(
            options
          );

        /* =========================
           PAYMENT FAILED
        ========================= */

        razorpay.on(
          "payment.failed",
          function (
            response
          ) {
            console.log(
              response.error
            );

            toast.error(
              "Payment Failed",
              {
                position:
                  "top-center"
              }
            );
          }
        );

        razorpay.open();
      } catch (error) {
        console.log(error);

        toast.error(
          "Something went wrong",
          {
            position:
              "top-center"
          }
        );
      }
    };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button
              onClick={() =>
                navigate("/cart")
              }
              className="text-[11px] sm:text-xs font-semibold text-green-700 hover:text-green-800 transition"
            >
              Cart
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              Checkout
            </span>
          </div>

          <button
            onClick={() =>
              navigate(-1)
            }
            className="flex items-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white px-3 py-2 text-[11px] sm:text-xs font-semibold transition-all duration-200"
          >
            <ArrowLeft size={13} />
            Back
          </button>
        </div>

        {/* HEADER */}

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4 mb-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* LEFT */}

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-green-700" />
              </div>

              <div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                  Secure Checkout
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Complete payment securely
                </p>
              </div>
            </div>

            {/* BADGE */}

            <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-[10px] sm:text-xs font-semibold text-green-700 flex items-center gap-1.5 w-fit">
              <ShieldCheck size={12} />
              Encrypted Payment
            </div>
          </div>
        </section>

        {/* GRID */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* FORM */}

          <section className="xl:col-span-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* HEADER */}

            <div className="px-4 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Delivery Information
              </h2>

              <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                Enter delivery details carefully
              </p>
            </div>

            {/* FORM */}

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ADDRESS */}

              <div className="md:col-span-2">
                <label className="block text-[11px] sm:text-xs font-semibold text-slate-700 mb-2">
                  Delivery Address
                </label>

                <div className="relative">
                  <MapPin
                    size={15}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <textarea
                    rows="3"
                    name="delivery_address"
                    value={
                      formData.delivery_address
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter delivery address"
                    className={`${inputClass} pl-10 resize-none`}
                  />
                </div>
              </div>

              {/* CITY */}

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold text-slate-700 mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={
                    formData.city
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter city"
                  className={
                    inputClass
                  }
                />
              </div>

              {/* PINCODE */}

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold text-slate-700 mb-2">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={
                    formData.pincode
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter pincode"
                  className={
                    inputClass
                  }
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="phone_number"
                    value={
                      formData.phone_number
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter phone number"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              {/* PAYMENT */}

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold text-slate-700 mb-2">
                  Payment Method
                </label>

                <div className="relative">
                  <CreditCard
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="payment_method"
                    value={
                      formData.payment_method
                    }
                    onChange={
                      handleChange
                    }
                    className={`${inputClass} pl-10`}
                  >
                    <option value="CARD">
                      Credit / Debit Card
                    </option>

                    <option value="UPI">
                      UPI Payment
                    </option>

                    <option value="COD">
                      Cash On Delivery
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* SUMMARY */}

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm h-fit">
            {/* HEADER */}

            <div className="px-4 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Order Summary
              </h2>

              <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                Review before payment
              </p>
            </div>

            {/* CONTENT */}

            <div className="p-4">
              <div className="space-y-4">
                {/* DELIVERY */}

                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs text-slate-500">
                    Delivery
                  </span>

                  <span className="text-sm font-semibold text-green-700">
                    Free
                  </span>
                </div>

                {/* TOTAL */}

                <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-900">
                    Total Amount
                  </span>

                  <span className="text-2xl sm:text-3xl font-bold text-green-700 break-words text-right">
                    ₹
                    {totalPrice.toFixed(
                      2
                    )}
                  </span>
                </div>
              </div>

              {/* BUTTON */}

              <button
                type="button"
                onClick={
                  handlePayment
                }
                className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl text-sm font-semibold transition-all duration-200 shadow-lg shadow-green-500/20 hover:scale-[1.01]"
              >
                Place Order
              </button>

              {/* FOOTER */}

              <div className="flex items-center justify-center gap-1.5 mt-4 text-[11px] sm:text-xs text-slate-500">
                <Landmark
                  size={13}
                />

                Secure Checkout
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* SCROLL TO TOP */}

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200 transition-all duration-300 hover:scale-105"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      <Footer />
    </div>
  );
}

export default Checkout;