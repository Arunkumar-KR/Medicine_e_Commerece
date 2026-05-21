import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";

import {
  Search,
  ShoppingCart,
  PackageCheck,
  Building2,
  ChevronRight,
  ChevronUp,
  AlertTriangle,
  ShieldCheck,
  ArrowLeft,
  PillBottle
} from "lucide-react";

function Medicines() {
  const [medicines, setMedicines] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [
    selectedCategory,
    setSelectedCategory
  ] = useState("All");

  const [showScrollTop, setShowScrollTop] =
    useState(false);

  const navigate =
    useNavigate();

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    fetchMedicines();
  }, []);

  /* =========================
     SCROLL BUTTON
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

  /* =========================
     FETCH MEDICINES
  ========================= */

  const fetchMedicines =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {
          navigate("/login");
          return;
        }

        const response =
          await api.get(
            "/medicines",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        setMedicines(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     ADD TO CART
  ========================= */

  const addToCart =
    async (
      medicineId,
      stock
    ) => {
      try {
        if (stock <= 0) {
          toast.error(
            "Out Of Stock"
          );
          return;
        }

        const token =
          localStorage.getItem(
            "token"
          );

        await api.post(
          "/cart/add",
          {
            inventory_id:
              medicineId,
            quantity: 1
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        toast.success(
          "Medicine Added To Cart 🛒",
          {
            duration: 3000,

            position:
              "top-center",

            style: {
              background:
                "#16a34a",

              color: "#fff",

              padding:
                "14px 18px",

              borderRadius:
                "12px",

              fontWeight:
                "600"
            }
          }
        );

        confetti({
          particleCount: 100,
          spread: 80,
          origin: {
            y: 0.1
          }
        });
      } catch (error) {
        console.log(error);

        toast.error(
          "Failed To Add Cart",
          {
            duration: 3000,

            position:
              "top-center",

            style: {
              background:
                "#dc2626",

              color: "#fff",

              padding:
                "14px 18px",

              borderRadius:
                "12px",

              fontWeight:
                "600"
            }
          }
        );
      }
    };

  /* =========================
     SCROLL TOP
  ========================= */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  /* =========================
     FILTER
  ========================= */

  const filteredMedicines =
    medicines.filter(
      (medicine) => {
        const matchesSearch =
          medicine.medicine_name
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            );

        const matchesCategory =
          selectedCategory ===
            "All" ||
          medicine.category ===
            selectedCategory;

        return (
          matchesSearch &&
          matchesCategory
        );
      }
    );

  /* =========================
     CATEGORY LIST
  ========================= */

  const categories = [
    "All",

    ...new Set(
      medicines.map(
        (medicine) =>
          medicine.category
      )
    )
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button className="text-[11px] sm:text-xs font-semibold text-green-700">
              Dashboard
            </button>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900">
              Medicines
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
                <PillBottle className="w-5 h-5 text-green-700" />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                  Medicines Catalog
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Browse and purchase medicines
                </p>
              </div>
            </div>

            {/* RIGHT */}

            <div className="flex items-center gap-2 flex-wrap">
              <div className="rounded-2xl border border-green-200 bg-green-50 px-3 py-2">
                <p className="text-[10px] text-green-700">
                  Available
                </p>

                <h2 className="text-lg font-bold text-green-700 leading-none mt-1">
                  {
                    filteredMedicines.length
                  }
                </h2>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">
                <ShieldCheck
                  size={12}
                />
                Verified Medicines
              </div>
            </div>
          </div>
        </section>

        {/* FILTERS */}

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4 mb-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
            {/* SEARCH */}

            <div className="lg:col-span-3 relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
                className="w-full border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 rounded-2xl text-[11px] sm:text-xs text-slate-700 focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-200"
              />
            </div>

            {/* CATEGORY */}

            <select
              value={
                selectedCategory
              }
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value
                )
              }
              className="border border-slate-200 bg-slate-50 px-4 py-2.5 rounded-2xl text-[11px] sm:text-xs text-slate-700 focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-200"
            >
              {categories.map(
                (category) => (
                  <option
                    key={category}
                    value={
                      category
                    }
                  >
                    {category}
                  </option>
                )
              )}
            </select>
          </div>
        </section>

        {/* EMPTY */}

        {filteredMedicines.length ===
        0 ? (
          <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-10 text-center">
            <div className="w-16 h-16 rounded-full border border-green-200 bg-green-50 flex items-center justify-center mx-auto mb-4">
              <PackageCheck className="w-7 h-7 text-green-700" />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              No Medicines Found
            </h2>

            <p className="text-sm text-slate-500">
              Try another search or category
            </p>
          </section>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
            {filteredMedicines.map(
              (medicine) => (
                <div
                  key={
                    medicine.inventory_id
                  }
                  onClick={() =>
                    navigate(
                      `/medicine/${medicine.inventory_id}`
                    )
                  }
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1"
                >
                  {/* IMAGE */}

                  <div className="relative h-[180px] sm:h-[200px] overflow-hidden bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop"
                      alt="Medicine"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* CATEGORY */}

                    <div className="absolute top-3 left-3 rounded-xl border border-white/30 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm">
                      {
                        medicine.category
                      }
                    </div>

                    {/* STOCK STATUS */}

                    {medicine.stock_quantity >
                      0 &&
                      medicine.stock_quantity <
                        10 && (
                        <div className="absolute top-3 right-3 rounded-xl bg-red-100 px-2.5 py-1 text-[10px] font-bold text-red-700 flex items-center gap-1 shadow-sm">
                          <AlertTriangle size={11} />
                          Low Stock
                        </div>
                      )}

                    {medicine.stock_quantity <=
                      0 && (
                      <div className="absolute top-3 right-3 rounded-xl bg-black px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                        Out Of Stock
                      </div>
                    )}
                  </div>

                  {/* CONTENT */}

                  <div className="p-4">
                    {/* TITLE */}

                    <h2 className="text-base font-bold text-slate-900 line-clamp-1 mb-2">
                      {
                        medicine.medicine_name
                      }
                    </h2>

                    {/* DESCRIPTION */}

                    <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed line-clamp-2 min-h-[36px] mb-4">
                      {
                        medicine.description
                      }
                    </p>

                    {/* INFO */}

                    <div className="space-y-3 mb-4">
                      {/* MANUFACTURER */}

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Building2
                            size={13}
                          />
                          Manufacturer
                        </div>

                        <span className="text-[11px] font-semibold text-slate-700 truncate max-w-[120px]">
                          {
                            medicine.manufacturer
                          }
                        </span>
                      </div>

                      {/* STOCK */}

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <PackageCheck
                            size={13}
                          />
                          Stock
                        </div>

                        <span
                          className={`text-[11px] font-bold ${
                            medicine.stock_quantity <=
                            0
                              ? "text-red-600"
                              : medicine.stock_quantity <
                                10
                              ? "text-orange-500"
                              : "text-green-700"
                          }`}
                        >
                          {
                            medicine.stock_quantity
                          }
                        </span>
                      </div>
                    </div>

                    {/* FOOTER */}

                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      {/* PRICE */}

                      <div className="min-w-0">
                        <p className="text-[10px] text-slate-500 mb-1">
                          Price
                        </p>

                        <h3 className="text-xl font-bold text-green-700 break-words">
                          ₹
                          {
                            medicine.price
                          }
                        </h3>
                      </div>

                      {/* BUTTON */}

                      <button
                        onClick={(
                          e
                        ) => {
                          e.stopPropagation();

                          addToCart(
                            medicine.inventory_id,
                            medicine.stock_quantity
                          );
                        }}
                        disabled={
                          medicine.stock_quantity <=
                          0
                        }
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] sm:text-xs font-semibold transition-all duration-200 shrink-0 ${
                          medicine.stock_quantity <=
                          0
                            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                      >
                        <ShoppingCart
                          size={14}
                        />

                        {medicine.stock_quantity <=
                        0
                          ? "Unavailable"
                          : "Add"}
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
          </section>
        )}
      </main>

      {/* SCROLL TOP */}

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

export default Medicines;