import {
  Mail,
  Phone,
  MapPin
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter
} from "react-icons/fa";

import {
  useNavigate
} from "react-router-dom";

function Footer() {
  const navigate =
    useNavigate();

  return (
    <footer className="mt-10 border-t border-slate-200 bg-slate-950 text-white">
      {/* MAIN */}

      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {/* BRAND */}

          <div className="space-y-4">
            <div
              onClick={() =>
                navigate("/")
              }
              className="cursor-pointer select-none w-fit"
            >
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                <span className="text-green-400">
                  Medi
                </span>

                <span className="text-white">
                  Care
                </span>

                <span className="text-green-500">
                  +
                </span>
              </h1>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted online pharmacy platform for secure medicine management and seamless healthcare purchases.
            </p>

            {/* TRUST BADGE */}

            <div className="inline-flex items-center gap-2 rounded-xl border border-green-900 bg-green-950/40 px-3 py-2 text-[11px] font-semibold text-green-400">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Secure Healthcare Platform
            </div>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h2>

            <ul className="space-y-3">
              {[
                {
                  name: "Home",
                  path: "/"
                },

                {
                  name: "Medicines",
                  path:
                    "/medicines"
                },

                {
                  name: "Cart",
                  path: "/cart"
                },

                {
                  name: "Admin",
                  path:
                    "/admin-dashboard"
                }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() =>
                      navigate(
                        link.path
                      )
                    }
                    className="text-sm text-slate-400 hover:text-green-400 transition-all duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact
            </h2>

            <div className="space-y-4">
              {/* PHONE */}

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-green-400" />
                </div>

                <div>
                  <p className="text-[11px] text-slate-500 mb-1">
                    Phone
                  </p>

                  <p className="text-sm text-slate-300">
                    +91 9876543210
                  </p>
                </div>
              </div>

              {/* EMAIL */}

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-green-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 mb-1">
                    Email
                  </p>

                  <p className="text-sm text-slate-300 break-all">
                    support@medicare.com
                  </p>
                </div>
              </div>

              {/* LOCATION */}

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-green-400" />
                </div>

                <div>
                  <p className="text-[11px] text-slate-500 mb-1">
                    Location
                  </p>

                  <p className="text-sm text-slate-300">
                    Madurai,
                    Tamil Nadu
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SOCIAL */}

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Follow Us
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-sm">
              Stay connected with healthcare updates and medicine availability.
            </p>

            <div className="flex items-center gap-3">
              {/* FACEBOOK */}

              <button className="w-10 h-10 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-green-600 hover:border-green-600 flex items-center justify-center transition-all duration-300 hover:scale-105">
                <FaFacebookF
                  size={15}
                />
              </button>

              {/* INSTAGRAM */}

              <button className="w-10 h-10 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-green-600 hover:border-green-600 flex items-center justify-center transition-all duration-300 hover:scale-105">
                <FaInstagram
                  size={15}
                />
              </button>

              {/* TWITTER */}

              <button className="w-10 h-10 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-green-600 hover:border-green-600 flex items-center justify-center transition-all duration-300 hover:scale-105">
                <FaTwitter
                  size={15}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] sm:text-xs text-slate-500 text-center sm:text-left">
            © 2026 MediCare+.
            All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs text-slate-500">
            <button className="hover:text-green-400 transition">
              Privacy Policy
            </button>

            <button className="hover:text-green-400 transition">
              Terms
            </button>

            <button className="hover:text-green-400 transition">
              Support
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;