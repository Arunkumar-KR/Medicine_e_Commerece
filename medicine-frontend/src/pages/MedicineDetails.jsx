import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";

import {
  ShoppingCart,
  PackageCheck,
  BadgeIndianRupee,
  Building2,
  ChevronRight,
  ArrowLeft,
  CalendarDays,
  ShieldCheck,
  ChevronUp,
  AlertTriangle,
  PillBottle
} from "lucide-react";

function MedicineDetails() {
  const [medicine, setMedicine] =
    useState(null);

  const [showScrollTop, setShowScrollTop] =
    useState(false);

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  /* =========================
     FETCH MEDICINE
  ========================= */

  useEffect(() => {
    fetchMedicine();
  }, []);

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
     FETCH API
  ========================= */

  const fetchMedicine =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(
            "/medicines",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const selectedMedicine =
          response.data.find(
            (item) =>
              item.inventory_id ===
              Number(id)
          );

        setMedicine(
          selectedMedicine
        );
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     ADD TO CART
  ========================= */

  const addToCart =
    async () => {
      try {
        if (
          medicine.stock_quantity <=
          0
        ) {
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
              medicine.inventory_id,
            quantity: 1
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        /* SUCCESS */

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
          particleCount: 120,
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
     LOADING
  ========================= */

  if (!medicine) {
    return (
      <div className="min-h-screen bg-slate-100">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-12 text-center">
            <div className="w-14 h-14 rounded-full border-4 border-green-500 border-t-transparent animate-spin mx-auto mb-5"></div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-800">
              Loading Medicine...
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

            <span className="text-[11px] sm:text-xs font-medium text-slate-500">
              {
                medicine.category
              }
            </span>

            <ChevronRight
              size={13}
              className="text-slate-400"
            />

            <span className="text-[11px] sm:text-xs font-semibold text-slate-900 truncate max-w-[180px]">
              {
                medicine.medicine_name
              }
            </span>
          </div>

          {/* BACK */}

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

        {/* MAIN CARD */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 xl:grid-cols-2">
            {/* LEFT IMAGE */}

            <div className="relative border-b xl:border-b-0 xl:border-r border-slate-200 bg-slate-50">
              {/* BACKGROUND */}

              <img
                src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=1200&auto=format&fit=crop"
                alt="Medicine"
                className="absolute inset-0 w-full h-full object-cover opacity-[0.06]"
              />

              {/* CONTENT */}

              <div className="relative z-10 p-5 sm:p-8 flex items-center justify-center min-h-[350px] sm:min-h-[450px]">
                <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                  {/* IMAGE */}

                  <div className="relative h-[260px] sm:h-[340px] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop"
                      alt="Medicine"
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />

                    {/* CATEGORY */}

                    <div className="absolute top-4 left-4 rounded-xl border border-white/30 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold text-slate-700 shadow-sm">
                      {
                        medicine.category
                      }
                    </div>

                    {/* STOCK */}

                    {medicine.stock_quantity >
                      0 &&
                      medicine.stock_quantity <
                        10 && (
                        <div className="absolute top-4 right-4 rounded-xl bg-red-100 px-3 py-1 text-[10px] font-bold text-red-700 flex items-center gap-1 shadow-sm">
                          <AlertTriangle size={11} />
                          Low Stock
                        </div>
                      )}

                    {medicine.stock_quantity <=
                      0 && (
                      <div className="absolute top-4 right-4 rounded-xl bg-black px-3 py-1 text-[10px] font-bold text-white shadow-sm">
                        Out Of Stock
                      </div>
                    )}
                  </div>

                  {/* FOOTER */}

                  <div className="flex items-center justify-between gap-3 px-4 py-4 border-t border-slate-100">
                    <div>
                      <p className="text-[10px] text-slate-500 mb-1">
                        Verified Medicine
                      </p>

                      <h3 className="text-sm font-bold text-slate-900">
                        Premium Quality
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-green-200 bg-green-50 px-3 py-2 text-[10px] font-semibold text-green-700 flex items-center gap-1.5">
                      <ShieldCheck
                        size={11}
                      />
                      Safe
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT DETAILS */}

            <div className="p-5 sm:p-6 lg:p-8">
              {/* CATEGORY */}

              <div className="inline-flex items-center gap-2 rounded-2xl border border-green-200 bg-green-50 px-3 py-2 text-[11px] sm:text-xs font-semibold text-green-700 mb-5">
                <PackageCheck
                  size={14}
                />
                {
                  medicine.category
                }
              </div>

              {/* TITLE */}

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight mb-4">
                {
                  medicine.medicine_name
                }
              </h1>

              {/* DESCRIPTION */}

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {
                  medicine.description
                }
              </p>

              {/* PRICE */}

              <div className="flex items-end gap-3 mb-6">
                <div>
                  <p className="text-[11px] text-slate-500 mb-1">
                    Price
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-green-700">
                    ₹
                    {
                      medicine.price
                    }
                  </h2>
                </div>

                <div className="pb-1 text-[11px] text-slate-500">
                  Inclusive of taxes
                </div>
              </div>

              {/* INFO GRID */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {/* MANUFACTURER */}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-700 mb-3">
                    <Building2
                      size={15}
                    />

                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      Manufacturer
                    </span>
                  </div>

                  <p className="text-sm font-bold text-slate-900 break-words">
                    {
                      medicine.manufacturer
                    }
                  </p>
                </div>

                {/* STOCK */}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-700 mb-3">
                    <PackageCheck
                      size={15}
                    />

                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      Stock
                    </span>
                  </div>

                  <p
                    className={`text-2xl font-bold ${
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
                  </p>
                </div>

                {/* PRICE CARD */}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-700 mb-3">
                    <BadgeIndianRupee
                      size={15}
                    />

                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      Amount
                    </span>
                  </div>

                  <p className="text-2xl font-bold text-green-700">
                    ₹
                    {
                      medicine.price
                    }
                  </p>
                </div>

                {/* EXPIRY */}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-700 mb-3">
                    <CalendarDays
                      size={15}
                    />

                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      Expiry
                    </span>
                  </div>

                  <p className="text-sm font-bold text-slate-900">
                    {medicine.expiry_date?.split(
                      "T"
                    )[0]}
                  </p>
                </div>
              </div>

              {/* STOCK BAR */}

              <div className="mb-6">
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                  <span>
                    Stock Availability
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
                          10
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

              {/* BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-3">
                {/* ADD TO CART */}

                <button
                  onClick={
                    addToCart
                  }
                  disabled={
                    medicine.stock_quantity <=
                    0
                  }
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    medicine.stock_quantity <=
                    0
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/20"
                  }`}
                >
                  <ShoppingCart
                    size={17}
                  />

                  {medicine.stock_quantity <=
                  0
                    ? "Unavailable"
                    : "Add To Cart"}
                </button>

                {/* VIEW CART */}

                <button
                  onClick={() =>
                    navigate("/cart")
                  }
                  className="flex-1 border border-slate-300 hover:bg-slate-100 text-slate-800 py-3 rounded-2xl text-sm font-semibold transition-all duration-200"
                >
                  View Cart
                </button>
              </div>

              {/* FOOTER NOTE */}

              <div className="flex items-center justify-center gap-2 mt-6 text-[11px] sm:text-xs text-slate-500">
                <PillBottle
                  size={13}
                />
                Secure and verified healthcare product
              </div>
            </div>
          </div>
        </section>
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

export default MedicineDetails;