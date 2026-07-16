import { useState } from "react"
import { useTranslation } from "react-i18next"
import LanguageSwitcher from "../hooks/LanguageSwitcher"

const links = [
  { key: "nav.home", href: "#home" },
  { key: "nav.about", href: "#about" },
  { key: "nav.services", href: "#services" },
  { key: "nav.contact", href: "#contact" },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation("home")

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-white">
          <img
            src="/logo.svg"
            alt={t("brandLogoAlt")}
            className="h-9 w-auto brightness-0 invert"
          />
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {t(link.key)}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {t("cta.bookDemo")}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-slate-300 transition hover:bg-white/5 hover:text-white md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">{t("menu.toggle")}</span>
          {isMenuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-6 w-6">
              <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-6 w-6">
              <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      <div id="mobile-menu" className={`${isMenuOpen ? "block" : "hidden"} border-t border-white/10 px-4 pb-4 md:hidden sm:px-6`}>
        <div className="flex flex-col gap-1 pt-3">
          <div className="mb-2">
            <LanguageSwitcher />
          </div>
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="rounded-xl px-4 py-3 text-base font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              {t(link.key)}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 rounded-xl bg-emerald-500 px-4 py-3 text-center text-base font-semibold text-slate-950 transition hover:bg-emerald-400"
            onClick={() => setIsMenuOpen(false)}
          >
            {t("cta.bookDemo")}
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar