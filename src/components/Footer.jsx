import { useLang } from "../i18n";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {t.name} · {t.role}
        </p>
        <p>{t.footer}</p>
      </div>
    </footer>
  );
};

export default Footer;
