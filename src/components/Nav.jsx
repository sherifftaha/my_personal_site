import { useState } from "react";
import { profile } from "../data";
import { useLang } from "../i18n";

const Nav = () => {
  const [open, setOpen] = useState(false);
  const { lang, t, toggle } = useLang();

  const langButton = (extra = "") => (
    <button
      type="button"
      onClick={toggle}
      lang={lang === "ar" ? "en" : "ar"}
      aria-label={t.ui.switchLabel}
      className={`rounded-[10px] border border-line bg-white px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:border-muted ${extra}`}
    >
      {t.ui.switchTo}
    </button>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/90 backdrop-blur">
      <nav className="container-page flex items-center justify-between gap-3 py-4" aria-label="Main">
        <a href="#top" className="text-[18px] font-semibold text-ink">
          {t.name}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {t.navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-[15px] text-body transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
          {profile.cv ? (
            <a href={profile.cv} download className="rounded-[10px] border border-line bg-white px-[18px] py-[10px] text-[15px] font-medium text-ink transition-colors hover:border-muted">
              {t.ui.downloadCv}
            </a>
          ) : null}
          {langButton("py-[10px]")}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {langButton()}
          <button
            type="button"
            className="rounded-[10px] border border-line bg-white px-4 py-2 text-[15px] font-medium text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? t.ui.close : t.ui.menu}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <div className="container-page flex flex-col py-2">
            {t.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="border-b border-line/70 py-4 text-[16px] text-ink last:border-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {profile.cv ? (
              <a href={profile.cv} download className="py-4 text-[16px] font-medium text-brand">
                {t.ui.downloadCv}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Nav;
