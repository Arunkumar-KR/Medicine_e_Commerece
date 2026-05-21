import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import {
  PackageCheck,
  BadgeIndianRupee,
  CalendarDays,
  ChevronRight,
  Download,
  ArrowLeft,
  PillBottle,
  ChevronUp
} from "lucide-react";

function OrderDetails() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [orderItems, setOrderItems] =
    useState([]);
    const [showScrollTop, setShowScrollTop] =
  useState(false);

  /* =========================
     FETCH
  ========================= */

  useEffect(() => {
    fetchOrderDetails();
  }, []);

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
     GET ORDER
  ========================= */

  const fetchOrderDetails =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(
            `/orders/${id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        setOrderItems(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     DOWNLOAD INVOICE
  ========================= */

  const downloadInvoice =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(
            `/orders/invoice/${order.order_id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              },

              responseType:
                "blob"
            }
          );

        const url =
          window.URL.createObjectURL(
            new Blob([
              response.data
            ])
          );

        const link =
          document.createElement(
            "a"
          );

        link.href = url;

        link.setAttribute(
          "download",
          `invoice-${order.order_id}.pdf`
        );

        document.body.appendChild(
          link
        );

        link.click();

        link.remove();
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     LOADING
  ========================= */

  if (
    orderItems.length === 0
  ) {
    return (
      <div className="min-h-screen bg-slate-100">
        <Navbar />

        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-5">
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Loading Order...
            </h2>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  const order =
    orderItems[0];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button
              onClick={() =>
                navigate(
                  "/my-orders"
                )
              }
              className="text-[11px] sm:text-xs font-semibold text-green-700 hover:text-green-800 transition"
            >
              My Orders
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              Order #
              {order.order_id}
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

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Order Details
              </h1>

              <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                Medicines and payment details
              </p>
            </div>

            {/* STATUS */}

            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-semibold border ${
                  order.payment_status ===
                  "success"
                    ? "bg-green-100 text-green-700 border-green-200"
                    : "bg-yellow-100 text-yellow-700 border-yellow-200"
                }`}
              >
                {
                  order.payment_status
                }
              </span>

              <span className="px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-semibold border border-green-200 bg-green-50 text-green-700 capitalize">
                {order.order_status.replaceAll(
                  "_",
                  " "
                )}
              </span>
            </div>
          </div>
        </section>

        {/* SUMMARY */}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {/* AMOUNT */}

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                <BadgeIndianRupee
                  size={18}
                  className="text-green-700"
                />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 mb-1">
                  Total Amount
                </p>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  ₹
                  {
                    order.total_amount
                  }
                </h2>
              </div>
            </div>
          </div>

          {/* DATE */}

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                <CalendarDays
                  size={18}
                  className="text-green-700"
                />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 mb-1">
                  Ordered Date
                </p>

                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  {new Date(
                    order.created_at
                  ).toLocaleDateString()}
                </h2>
              </div>
            </div>
          </div>

          {/* ITEMS */}

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                <PackageCheck
                  size={18}
                  className="text-green-700"
                />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 mb-1">
                  Total Items
                </p>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {
                    orderItems.length
                  }
                </h2>
              </div>
            </div>
          </div>
        </section>

        {/* DOWNLOAD */}

        <div className="flex justify-end mb-4">
          <button
            onClick={
              downloadInvoice
            }
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200"
          >
            <Download size={14} />
            Download Invoice
          </button>
        </div>

        {/* TABLE */}

        <section className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          {/* HEADER */}

          <div className="px-4 py-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Ordered Medicines
            </h2>
          </div>

          {/* MOBILE CARD VIEW */}

          <div className="block md:hidden divide-y divide-slate-100">
            {orderItems.map(
              (
                item,
                index
              ) => (
                <div
                  key={index}
                  className="p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                        <PillBottle className="w-4 h-4 text-green-700" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {
                            item.medicine_name
                          }
                        </h3>

                        <p className="text-[11px] text-slate-500 mt-1">
                          Qty:
                          {" "}
                          {
                            item.quantity
                          }
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[11px] text-slate-500">
                        ₹
                        {
                          item.price
                        }
                      </p>

                      <h2 className="text-sm font-bold text-green-700 mt-1">
                        ₹
                        {
                          item.subtotal
                        }
                      </h2>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Medicine
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Quantity
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Price
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Subtotal
                  </th>
                </tr>
              </thead>

              <tbody>
                {orderItems.map(
                  (
                    item,
                    index
                  ) => (
                    <tr
                      key={index}
                      className="border-b border-slate-100 hover:bg-slate-50 transition"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                            <PillBottle className="w-4 h-4 text-green-700" />
                          </div>

                          <h3 className="text-sm font-semibold text-slate-800">
                            {
                              item.medicine_name
                            }
                          </h3>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-center text-sm font-semibold text-slate-700">
                        {
                          item.quantity
                        }
                      </td>

                      <td className="px-5 py-4 text-center text-sm font-semibold text-slate-700">
                        ₹
                        {
                          item.price
                        }
                      </td>

                      <td className="px-5 py-4 text-right text-sm font-bold text-green-700">
                        ₹
                        {
                          item.subtotal
                        }
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>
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

export default OrderDetails;