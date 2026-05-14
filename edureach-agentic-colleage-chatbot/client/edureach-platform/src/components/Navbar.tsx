import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CalendarDays, Download, GraduationCap, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { collegeData } from "../data/collegeData";

const primaryLinks = [
  { label: "About", href: "/#about" },
  { label: "Programs", href: "/#courses" },
  { label: "Campus", href: "/#campus" },
  { label: "Placements", href: "/#placements" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);
  const isHome = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-50 border-b border-amber-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon text-white shadow-lg shadow-maroon/20">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-heading text-xl font-bold text-gray-950">{collegeData.identity.name}</p>
            <p className="truncate text-xs uppercase tracking-[0.22em] text-maroon/75">{collegeData.identity.statusLine}</p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {primaryLinks.map((link) => (
            <a key={link.label} href={link.href} className={`text-sm font-semibold transition-colors ${isHome ? "text-gray-700 hover:text-maroon" : "text-gray-500 hover:text-maroon"}`}>
              {link.label}
            </a>
          ))}
          <Link to="/academic-calendar" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 transition-colors hover:text-maroon">
            <CalendarDays className="h-4 w-4" />
            Academic Calendar
          </Link>
          <a
            href="https://sphoorthyautonomous.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gray-700 transition-colors hover:text-maroon"
          >
            Student Login
          </a>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={collegeData.links.brochure}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-maroon/20 bg-white px-4 py-2 text-sm font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
          >
            <Download className="h-4 w-4" />
            Brochure
          </a>
          {user ? (
            <>
              <span className="text-sm text-gray-600">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-maroon transition-colors hover:text-maroon-dark">
                Login
              </Link>
              <Link to="/signup" className="rounded-xl bg-maroon px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setMenuOpen((open) => !open)} className="lg:hidden">
          {menuOpen ? <X className="h-6 w-6 text-gray-800" /> : <Menu className="h-6 w-6 text-gray-800" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-amber-100 bg-white px-4 py-5 lg:hidden">
          <div className="space-y-3">
            {primaryLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={closeMenu} className="block text-sm font-semibold text-gray-700">
                {link.label}
              </a>
            ))}
            <Link to="/academic-calendar" onClick={closeMenu} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <CalendarDays className="h-4 w-4 text-maroon" />
              Academic Calendar
            </Link>
            <a
              href="https://sphoorthyautonomous.in/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="block text-sm font-semibold text-gray-700"
            >
              Student Login
            </a>
            <a
              href={collegeData.links.brochure}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="flex items-center gap-2 text-sm font-semibold text-maroon"
            >
              <Download className="h-4 w-4" />
              Download Brochure
            </a>
          </div>

          <div className="mt-4 border-t border-amber-100 pt-4">
            {user ? (
              <button onClick={handleLogout} className="flex items-center gap-2 rounded-xl bg-maroon px-4 py-2 text-sm font-semibold text-white">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" onClick={closeMenu} className="text-sm font-semibold text-maroon">
                  Login
                </Link>
                <Link to="/signup" onClick={closeMenu} className="rounded-xl bg-maroon px-4 py-2 text-sm font-semibold text-white">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
