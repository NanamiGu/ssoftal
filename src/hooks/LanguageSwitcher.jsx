import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
  { code: 'ar', flag: '🇸🇦', label: 'العربية' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const activeLanguage = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  const currentLanguage = LANGUAGES.find((l) => l.code === activeLanguage) ?? LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
    document.documentElement.dir = activeLanguage === 'ar' ? 'rtl' : 'ltr';
  }, [activeLanguage]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleChangeLanguage = async (languageCode) => {
    await i18n.changeLanguage(languageCode);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm font-semibold text-white shadow-sm shadow-black/20 transition hover:border-white/20 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        title="Change language"
        aria-label="Language selector"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <span aria-hidden="true" className="text-base leading-none">
          {currentLanguage.flag}
        </span>
        <span className="min-w-0 truncate text-sm font-semibold tracking-wide">
          {currentLanguage.code.toUpperCase()}
        </span>
        <span
          aria-hidden="true"
          className={`text-xs text-white/70 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 p-1 shadow-2xl shadow-black/40 backdrop-blur-md">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleChangeLanguage(lang.code)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                lang.code === activeLanguage
                  ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-inset ring-emerald-400/20'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              }`}
              role="menuitem"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lg">
                {lang.flag}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-medium">{lang.label}</span>
                <span className="truncate text-xs text-slate-400">{lang.code.toUpperCase()}</span>
              </span>
              {lang.code === activeLanguage && (
                <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-slate-950">
                  Active
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}