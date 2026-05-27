import Link from "next/link";
import { mainMenu } from "@/constants/menu";

export function Navbar() {
  return (
    <nav className="hidden items-center gap-7 lg:flex" aria-label="Menu chính">
      {mainMenu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-slate-700 transition hover:text-brand-700"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
