import { NavLink } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader } from "../ui/sheet";
import { assets } from "../../utils/assets";
import {
  Award,
  Folder,
  Globe,
  Home,
  LibraryBig,
  LogOut,
  User,
  type LucideIcon,
} from "lucide-react";
// navLinks
interface NavLinks {
  path: string;
  title: string;
  icon: LucideIcon;
}

const navLinks: NavLinks[] = [
  { path: "/", title: "Home", icon: Home },
  { path: "/profile", title: "Profile", icon: User },
  { path: "/orders", title: "Orders", icon: Folder },
  { path: "/collection", title: "Collection", icon: LibraryBig },
  { path: "/about", title: "About", icon: Award },
  { path: "/contact", title: "Contact", icon: Globe },
  { path: "/logout", title: "Logout", icon: LogOut },
];

interface MobileNavbarProps {
  open: boolean;
  onClose: () => void;
}

export const MobileNavbar = ({ open, onClose }: MobileNavbarProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b">
          <img src={assets.Logo} alt="logo_image" className=" w-28" />
        </SheetHeader>
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `px-6 py-2 rounded-md flex gap-2 items-center text-sm font-medium ${
                isActive
                  ? "text-primary bg-muted-foreground/10"
                  : "text-muted-foreground"
              }`
            }
          >
            <link.icon className="shrink-0 h-4 w-4" />
            {link.title}
          </NavLink>
        ))}
      </SheetContent>
    </Sheet>
  );
};
