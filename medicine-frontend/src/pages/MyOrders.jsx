import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import {
  PackageCheck,
  CalendarDays,
  BadgeIndianRupee,
  MapPin,
  ChevronRight,
  Truck,
  ArrowLeft,
  ShieldCheck,
  Circle,
  CheckCheck,
  ChevronUp,
   Clock3
} from "lucide-react";

function MyOrders() {
  const [orders, setOrders] =
    useState([]);

  const navigate =
    useNavigate();
 const [showScrollTop, setShowScrollTop] =
  useState(false);
  /* =========================
     FETCH ORDERS
  ========================= */

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(
            "/orders/my-orders",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        setOrders(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

    /* =========================
   SCROLL TOP
========================= */

useEffect(() => {

  const handleScroll = () => {

    setShowScrollTop(
      window.scrollY > 350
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
     TRACKING STEPS
  ========================= */

  const trackingSteps = [
    {
      key: "pending",
      label: "Placed"
    },
    {
      key: "confirmed",
      label: "Confirmed"
    },
    {
      key: "shipped",
      label: "Shipped"
    },
    {
      key: "out_for_delivery",
      label: "Out"
    },
    {
      key: "delivered",
      label: "Delivered"
    }
  ];

  const getStepIndex = (
    status
  ) => {
    return trackingSteps.findIndex(
      (step) =>
        step.key === status
    );
  };

  /* =========================
     STATUS COLORS
  ========================= */

  const getStatusColor = (
    status
  ) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-700 border-green-200";

      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";

      case "out_for_delivery":
        return "bg-green-50 text-green-700 border-green-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button
              onClick={() =>
                navigate(
                  "/medicines"
                )
              }
              className="text-[11px] sm:text-xs font-semibold text-green-700 hover:text-green-800 transition"
            >
              Medicines
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              My Orders
            </span>
          </div>

          <button
            onClick={() =>
              navigate(-1)
            }
            className="flex items-center justify-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white px-3 py-2 text-[11px] sm:text-xs font-semibold transition-all duration-200"
          >
            <ArrowLeft size={13} />
            Back
          </button>
        </div>

        {/* TOP */}

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* LEFT */}

            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5 text-green-700" />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                  My Orders
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Real-time medicine
                  tracking
                </p>
              </div>
            </div>

            {/* RIGHT */}

            <div className="flex items-center gap-2 flex-wrap">
              <div className="rounded-2xl border border-green-200 bg-green-50 px-3 py-2">
                <p className="text-[10px] text-green-700">
                  Orders
                </p>

                <h2 className="text-lg font-bold text-green-700 leading-none mt-1">
                  {orders.length}
                </h2>
              </div>

              <div className="hidden md:flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">
                <ShieldCheck
                  size={12}
                />
                Secure
              </div>
            </div>
          </div>
        </section>

        {/* EMPTY */}

        {orders.length === 0 ? (
          <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-10 text-center">
            <div className="w-14 h-14 rounded-full border border-green-200 bg-green-50 flex items-center justify-center mx-auto mb-4">
              <PackageCheck className="w-6 h-6 text-green-700" />
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-1">
              No Orders Found
            </h2>

            <p className="text-sm text-slate-500">
              Orders will appear
              here
            </p>
          </section>
        ) : (
          <div className="space-y-3">
            {orders.map(
              (order) => {
                const currentStep =
                  getStepIndex(
                    order.order_status
                  );

                return (
                  <section
                    key={order.id}
                    onClick={() =>
                      navigate(
                        `/orders/${order.id}`
                      )
                    }
                    className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                  >
                    {/* TOP */}

                    <div className="p-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        {/* LEFT */}

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <h2 className="text-base sm:text-lg font-bold text-slate-900">
                              Order #
                              {order.id}
                            </h2>

                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] sm:text-[11px] font-semibold capitalize ${getStatusColor(
                                order.order_status
                              )}`}
                            >
                              <div
                                className={`w-1.5 h-1.5 rounded-full ${
                                  order.order_status ===
                                  "cancelled"
                                    ? "bg-red-600"
                                    : "bg-green-600"
                                }`}
                              />

                              {order.order_status.replaceAll(
                                "_",
                                " "
                              )}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-[11px] text-slate-500">
                            <div className="flex items-center gap-1">
                              <CalendarDays
                                size={12}
                              />

                              {new Date(
                                order.created_at
                              ).toLocaleDateString()}
                            </div>

                            <div className="flex items-center gap-1">
                              <MapPin
                                size={12}
                              />

                              {order.city}
                            </div>
                          </div>
                        </div>

                        {/* RIGHT */}

                        <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3">
                          <div>
                            <p className="text-[10px] text-slate-500 mb-1">
                              Total
                            </p>

                            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-none">
                              ₹
                              {
                                order.total_amount
                              }
                            </h2>
                          </div>

                          <div
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[10px] sm:text-[11px] font-semibold ${
                              order.payment_status ===
                              "success"
                                ? "bg-green-100 text-green-700 border-green-200"
                                : "bg-yellow-100 text-yellow-700 border-yellow-200"
                            }`}
                          >
                            {order.payment_status ===
                            "success" ? (
                              <CheckCheck
                                size={12}
                              />
                            ) : (
                              <Clock3
                                size={12}
                              />
                            )}

                            {
                              order.payment_status
                            }
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* TRACKING */}

                    {order.order_status !==
                      "cancelled" && (
                      <div className="px-3 sm:px-4 pb-4 overflow-hidden">
                        {/* TITLE */}

                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div>
                            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                              Live Tracking
                            </h3>

                            <p className="text-[10px] text-slate-500 mt-0.5">
                              Shipment updates
                            </p>
                          </div>

                          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-medium text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-xl">
                            <ShieldCheck
                              size={11}
                            />
                            Active
                          </div>
                        </div>

                        {/* TRACK */}

                        <div className="relative">
                          {/* LINE */}

                          <div className="absolute top-[13px] left-[22px] right-[22px] h-[2px] bg-slate-200 rounded-full"></div>

                          {/* ACTIVE LINE */}

                          <div
                            className="absolute top-[13px] left-[22px] h-[2px] bg-green-600 rounded-full transition-all duration-700"
                            style={{
                              width: `${
                                currentStep <=
                                0
                                  ? 0
                                  : (currentStep /
                                      4) *
                                    100
                              }%`
                            }}
                          />

                          {/* STEPS */}

                          <div className="relative flex justify-between">
                            {trackingSteps.map(
                              (
                                step,
                                index
                              ) => {
                                const completed =
                                  index <
                                  currentStep;

                                const active =
                                  index ===
                                  currentStep;

                                return (
                                  <div
                                    key={
                                      step.key
                                    }
                                    className="flex flex-col items-center relative z-10 flex-1"
                                  >
                                    {/* GLOW */}

                                    {active && (
                                      <div className="absolute top-[-4px] w-8 h-8 rounded-full bg-green-400/25 blur-md"></div>
                                    )}

                                    {/* STEP */}

                                    <div
                                      className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                                        completed
                                          ? "bg-green-600 border-green-600 text-white"
                                          : active
                                          ? "bg-white border-green-600 text-green-700"
                                          : "bg-white border-slate-300 text-slate-400"
                                      }`}
                                    >
                                      {completed ? (
                                        <CheckCheck className="w-3.5 h-3.5" />
                                      ) : active ? (
                                        <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-700" />
                                      ) : (
                                        <Circle className="w-2 h-2 fill-current" />
                                      )}
                                    </div>

                                    {/* LABEL */}

                                    <p
                                      className={`mt-2 text-[9px] sm:text-[10px] font-semibold text-center leading-tight px-1 ${
                                        completed ||
                                        active
                                          ? "text-green-700"
                                          : "text-slate-400"
                                      }`}
                                    >
                                      {
                                        step.label
                                      }
                                    </p>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* BOTTOM */}

                    <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3 flex-wrap">
                      {/* LEFT */}

                      <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-[11px] text-slate-600">
                        <div className="flex items-center gap-1">
                          <BadgeIndianRupee
                            size={12}
                            className="text-green-700"
                          />

                          ₹
                          {
                            order.total_amount
                          }
                        </div>

                        <div className="flex items-center gap-1">
                          <MapPin
                            size={12}
                            className="text-green-700"
                          />

                          {
                            order.phone_number
                          }
                        </div>
                      </div>

                      {/* BUTTON */}

                      <button className="rounded-xl border border-green-200 bg-green-50 hover:bg-green-100 text-green-700 px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold transition-all duration-200">
                        View Details
                      </button>
                    </div>
                  </section>
                );
              }
            )}
          </div>
        )}
      </main>
      {/* SCROLL TO TOP */}

{showScrollTop && (

  <button
    onClick={scrollToTop}
    className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200 transition-all duration-300 hover:scale-105"
  >

    <ChevronUp className="w-5 h-5" />

  </button>

)}

      <Footer />
    </div>
  );
}

export default MyOrders;