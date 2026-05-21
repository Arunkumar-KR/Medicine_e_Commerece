import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  ShoppingCart,
  LogOut,
  Menu,
  X,
  PackageCheck,
  ClipboardList,
  Pill,
  LayoutDashboard
} from "lucide-react";

import api from "../services/api";

import socket from "../socket";

function Navbar() {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  /* =========================
     STATES
  ========================= */

  const [cartCount, setCartCount] =
    useState(0);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const fullName =
    localStorage.getItem(
      "full_name"
    );

  const role =
    localStorage.getItem(
      "role"
    );

  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {
    fetchCartCount();

    socket.on(
      "cartUpdated",
      fetchCartCount
    );

    return () =>
      socket.off(
        "cartUpdated"
      );
  }, []);

  /* =========================
     FETCH CART
  ========================= */

  const fetchCartCount =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(
            "/cart",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        setCartCount(
          response.data.length
        );
      } catch (error) {
        console.log(error);
      }
    };

  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = () => {
    localStorage.clear();

    navigate("/login");
  };

  /* =========================
     USER NAVIGATION
  ========================= */

  const navItems = useMemo(
    () => [
      {
        label: "Medicines",
        icon: Pill,
        path: "/medicines"
      },

      {
        label: "Cart",
        icon: ShoppingCart,
        path: "/cart",
        badge: cartCount
      },

      {
        label: "My Orders",
        icon: PackageCheck,
        path: "/my-orders"
      }
    ],
    [cartCount]
  );

  /* =========================
     ADMIN NAVIGATION
  ========================= */

  const adminItems = [
    {
      label: "Dashboard",

      icon: LayoutDashboard,

      path:
        "/admin-dashboard"
    },

    {
      label:
        "Orders Admin",

      icon:
        ClipboardList,

      path:
        "/admin-orders"
    }
  ];

  /* =========================
     ACTIVE NAV STYLE
  ========================= */

  const getNavClasses =
    (path, admin) => {
      const isActive =
        location.pathname ===
        path;

      const base =
        "relative flex items-center gap-2 px-4 py-2.5 rounded-2xl text-[13px] font-semibold transition-all duration-200 whitespace-nowrap";

      /* ADMIN */

      if (admin) {
        return `${base} ${
          isActive
            ? "bg-green-600 text-white shadow-lg shadow-green-500/20"
            : "border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-600 hover:text-white"
        }`;
      }

      /* NORMAL */

      return `${base} ${
        isActive
          ? "bg-slate-800 text-white"
          : "text-slate-300 hover:bg-slate-800 hover:text-white"
      }`;
    };

  /* =========================
     NAV BUTTON
  ========================= */

  const renderNavButton = (
    item,
    mobile = false,
    admin = false
  ) => {
    const Icon =
      item.icon;

    return (
      <button
        key={item.path}
        onClick={() => {
          navigate(
            item.path
          );

          setMenuOpen(
            false
          );
        }}
        className={`${
          mobile
            ? "w-full justify-between"
            : ""
        } ${getNavClasses(
          item.path,
          admin
        )}`}
      >
        {/* LEFT */}

        <div className="flex items-center gap-2 min-w-0">
          <Icon
            size={16}
          />

          <span className="truncate">
            {item.label}
          </span>
        </div>

        {/* BADGE */}

        {item.badge >
          0 && (
          <span className="min-w-[20px] h-5 px-1.5 bg-green-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* LEFT */}

          <div className="flex items-center gap-5 lg:gap-8 min-w-0">
            {/* LOGO */}

            <div
              onClick={() =>
                navigate(
                  "/medicines"
                )
              }
              className="flex items-center gap-3 cursor-pointer shrink-0"
            >
              {/* ICON */}

              <div className="w-10 h-10 rounded-2xl bg-green-600 flex items-center justify-center text-white font-bold shadow-lg shadow-green-500/20">
                MC
              </div>

              {/* TITLE */}

              <div className="hidden sm:flex items-center text-2xl font-bold tracking-tight">
                <span className="text-white">
                  Medi
                </span>

                <span className="text-green-400">
                  Care+
                </span>
              </div>
            </div>

            {/* DESKTOP NAV */}

            <div className="hidden xl:flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {/* USER NAV */}

              {navItems.map(
                (item) =>
                  renderNavButton(
                    item
                  )
              )}

              {/* ADMIN NAV */}

              {role ===
                "admin" && (
                <>
                  <div className="w-px h-8 bg-slate-700 mx-1" />

                  {adminItems.map(
                    (
                      item
                    ) =>
                      renderNavButton(
                        item,
                        false,
                        true
                      )
                  )}
                </>
              )}
            </div>
          </div>

          {/* RIGHT */}

          <div className="hidden xl:flex items-center gap-4">
            {/* USER CARD */}

            <div className="flex items-center gap-3 px-4 py-2 border border-slate-700 bg-slate-900 rounded-2xl min-w-0 max-w-[240px]">
              {/* AVATAR */}

              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {fullName
                  ?.charAt(0)
                  ?.toUpperCase() ||
                  "U"}
              </div>

              {/* USER */}

              <div className="min-w-0 leading-tight">
                <p className="text-[10px] text-slate-400">
                  Signed in as
                </p>

                <p className="text-sm font-semibold text-white truncate">
                  {fullName ||
                    "User"}
                </p>
              </div>
            </div>

            {/* LOGOUT */}

            <button
              onClick={
                handleLogout
              }
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 shadow-lg shadow-green-500/20 hover:scale-[1.02]"
            >
              <LogOut
                size={16}
              />

              Logout
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            onClick={() =>
              setMenuOpen(
                !menuOpen
              )
            }
            className="xl:hidden w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-slate-800 transition"
          >
            {menuOpen ? (
              <X
                size={24}
              />
            ) : (
              <Menu
                size={24}
              />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-slate-950">
          <div className="px-4 py-5 space-y-2">
            {/* MOBILE USER */}

            <div className="flex items-center gap-3 p-4 rounded-2xl border border-slate-800 bg-slate-900 mb-4">
              <div className="w-11 h-11 rounded-full bg-green-600 flex items-center justify-center text-white font-bold shrink-0">
                {fullName
                  ?.charAt(0)
                  ?.toUpperCase() ||
                  "U"}
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-400">
                  Welcome
                </p>

                <p className="text-sm font-semibold text-white truncate">
                  {fullName ||
                    "User"}
                </p>
              </div>
            </div>

            {/* USER NAV */}

            {navItems.map(
              (item) =>
                renderNavButton(
                  item,
                  true
                )
            )}

            {/* ADMIN NAV */}

            {role ===
              "admin" && (
              <>
                <div className="pt-3 pb-1">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Admin Controls
                  </p>
                </div>

                {adminItems.map(
                  (item) =>
                    renderNavButton(
                      item,
                      true,
                      true
                    )
                )}
              </>
            )}

            {/* LOGOUT */}

            <button
              onClick={
                handleLogout
              }
              className="w-full flex items-center justify-center gap-2 mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200"
            >
              <LogOut
                size={16}
              />

              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;