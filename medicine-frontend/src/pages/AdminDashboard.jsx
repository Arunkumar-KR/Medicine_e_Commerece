import {
  useEffect,
  useState,
  useMemo
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  Pencil,
  Trash2,
  ArrowLeft,
  ChevronRight,
  Pill,
  Users,
  IndianRupee,
  PackageCheck,
  AlertTriangle,
  ShieldCheck,
  ChevronUp,
  Search
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";

function AdminDashboard() {
  const navigate =
    useNavigate();

  /* =========================
     STATES
  ========================= */

  const [medicines, setMedicines] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [
    medicine_name,
    setMedicineName
  ] = useState("");

  const [
    description,
    setDescription
  ] = useState("");

  const [category, setCategory] =
    useState("");

  const [
    manufacturer,
    setManufacturer
  ] = useState("");

  const [
    stock_quantity,
    setStockQuantity
  ] = useState("");

  const [price, setPrice] =
    useState("");

  const [
    expiry_date,
    setExpiryDate
  ] = useState("");

  const [editId, setEditId] =
    useState(null);

  const [stats, setStats] =
    useState({
      totalRevenue: 0,
      totalOrders: 0,
      totalMedicines: 0,
      lowStock: 0
    });
    const [showScrollTop, setShowScrollTop] =
  useState(false);
  const [
  medicineSearch,
  setMedicineSearch
] = useState("");

const [
  userSearch,
  setUserSearch
] = useState("");

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    fetchMedicines();
    fetchUsers();
    fetchDashboard();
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

  /* =========================
     TOASTS
  ========================= */

  const successToast = (
    message
  ) => {
    toast.success(message, {
      duration: 3000,

      style: {
        background:
          "#16a34a",

        color: "#fff",

        borderRadius:
          "14px"
      }
    });
  };

  const errorToast = (
    message
  ) => {
    toast.error(message, {
      duration: 3000,

      style: {
        background:
          "#dc2626",

        color: "#fff",

        borderRadius:
          "14px"
      }
    });
  };

  /* =========================
     FETCH API
  ========================= */

  const fetchMedicines =
    async () => {
      try {
        const response =
          await api.get(
            "/medicines",
            authHeaders
          );

        setMedicines(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const fetchUsers =
    async () => {
      try {
        const response =
          await api.get(
            "/auth/users",
            authHeaders
          );

        setUsers(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const fetchDashboard =
    async () => {
      try {
        const response =
          await api.get(
            "/admin/dashboard",
            authHeaders
          );

        setStats(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     RESET
  ========================= */

  const resetForm = () => {
    setEditId(null);

    setMedicineName("");
    setDescription("");
    setCategory("");
    setManufacturer("");
    setStockQuantity("");
    setPrice("");
    setExpiryDate("");
  };

  /* =========================
     SUBMIT
  ========================= */

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const payload = {
          medicine_name,
          description,
          category,
          manufacturer,
          stock_quantity,
          price,
          expiry_date
        };

        if (editId) {
          await api.put(
            `/medicines/update-medicine/${editId}`,
            payload,
            authHeaders
          );

          successToast(
            "Medicine Updated"
          );
        } else {
          await api.post(
            "/medicines/add-medicine",
            payload,
            authHeaders
          );

          successToast(
            "Medicine Added"
          );

          confetti({
            particleCount: 120,
            spread: 80,
            origin: {
              y: 0.1
            }
          });
        }

        resetForm();

        fetchMedicines();
        fetchDashboard();
      } catch (error) {
        console.log(error);

        errorToast(
          "Operation Failed"
        );
      }
    };

  /* =========================
     EDIT
  ========================= */

  const handleEdit = (
    medicine
  ) => {
    setEditId(
      medicine.medicine_id
    );

    setMedicineName(
      medicine.medicine_name
    );

    setDescription(
      medicine.description
    );

    setCategory(
      medicine.category
    );

    setManufacturer(
      medicine.manufacturer
    );

    setStockQuantity(
      medicine.stock_quantity
    );

    setPrice(
      medicine.price
    );

    setExpiryDate(
      medicine.expiry_date?.split(
        "T"
      )[0]
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  /* =========================
     DELETE
  ========================= */

  const handleDelete =
    async (id) => {
      try {
        await api.delete(
          `/medicines/delete-medicine/${id}`,
          authHeaders
        );

        successToast(
  "Medicine Removed From Inventory"
);

        fetchMedicines();
        fetchDashboard();
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     ADMIN ACCESS
  ========================= */

  const makeAdmin =
    async (id) => {
      try {
        await api.put(
          `/auth/make-admin/${id}`,
          {},
          authHeaders
        );

        successToast(
          "Promoted To Admin"
        );

        fetchUsers();
      } catch (error) {
        console.log(error);
      }
    };

  const removeAdmin =
    async (id) => {
      try {
        await api.put(
          `/auth/remove-admin/${id}`,
          {},
          authHeaders
        );

        successToast(
          "Admin Removed"
        );

        fetchUsers();
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     DASHBOARD CARDS
  ========================= */

  const dashboardCards =
    useMemo(
      () => [
        {
          title: "Revenue",
          value: `₹${Number(
            stats.totalRevenue
          ).toFixed(0)}`,
          icon: IndianRupee
        },

        {
          title: "Orders",
          value:
            stats.totalOrders,
          icon: PackageCheck
        },

        {
          title: "Medicines",
          value:
            stats.totalMedicines,
          icon: Pill
        },

        {
          title: "Low Stock",
          value:
            stats.lowStock,
          icon: AlertTriangle
        }
      ],
      [stats]
    );


    /* =========================
   FILTERED DATA
========================= */

const filteredMedicines =
  medicines.filter(
    (medicine) =>
      medicine.medicine_name
        ?.toLowerCase()
        .includes(
          medicineSearch.toLowerCase()
        ) ||

      medicine.category
        ?.toLowerCase()
        .includes(
          medicineSearch.toLowerCase()
        ) ||

      medicine.manufacturer
        ?.toLowerCase()
        .includes(
          medicineSearch.toLowerCase()
        )
  );

const filteredUsers =
  users.filter(
    (user) =>
      user.full_name
        ?.toLowerCase()
        .includes(
          userSearch.toLowerCase()
        ) ||

      user.email
        ?.toLowerCase()
        .includes(
          userSearch.toLowerCase()
        ) ||

      user.role
        ?.toLowerCase()
        .includes(
          userSearch.toLowerCase()
        )
  );

  /* =========================
     INPUT STYLE
  ========================= */

  const inputClass =
    "w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-[11px] sm:text-xs text-slate-700 transition-all duration-200 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100";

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
                  "/medicines"
                )
              }
              className="text-[11px] sm:text-xs font-semibold text-green-700"
            >
              Medicines
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              Admin Dashboard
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
                <ShieldCheck className="w-5 h-5 text-green-700" />
              </div>

              <div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                  Admin Dashboard
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Manage medicines, orders and users
                </p>
              </div>
            </div>

            {/* RIGHT */}

            <div className="rounded-2xl border border-green-200 bg-green-50 px-3 py-2">
              <p className="text-[10px] text-green-700">
                System Active
              </p>

              <h2 className="text-lg font-bold text-green-700 leading-none mt-1">
                Online
              </h2>
            </div>
          </div>
        </section>

        {/* STATS */}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {dashboardCards.map(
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
                    <div>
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

        {/* FORM */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm mb-4">
          {/* HEADER */}

          <div className="border-b border-slate-200 bg-slate-50 px-4 py-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-base sm:text-lg font-bold text-slate-900">
                  Medicine Management
                </h1>

                <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                  Add and manage medicines
                </p>
              </div>

              <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700">
                Inventory Panel
              </div>
            </div>
          </div>

          {/* FORM BODY */}

          <div className="p-4">
            <form
              onSubmit={
                handleSubmit
              }
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"
            >
              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Medicine Name
                </label>

                <input
                  type="text"
                  placeholder="Medicine name"
                  value={
                    medicine_name
                  }
                  onChange={(e) =>
                    setMedicineName(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Category
                </label>

                <input
                  type="text"
                  placeholder="Category"
                  value={category}
                  onChange={(e) =>
                    setCategory(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Manufacturer
                </label>

                <input
                  type="text"
                  placeholder="Manufacturer"
                  value={
                    manufacturer
                  }
                  onChange={(e) =>
                    setManufacturer(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  placeholder="Stock"
                  value={
                    stock_quantity
                  }
                  onChange={(e) =>
                    setStockQuantity(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Price
                </label>

                <input
                  type="number"
                  placeholder="Price"
                  value={price}
                  onChange={(e) =>
                    setPrice(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Expiry Date
                </label>

                <input
                  type="date"
                  value={
                    expiry_date
                  }
                  onChange={(e) =>
                    setExpiryDate(
                      e.target.value
                    )
                  }
                  className={
                    inputClass
                  }
                  required
                />
              </div>

              {/* DESCRIPTION */}

              <div className="sm:col-span-2 xl:col-span-3 space-y-1.5">
                <label className="text-[11px] sm:text-xs font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  rows={3}
                  placeholder="Medicine description"
                  value={
                    description
                  }
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              {/* BUTTONS */}

              <div className="sm:col-span-2 xl:col-span-3 flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  className="rounded-xl bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 text-[11px] sm:text-xs font-semibold transition-all duration-200"
                >
                  {editId
                    ? "Update Medicine"
                    : "Add Medicine"}
                </button>

                {editId && (
                  <button
                    type="button"
                    onClick={
                      resetForm
                    }
                    className="rounded-xl bg-slate-700 hover:bg-slate-800 text-white px-4 py-2.5 text-[11px] sm:text-xs font-semibold transition-all duration-200"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* MEDICINES */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm mb-4">
          {/* HEADER */}

          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 flex-wrap">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Medicines Inventory
              </h2>

              <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                Inventory management system
              </p>
            </div>

<div className="flex items-center gap-2 flex-wrap">

  {/* SEARCH */}

  <div className="relative">

    <Search
      size={14}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <input
      type="text"
      placeholder="Search medicines..."
      value={medicineSearch}
      onChange={(e) =>
        setMedicineSearch(
          e.target.value
        )
      }
      className="w-full sm:w-[220px] rounded-2xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-[11px] sm:text-xs text-slate-700 transition-all duration-200 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100"
    />

  </div>

  {/* COUNT */}

  <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700">
    Medicines:
    {" "}
    {filteredMedicines.length}
  </div>

</div>
          </div>

          {/* MOBILE CARDS */}

          <div className="block lg:hidden divide-y divide-slate-100">
            {filteredMedicines.map(
              (medicine) => (
                <div
                  key={
                    medicine.medicine_id
                  }
                  className="p-4"
                >
                  {/* TOP */}

                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 truncate">
                        {
                          medicine.medicine_name
                        }
                      </h2>

                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                        {
                          medicine.description
                        }
                      </p>
                    </div>

                    <h2 className="text-sm font-bold text-green-700 shrink-0">
                      ₹
                      {
                        medicine.price
                      }
                    </h2>
                  </div>

                  {/* TAGS */}

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">
                      {
                        medicine.category
                      }
                    </span>

                    <span
                      className={`rounded-xl px-2.5 py-1 text-[10px] font-semibold text-white ${
                        medicine.stock_quantity >
                        20
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {medicine.stock_quantity >
                      20
                        ? "Available"
                        : "Low Stock"}
                    </span>
                  </div>

                  {/* STOCK */}

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                      <span>
                        Stock
                      </span>

                      <span>
                        {
                          medicine.stock_quantity
                        }
                      </span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          medicine.stock_quantity >
                          50
                            ? "bg-green-500"
                            : medicine.stock_quantity >
                              20
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{
                          width: `${Math.min(
                            medicine.stock_quantity,
                            100
                          )}%`
                        }}
                      />
                    </div>
                  </div>

                  {/* ACTIONS */}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleEdit(
                          medicine
                        )
                      }
                    className="rounded-xl border border-green-200 bg-green-50 hover:bg-green-100 p-2 text-green-700 transition-all duration-200"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      onClick={() =>
                       handleDelete( medicine.inventory_id)
                      }
                      className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 p-2 text-red-700 transition-all duration-200"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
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
                    "Medicine",
                    "Category",
                    "Manufacturer",
                    "Price",
                    "Expiry",
                    "Stock",
                    "Status",
                    "Actions"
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
                  {filteredMedicines.map(
                  (
                    medicine,
                    index
                  ) => (
                    <tr
                      key={
                        medicine.medicine_id
                      }
                      className={`border-b border-slate-100 hover:bg-slate-50 transition ${
                        index %
                          2 ===
                        0
                          ? "bg-white"
                          : "bg-slate-50/40"
                      }`}
                    >
                      {/* MEDICINE */}

                      <td className="px-5 py-4 min-w-[260px]">
                        <h2 className="text-sm font-semibold text-slate-800">
                          {
                            medicine.medicine_name
                          }
                        </h2>

                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {
                            medicine.description
                          }
                        </p>
                      </td>

                      {/* CATEGORY */}

                      <td className="px-5 py-4">
                        <span className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 whitespace-nowrap">
                          {
                            medicine.category
                          }
                        </span>
                      </td>

                      {/* MANUFACTURER */}

                      <td className="px-5 py-4 text-sm text-slate-700 whitespace-nowrap">
                        {
                          medicine.manufacturer
                        }
                      </td>

                      {/* PRICE */}

                      <td className="px-5 py-4 text-sm font-bold text-green-700 whitespace-nowrap">
                        ₹
                        {
                          medicine.price
                        }
                      </td>

                      {/* EXPIRY */}

                      <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap">
                        {medicine.expiry_date?.split(
                          "T"
                        )[0]}
                      </td>

                      {/* STOCK */}

                      <td className="px-5 py-4 min-w-[160px]">
                        <div className="flex items-center gap-3">
                          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                medicine.stock_quantity >
                                50
                                  ? "bg-green-500"
                                  : medicine.stock_quantity >
                                    20
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                              style={{
                                width: `${Math.min(
                                  medicine.stock_quantity,
                                  100
                                )}%`
                              }}
                            />
                          </div>

                          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                            {
                              medicine.stock_quantity
                            }
                          </span>
                        </div>
                      </td>

                      {/* STATUS */}

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-xl px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap ${
                            medicine.stock_quantity >
                            20
                              ? "bg-green-600"
                              : "bg-red-600"
                          }`}
                        >
                          {medicine.stock_quantity >
                          20
                            ? "Available"
                            : "Low Stock"}
                        </span>
                      </td>

                      {/* ACTIONS */}

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleEdit(
                                medicine
                              )
                            }
                            className="rounded-xl border border-blue-200 bg-blue-50 hover:bg-green-100 p-2 text-blue-700 transition-all duration-200"
                          >
                            <Pencil size={14} />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                  medicine.inventory_id
                              )
                            }
                            className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 p-2 text-red-700 transition-all duration-200"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* USERS */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* HEADER */}

          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 flex-wrap">
            <div>
              <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
                <Users className="w-5 h-5 text-green-700" />
                Users Management
              </h2>

              <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                Manage users and roles
              </p>
            </div>
<div className="flex items-center gap-2 flex-wrap">

  {/* SEARCH */}

  <div className="relative">

    <Search
      size={14}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <input
      type="text"
      placeholder="Search users..."
      value={userSearch}
      onChange={(e) =>
        setUserSearch(
          e.target.value
        )
      }
      className="w-[220px] rounded-2xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-[11px] sm:text-xs text-slate-700 transition-all duration-200 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100"
    />

  </div>

  {/* COUNT */}

  <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700">
    Users:
    {" "}
    {filteredUsers.length}
  </div>

</div>
          </div>

          {/* MOBILE CARDS */}

          <div className="block lg:hidden divide-y divide-slate-100">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="p-4"
              >
                {/* TOP */}

                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-slate-900 truncate">
                      {
                        user.full_name
                      }
                    </h2>

                    <p className="text-[11px] text-slate-500 mt-1 truncate">
                      {user.email}
                    </p>
                  </div>

                  <span
                    className={`rounded-xl px-2.5 py-1 text-[10px] font-semibold text-white whitespace-nowrap ${
                      user.role ===
                      "admin"
                        ? "bg-red-600"
                        : "bg-green-600"
                    }`}
                  >
                    {user.role ===
                    "admin"
                      ? "Admin"
                      : "User"}
                  </span>
                </div>

                {/* STATUS */}

                <div className="flex items-center gap-2 mb-4">
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Active
                  </div>
                </div>

                {/* ACTION */}

                {user.role !==
                "admin" ? (
                  <button
                    onClick={() =>
                      makeAdmin(
                        user.id
                      )
                    }
                    className="rounded-xl border border-green-200 bg-green-50 hover:bg-green-100 px-3 py-2 text-[10px] sm:text-[11px] font-semibold text-green-700 transition-all duration-200"
                  >
                    Promote Admin
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      removeAdmin(
                        user.id
                      )
                    }
                    className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-[10px] sm:text-[11px] font-semibold text-red-700 transition-all duration-200"
                  >
                    Remove Access
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  {[
                    "User",
                    "Email",
                    "Role",
                    "Status",
                    "Access"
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
                {filteredUsers.map(
                  (
                    user,
                    index
                  ) => (
                    <tr
                      key={
                        user.id
                      }
                      className={`border-b border-slate-100 hover:bg-slate-50 transition ${
                        index %
                          2 ===
                        0
                          ? "bg-white"
                          : "bg-slate-50/40"
                      }`}
                    >
                      {/* USER */}

                      <td className="px-5 py-4 min-w-[220px]">
                        <h2 className="text-sm font-semibold text-slate-800">
                          {
                            user.full_name
                          }
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                          #USR-
                          {user.id}
                        </p>
                      </td>

                      {/* EMAIL */}

                      <td className="px-5 py-4 min-w-[260px]">
                        <p className="text-sm text-slate-700 truncate">
                          {
                            user.email
                          }
                        </p>
                      </td>

                      {/* ROLE */}

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-xl px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap ${
                            user.role ===
                            "admin"
                              ? "bg-red-600"
                              : "bg-green-600"
                          }`}
                        >
                          {user.role ===
                          "admin"
                            ? "Administrator"
                            : "Standard User"}
                        </span>
                      </td>

                      {/* STATUS */}

                      <td className="px-5 py-4">
                        <div className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          Active
                        </div>
                      </td>

                      {/* ACCESS */}

                      <td className="px-5 py-4">
                        {user.role !==
                        "admin" ? (
                          <button
                            onClick={() =>
                              makeAdmin(
                                user.id
                              )
                            }
                            className="rounded-xl border border-green-200 bg-green-50 hover:bg-green-100 px-3 py-2 text-xs font-semibold text-green-700 transition-all duration-200 whitespace-nowrap"
                          >
                            Promote Admin
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              removeAdmin(
                                user.id
                              )
                            }
                            className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition-all duration-200 whitespace-nowrap"
                          >
                            Remove Access
                          </button>
                        )}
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

export default AdminDashboard;