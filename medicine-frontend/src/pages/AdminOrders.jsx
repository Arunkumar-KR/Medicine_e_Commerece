import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  PackageCheck,
  Search,
  ShoppingBag,
  Clock3,
  CircleDollarSign,
  Truck,
  ChevronRight,
  ArrowLeft,
  CheckCheck,
  ChevronUp
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";

const AdminOrders = () => {
  const navigate =
    useNavigate();

  /* =========================
     STATES
  ========================= */

  const [orders, setOrders] =
    useState([]);

  const [
    filteredOrders,
    setFilteredOrders
  ] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  /* =========================
     COMMON
  ========================= */

  const token =
    localStorage.getItem(
      "token"
    );

  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const [showScrollTop, setShowScrollTop] =
  useState(false);

  /* =========================
     FETCH ORDERS
  ========================= */

  const fetchOrders =
    async () => {
      try {
        const response =
          await api.get(
            "/orders/all-orders",
            authHeaders
          );

        setOrders(
          response.data
        );

        setFilteredOrders(
          response.data
        );
      } catch (error) {
        console.log(error);

        toast.error(
          "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

  /* =========================
     UPDATE STATUS
  ========================= */

  const updateStatus =
    async (id, status) => {
      try {
        await api.put(
          `/orders/update-status/${id}`,
          {
            order_status:
              status
          },
          authHeaders
        );

        toast.success(
          "Order Updated"
        );

        const updatedOrders =
          orders.map(
            (order) =>
              order.id === id
                ? {
                    ...order,
                    order_status:
                      status
                  }
                : order
          );

        setOrders(
          updatedOrders
        );

        setFilteredOrders(
          updatedOrders
        );
      } catch (error) {
        console.log(error);

        toast.error(
          "Update Failed"
        );
      }
    };

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    fetchOrders();
  }, []);

  /* =========================
     SEARCH FILTER
  ========================= */

  useEffect(() => {
    const filtered =
      orders.filter(
        (order) =>
          order.full_name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          order.email
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          order.id
            ?.toString()
            .includes(search)
      );

    setFilteredOrders(
      filtered
    );
  }, [search, orders]);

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
     PAYMENT STATUS
  ========================= */

  const getPaymentStatusClass =
    (status) => {
      switch (status) {
        case "success":
          return "bg-green-100 text-green-700 border-green-200";

        case "pending":
          return "bg-yellow-100 text-yellow-700 border-yellow-200";

        case "failed":
          return "bg-red-100 text-red-700 border-red-200";

        default:
          return "bg-slate-100 text-slate-700 border-slate-200";
      }
    };

  /* =========================
     ORDER STATUS
  ========================= */

  const getOrderStatusClass =
    (status) => {
      switch (status) {
        case "delivered":
          return "bg-green-100 text-green-700";

        case "shipped":
          return "bg-green-50 text-green-700";

        case "cancelled":
          return "bg-red-100 text-red-700";

        case "confirmed":
          return "bg-slate-200 text-slate-800";

        case "out_for_delivery":
          return "bg-slate-100 text-slate-700";

        default:
          return "bg-yellow-100 text-yellow-700";
      }
    };

  /* =========================
     STATS
  ========================= */

  const dashboardStats =
    useMemo(() => {
      const totalRevenue =
        filteredOrders.reduce(
          (acc, order) =>
            acc +
            Number(
              order.total_amount ||
                0
            ),
          0
        );

      const deliveredOrders =
        filteredOrders.filter(
          (order) =>
            order.order_status ===
            "delivered"
        ).length;

      const pendingOrders =
        filteredOrders.filter(
          (order) =>
            order.order_status ===
            "pending"
        ).length;

      return [
        {
          title:
            "Orders",
          value:
            filteredOrders.length,
          icon:
            ShoppingBag
        },
        {
          title:
            "Revenue",
          value: `₹${totalRevenue.toFixed(
            0
          )}`,
          icon:
            CircleDollarSign
        },
        {
          title:
            "Pending",
          value:
            pendingOrders,
          icon: Clock3
        },
        {
          title:
            "Delivered",
          value:
            deliveredOrders,
          icon: Truck
        }
      ];
    }, [filteredOrders]);

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100">
        <Navbar />

        <div className="flex items-center justify-center h-[70vh]">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

            <h2 className="text-lg font-bold text-slate-800">
              Loading Orders...
            </h2>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button
              onClick={() =>
                navigate(
                  "/admin-dashboard"
                )
              }
              className="text-[11px] sm:text-xs font-semibold text-green-700 hover:text-green-800 transition"
            >
              Dashboard
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              Orders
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

            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5 text-green-700" />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                  Order Management
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Manage orders professionally
                </p>
              </div>
            </div>

            {/* SEARCH */}

            <div className="relative w-full lg:w-[280px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />

              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(
                  e
                ) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-[11px] sm:text-xs focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-200"
              />
            </div>
          </div>
        </section>

        {/* STATS */}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {dashboardStats.map(
            (card) => {
              const Icon =
                card.icon;

              return (
                <div
                  key={
                    card.title
                  }
                  className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-slate-500 mb-1">
                        {
                          card.title
                        }
                      </p>

                      <h2 className="text-lg sm:text-2xl font-bold text-slate-900 break-words">
                        {
                          card.value
                        }
                      </h2>
                    </div>

                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-green-700" />
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </section>

        {/* TABLE SECTION */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* HEADER */}

          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 flex-wrap">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Orders Overview
              </h2>

              <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                Track and manage customer orders
              </p>
            </div>

            <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700">
              Orders:
              {" "}
              {
                filteredOrders.length
              }
            </div>
          </div>

          {/* MOBILE VIEW */}

          <div className="block lg:hidden divide-y divide-slate-100">
            {filteredOrders.map(
              (order) => (
                <div
                  key={order.id}
                  className="p-4"
                >
                  {/* TOP */}

                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900">
                        Order #
                        {order.id}
                      </h2>

                      <p className="text-[11px] text-slate-500 mt-1 truncate">
                        {
                          order.full_name
                        }
                      </p>

                      <p className="text-[10px] text-slate-400 mt-1 truncate">
                        {
                          order.email
                        }
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[10px] text-slate-500">
                        Amount
                      </p>

                      <h2 className="text-sm font-bold text-green-700 mt-1">
                        ₹
                        {Number(
                          order.total_amount
                        ).toFixed(
                          0
                        )}
                      </h2>
                    </div>
                  </div>

                  {/* STATUS */}

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[10px] font-semibold capitalize ${getPaymentStatusClass(
                        order.payment_status
                      )}`}
                    >
                      {order.payment_status ===
                      "success" ? (
                        <CheckCheck size={11} />
                      ) : (
                        <Clock3 size={11} />
                      )}

                      {
                        order.payment_status
                      }
                    </span>

                    <select
                      value={
                        order.order_status
                      }
                      onChange={(
                        e
                      ) =>
                        updateStatus(
                          order.id,
                          e.target
                            .value
                        )
                      }
                      className={`rounded-xl px-2.5 py-1 text-[10px] font-semibold border-0 outline-none capitalize ${getOrderStatusClass(
                        order.order_status
                      )}`}
                    >
                      <option value="pending">
                        pending
                      </option>

                      <option value="confirmed">
                        confirmed
                      </option>

                      <option value="shipped">
                        shipped
                      </option>

                      <option value="out_for_delivery">
                        out_for_delivery
                      </option>

                      <option value="delivered">
                        delivered
                      </option>

                      <option value="cancelled">
                        cancelled
                      </option>
                    </select>
                  </div>

                  {/* DATE */}

                  <p className="text-[10px] text-slate-500">
                    {new Date(
                      order.created_at
                    ).toLocaleString()}
                  </p>
                </div>
              )
            )}
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  {[
                    "Order",
                    "Customer",
                    "Amount",
                    "Payment",
                    "Status",
                    "Date"
                  ].map(
                    (head) => (
                      <th
                        key={
                          head
                        }
                        className="px-5 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide whitespace-nowrap"
                      >
                        {head}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map(
                  (
                    order,
                    index
                  ) => (
                    <tr
                      key={
                        order.id
                      }
                      className={`border-b border-slate-100 hover:bg-slate-50 transition ${
                        index %
                          2 ===
                        0
                          ? "bg-white"
                          : "bg-slate-50/40"
                      }`}
                    >
                      {/* ORDER */}

                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="font-semibold text-sm text-slate-900">
                          #
                          {
                            order.id
                          }
                        </div>
                      </td>

                      {/* CUSTOMER */}

                      <td className="px-5 py-4 min-w-[220px]">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-800 truncate">
                            {
                              order.full_name
                            }
                          </h3>

                          <p className="text-xs text-slate-500 mt-1 truncate">
                            {
                              order.email
                            }
                          </p>
                        </div>
                      </td>

                      {/* AMOUNT */}

                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-green-700">
                          ₹
                          {Number(
                            order.total_amount
                          ).toFixed(
                            0
                          )}
                        </span>
                      </td>

                      {/* PAYMENT */}

                      <td className="px-5 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold capitalize ${getPaymentStatusClass(
                            order.payment_status
                          )}`}
                        >
                          {order.payment_status ===
                          "success" ? (
                            <CheckCheck size={12} />
                          ) : (
                            <Clock3 size={12} />
                          )}

                          {
                            order.payment_status
                          }
                        </span>
                      </td>

                      {/* STATUS */}

                      <td className="px-5 py-4 whitespace-nowrap">
                        <select
                          value={
                            order.order_status
                          }
                          onChange={(
                            e
                          ) =>
                            updateStatus(
                              order.id,
                              e.target
                                .value
                            )
                          }
                          className={`rounded-xl px-3 py-2 text-xs font-semibold border-0 outline-none capitalize ${getOrderStatusClass(
                            order.order_status
                          )}`}
                        >
                          <option value="pending">
                            pending
                          </option>

                          <option value="confirmed">
                            confirmed
                          </option>

                          <option value="shipped">
                            shipped
                          </option>

                          <option value="out_for_delivery">
                            out_for_delivery
                          </option>

                          <option value="delivered">
                            delivered
                          </option>

                          <option value="cancelled">
                            cancelled
                          </option>
                        </select>
                      </td>

                      {/* DATE */}

                      <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-600">
                        {new Date(
                          order.created_at
                        ).toLocaleString()}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>

          {/* EMPTY */}

          {!filteredOrders.length && (
            <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
              <div className="w-14 h-14 rounded-full border border-green-200 bg-green-50 flex items-center justify-center mb-4">
                <PackageCheck className="w-6 h-6 text-green-700" />
              </div>

              <h2 className="text-lg font-bold text-slate-900">
                No Orders Found
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                No matching orders available
              </p>
            </div>
          )}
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
};

export default AdminOrders;