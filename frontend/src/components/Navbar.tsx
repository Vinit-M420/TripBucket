import { useState, useEffect, useRef, useCallback } from "react";
import { Bars } from "../assets/bars";
import { ChevronDown, CircleUser, X } from 'lucide-react';
import ProfileDropDown from "./ProfileDropdown";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LogoutOverlay from "./ui/LogoutOverlay";
import { useDismiss } from "../lib/useDismiss";

const API_BASE = import.meta.env.VITE_API_URL;

// Long enough for the overlay to fade in and be read before the page behind it changes
const LOGOUT_DELAY = 800;

const Navbar = () => {
  const location = useLocation(); // Get current route
  const [toggleNavbar, setToggleNavbar] = useState(false);
  const [toggleProfileDropdown, setToggleProfileDropdown] = useState(false);
  const [userFname, setUserFname] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const closeProfile = useCallback(() => setToggleProfileDropdown(false), []);
  const closeMobileMenu = useCallback(() => setToggleNavbar(false), []);
  useDismiss(profileRef, toggleProfileDropdown, closeProfile);
  useDismiss(mobileMenuRef, toggleNavbar, closeMobileMenu);

  // const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isTripOrContentPage = location.pathname.includes('/trip') || location.pathname.includes('/content')
          || location.pathname.includes('/profile')  ;
  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(`${API_BASE}/api/v1/user/get`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("token")}`,
          },
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Backend error:", errorText);
          throw new Error("Failed to fetch user");
        }

        const userdata = await response.json();
        setUserFname(userdata.response.firstName);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    }

    if (localStorage.getItem("token") && isTripOrContentPage) {
      fetchUser();
    }
  }, [location.pathname, isTripOrContentPage]); 

  const handleLogout = () => {
    // Log out straight away, so closing the tab during the animation can't leave the user logged in
    localStorage.removeItem("token");
    closeProfile();
    setIsLoggingOut(true);

    setTimeout(() => {
      window.dispatchEvent(new Event("storage")); // tells App that the token is gone
      navigate("/");
      window.scrollTo({ top: 0, behavior: "instant" });
      setUserFname("");
      setIsLoggingOut(false);
    }, LOGOUT_DELAY);
  };

  const brand = (
    <Link to="/" translate="no" onClick={() => setToggleNavbar(false)}
      className="flex items-center gap-2.5 rounded-lg text-xl md:text-2xl font-semibold tracking-tight text-green-950">
      <img src="/favicon.svg" alt="" width={32} height={32} className="size-8" />
      TripBucket
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 bg-stone-100 shadow-[0_1px_0] shadow-green-800/15">
      <div className="mx-auto flex min-h-16 md:min-h-20 max-w-6xl items-center justify-between gap-4 px-5">
        {brand}

        {/* Log in and sign up only show on the landing page */}
        {isHeroPage && (
          <>
            <nav aria-label="Account" className="hidden md:flex items-center gap-3">
              <Link to="/login" className="btn btn-secondary">Log In</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </nav>
            <button type="button" className="icon-btn md:hidden" aria-label="Open menu" aria-expanded={toggleNavbar}
              onClick={() => setToggleNavbar(true)}>
              <Bars />
            </button>
          </>
        )}

        {/* Profile menu on trip and content pages */}
        {isTripOrContentPage && (
          <div ref={profileRef} className="relative min-w-0">
            <button type="button" aria-expanded={toggleProfileDropdown}
              className="flex min-h-11 max-w-full items-center gap-2 rounded-xl px-2.5 font-medium text-green-950 transition-colors duration-200 hover:bg-green-100 md:text-lg"
              onClick={() => setToggleProfileDropdown(!toggleProfileDropdown)}>
              <CircleUser className="size-6 shrink-0" aria-hidden="true" />
              <span className="truncate">Hi {userFname}</span>
              <ChevronDown aria-hidden="true"
                className={`size-5 shrink-0 transition-transform duration-200 ${toggleProfileDropdown ? 'rotate-180' : ''}`} />
            </button>
            {toggleProfileDropdown && <ProfileDropDown onClose={closeProfile} onLogout={handleLogout} />}
          </div>
        )}
      </div>

      {toggleNavbar && (
        <div ref={mobileMenuRef} className="fixed inset-0 z-50 bg-stone-100 md:hidden">
          <div className="flex min-h-16 items-center justify-between px-5">
            {brand}
            <button type="button" className="icon-btn" aria-label="Close menu" autoFocus onClick={closeMobileMenu}>
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Account" className="mx-auto mt-8 flex max-w-xs flex-col gap-3 px-5">
            <Link to="/login" className="btn btn-secondary" onClick={closeMobileMenu}>Log In</Link>
            <Link to="/signup" className="btn btn-primary" onClick={closeMobileMenu}>Sign Up</Link>
          </nav>
        </div>
      )}
      <LogoutOverlay open={isLoggingOut} />
    </header>
  );
};

export default Navbar;
