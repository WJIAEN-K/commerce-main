import Link from "next/link";
import LogoSquare from "components/logo-square";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/50 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-900 dark:text-white"
            aria-label="Solo Door Home"
          >
            <LogoSquare size="sm" />
            <span className="font-semibold">Solo Door</span>
          </Link>
          <p className="mt-2 max-w-xs text-slate-600 dark:text-slate-400">
            Premium doors, reliable quality and custom options.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Links</h3>
            <ul className="mt-2 space-y-2">
              <li>
                <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/doors" className="hover:text-sky-600 dark:hover:text-sky-400">
                  Products
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Contact</h3>
            <p className="mt-2">Inquiry: contact@solodoor.com</p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-center text-slate-500 dark:text-slate-500">
            &copy; {currentYear} Solo Door. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
