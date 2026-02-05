import {
  LogOut,
  ShoppingBag,
  User,
  User2,
  type LucideIcon,
} from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { Link } from "react-router-dom";

type HoverLinkItem = {
  icon: LucideIcon;
  title: string;
  path: string;
};

const hoverLinks: HoverLinkItem[] = [
  {
    title: "Profile",
    path: "/profile",
    icon: User2,
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ShoppingBag,
  },
  {
    title: "Logout",
    path: "/logout",
    icon: LogOut,
  },
];

export const HoverLinks = () => {
  return (
    <HoverCard>
      <HoverCardTrigger className="cursor-pointer text-muted-foreground hover:text-primary duration-300 transition-all">
        <User className="w-5 h-5" />
      </HoverCardTrigger>

      <HoverCardContent className="mr-5 mt-4 bg-transparent">
        <div className="flex flex-col gap-2">
          {hoverLinks.map((link) => (
            <Link
              key={link.title}
              to={link.path}
              className="flex text-sm items-center gap-2 py-1 text-muted-foreground hover:text-primary duration-300 transition-all ease-in-out font-semibold border-b"
            >
              <link.icon className="shrink-0 h-4 w-4" />
              <span>{link.title}</span>
            </Link>
          ))}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
