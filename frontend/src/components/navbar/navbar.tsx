import { Link, NavLink } from "react-router-dom";
import { assets } from "../../utils/assets";
import { HoverLinks } from "./hover-nav-comp";
import { Menu, ShoppingCart } from "lucide-react";
import { ToggleModeButton } from "../toggle-mode";
import { motion } from "motion/react";
import { useState } from "react";
import { MobileNavbar } from "./mobile-navbar";

// navLinks
interface NavLinks {
  path: string;
  title: string;
}

const navLinks: NavLinks[] = [
  { path: "/", title: "Home" },
  { path: "/collection", title: "Collection" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
];

export const Navbar = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  return (
    <div className="py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/">
        <img
          src={assets.Logo}
          alt="logo_image"
          className="md:h-14 h-8 md:-ml-5 -mt-2"
        />
      </Link>

      {/* Nav links */}
      <div className="md:flex relative hidden">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onMouseEnter={() => setHovered(link.path)}
            onMouseLeave={() => setHovered(null)}
            className={({ isActive }) =>
              `relative px-5 py-2 hover:text-primary text-sm font-semibold text-muted-foreground z-10 ${isActive ? "text-primary" : ""}`
            }
          >
            {hovered === link.path && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 bg-muted-foreground/20"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{link.title}</span>
          </NavLink>
        ))}
      </div>

      {/* Icons */}
      <div className="flex items-center gap-4">
        <div className="hidden md:block ">
          <HoverLinks />
        </div>

        <Link
          to="/cart"
          className="flex items-center gap-2 py-1 text-muted-foreground hover:text-primary transition-all relative"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="p-1 text-xs font-semibold text-red-400 absolute -top-3 -right-2">
            13
          </span>
        </Link>

        <ToggleModeButton />

        {/* Mobile menu icon */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-muted-foreground"
        >
          <Menu />
        </button>
      </div>

      <MobileNavbar open={open} onClose={() => setOpen(false)} />
    </div>
  );
};
