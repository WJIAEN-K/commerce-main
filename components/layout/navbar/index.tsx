import CartModal from "components/cart/modal";
import LogoSquare from "components/logo-square";
import Link from "next/link";
import { Suspense } from "react";
import { LocaleSwitcher } from "../locale-switcher";
import MobileMenu from "./mobile-menu";

export type NavItem = { href: string; label: string };

export function Navbar({ navItems }: { navItems: NavItem[] }) {
  const homeLabel = navItems.find((n) => n.href === "/")?.label ?? "Home";
  return (
    <nav
      className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 lg:px-6"
      aria-label="Main navigation"
    >
      <div className="flex w-full items-center gap-4">
        <div className="block flex-none md:hidden">
          <Suspense fallback={null}>
            <MobileMenu navItems={navItems} />
          </Suspense>
        </div>
        <Link
          href="/"
          prefetch={true}
          className="mr-2 flex flex-shrink-0 items-center gap-2 md:mr-6"
          aria-label={homeLabel}
        >
          <LogoSquare />
          <span className="text-lg font-semibold text-slate-900 dark:text-white">
            Solo Door
          </span>
        </Link>
        <ul className="hidden gap-6 text-sm md:flex md:items-center">
          {navItems.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                prefetch={true}
                className="text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-3">
          <LocaleSwitcher />
          <CartModal />
        </div>
      </div>
    </nav>
  );
}
