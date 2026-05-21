import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import api from "../services/api";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";

import {
  ShoppingCart,
  Trash2,
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  PillBottle,
  Plus,
  Minus,
  ChevronUp
} from "lucide-react";

function Cart() {
  const [cartItems, setCartItems] =
    useState([]);

  const [showScrollTop, setShowScrollTop] =
    useState(false);

  const navigate =
    useNavigate();

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    fetchCartItems();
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
     FETCH CART
  ========================= */

  const fetchCartItems = async () => {
    try {
      const token =
        localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await api.get(
        "/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCartItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  /* =========================
     REMOVE ITEM
  ========================= */

  const removeCartItem = async (
    id
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      await api.delete(
        `/cart/item/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchCartItems();

      toast.success(
        "Medicine Removed Successfully",
        {
          duration: 3000,
          style: {
            background: "#dc2626",
            color: "#fff",
            borderRadius: "14px"
          }
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

  /* =========================
   UPDATE QUANTITY
========================= */

const updateQuantity = async (
  id,
  quantity
) => {

  try {

    if (quantity < 1)
      return;

    /* FIND CURRENT ITEM */

    const currentItem =
      cartItems.find(
        (item) =>
          item.id === id
      );

    if (!currentItem)
      return;

    /* STOCK VALIDATION */

    if (
      quantity >
      currentItem.stock_quantity
    ) {

      toast.error(

        `Only ${currentItem.stock_quantity} items available`

      );

      return;

    }

    /* =========================
       OPTIMISTIC UI UPDATE
    ========================= */

    setCartItems((prev) =>

      prev.map((item) =>

        item.id === id

          ? {
              ...item,
              quantity
            }

          : item

      )

    );

    /* =========================
       API UPDATE
    ========================= */

    const token =
      localStorage.getItem(
        "token"
      );

    await api.put(

      `/cart/item/${id}`,

      {
        quantity
      },

      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }

    );

  }

  catch (error) {

    console.log(error);

    /* REFRESH IF ERROR */

    fetchCartItems();

    toast.error(

      "Failed to update quantity"

    );

  }

};
  /* =========================
     TOTAL PRICE
  ========================= */

  const totalPrice = cartItems.reduce(
    (total, item) => {
      return (
        total +
        Number(item.price) *
          Number(item.quantity)
      );
    },
    0
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* BREADCRUMB */}

        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button
              onClick={() =>
                navigate("/medicines")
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
              Cart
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
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                <ShoppingCart className="w-5 h-5 text-green-700" />
              </div>

              <div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                  Cart Management
                </h1>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Manage medicines professionally
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-[10px] sm:text-xs font-semibold text-green-700 w-fit">
              Secure Checkout Enabled
            </div>
          </div>
        </section>

        {/* EMPTY */}

        {cartItems.length === 0 ? (
          <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-10 text-center">
            <div className="w-16 h-16 rounded-full border border-green-200 bg-green-50 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-7 h-7 text-green-700" />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              Your Cart Is Empty
            </h2>

            <p className="text-sm text-slate-500 mb-6">
              Add medicines to continue checkout
            </p>

            <button
              onClick={() =>
                navigate("/medicines")
              }
              className="rounded-xl bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 text-[11px] sm:text-xs font-semibold transition-all duration-200"
            >
              Browse Medicines
            </button>
          </section>
        ) : (
          <div className="space-y-4">
            {/* CART ITEMS */}

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              {/* HEADER */}

              <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 flex-wrap">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Selected Medicines
                  </h2>

                  <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                    Review medicines before checkout
                  </p>
                </div>

                <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700">
                  Items:
                  {" "}
                  {cartItems.length}
                </div>
              </div>

              {/* MOBILE */}

              <div className="block lg:hidden divide-y divide-slate-100">
                {cartItems.map(
                  (item) => (
                    <div
                      key={item.id}
                      className="p-4"
                    >
                      {/* TOP */}

                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                            <PillBottle className="w-4 h-4 text-green-700" />
                          </div>

                          <div className="min-w-0">
                            <h2 className="text-sm font-bold text-slate-900 truncate">
                              {
                                item.medicine_name
                              }
                            </h2>

                            <p className="text-[11px] text-slate-500 mt-1">
                              ₹
                              {Number(
                                item.price
                              ).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            removeCartItem(
                              item.id
                            )
                          }
                          className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 p-2 transition-all duration-200"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* QUANTITY */}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity -
                                  1
                              )
                            }
                            className="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center transition-all duration-200"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="min-w-[28px] text-center text-sm font-bold text-slate-900">
                            {
                              item.quantity
                            }
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity +
                                  1
                              )
                            }
                            className="w-8 h-8 rounded-xl bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-all duration-200"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <h2 className="text-sm font-bold text-green-700">
                          ₹
                          {(
                            Number(
                              item.price
                            ) *
                            Number(
                              item.quantity
                            )
                          ).toFixed(2)}
                        </h2>
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* DESKTOP */}

              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-100 border-b border-slate-200">
                    <tr>
                      {[
                        "Medicine",
                        "Price",
                        "Quantity",
                        "Subtotal",
                        "Remove"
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
                    {cartItems.map(
                      (
                        item,
                        index
                      ) => (
                        <tr
                          key={item.id}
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
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-2xl border border-green-200 bg-green-50 flex items-center justify-center shrink-0">
                                <PillBottle className="w-4 h-4 text-green-700" />
                              </div>

                              <div>
                                <h2 className="text-sm font-semibold text-slate-900">
                                  {
                                    item.medicine_name
                                  }
                                </h2>

                                  <p className="text-xs text-slate-500 mt-1">
                                    Available Stock:
                                     <span className="font-semibold text-slate-700">
                                      {" "}
                                      {item.stock_quantity}
                                       </span>
                                     </p>
                              </div>
                            </div>
                          </td>

                          {/* PRICE */}

                          <td className="px-5 py-4 whitespace-nowrap">
                            <span className="text-sm font-bold text-green-700">
                              ₹
                              {Number(
                                item.price
                              ).toFixed(2)}
                            </span>
                          </td>

                          {/* QUANTITY */}
<td className="px-5 py-4">

<div className="flex items-center gap-2">



<button

disabled={

item.quantity <= 1

}

onClick={() =>

updateQuantity(

item.id,

item.quantity - 1

)

}

className={`

w-8 h-8 rounded-xl border flex items-center justify-center transition-all duration-200

${

item.quantity <= 1

? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"

: "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"

}

`}

>

<Minus size={13} />

</button>





<span className="min-w-[28px] text-center text-sm font-bold text-slate-900">

{

item.quantity

}

</span>





<button

disabled={

item.quantity >= item.stock_quantity

}

onClick={() => {

if(item.quantity >= item.stock_quantity) {

toast.error(

`Only ${item.stock_quantity} items available`

);

return;

}



updateQuantity(

item.id,

item.quantity + 1

);

}}

className={`

w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200

${

item.quantity >= item.stock_quantity

? "bg-slate-200 text-slate-400 cursor-not-allowed"

: "bg-green-600 hover:bg-green-700 text-white"

}

`}

>

<Plus size={13} />

</button>

</div>

</td>

                          {/* SUBTOTAL */}

                          <td className="px-5 py-4 whitespace-nowrap">
                            <span className="text-sm font-bold text-slate-900">
                              ₹
                              {(
                                Number(
                                  item.price
                                ) *
                                Number(
                                  item.quantity
                                )
                              ).toFixed(2)}
                            </span>
                          </td>

                          {/* REMOVE */}

                          <td className="px-5 py-4">
                            <button
                              onClick={() =>
                                removeCartItem(
                                  item.id
                                )
                              }
                              className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 p-2 transition-all duration-200"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* SUMMARY */}

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              {/* HEADER */}

              <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 flex-wrap">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                    Secure checkout overview
                  </p>
                </div>

                <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-green-700 flex items-center gap-1.5">
                  <ShieldCheck size={12} />
                  Protected
                </div>
              </div>

              {/* BODY */}

              <div className="p-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-[10px] sm:text-xs text-slate-500 mb-2">
                      Medicines
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {
                        cartItems.length
                      }
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-[10px] sm:text-xs text-slate-500 mb-2">
                      Delivery
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold text-green-700">
                      Free
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                    <p className="text-[10px] sm:text-xs text-green-700 mb-2">
                      Total Amount
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold text-green-700 break-words">
                      ₹
                      {Number(
                        totalPrice
                      ).toFixed(2)}
                    </h2>
                  </div>
                </div>

                {/* CHECKOUT */}

                <button
                  onClick={() => {
                    toast.success(
                      "Redirecting To Checkout"
                    );

                    confetti({
                      particleCount: 100,
                      spread: 70,
                      origin: {
                        y: 0.2
                      }
                    });

                    setTimeout(() => {
                      navigate(
                        "/checkout",
                        {
                          state: {
                            totalAmount:
                              totalPrice
                          }
                        }
                      );
                    }, 700);
                  }}
                  className="w-full mt-5 rounded-2xl bg-green-600 hover:bg-green-700 text-white py-3.5 text-sm font-semibold shadow-lg shadow-green-500/20 transition-all duration-300 hover:scale-[1.01]"
                >
                  Proceed To Secure Checkout
                </button>
              </div>
            </section>
          </div>
        )}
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

export default Cart;