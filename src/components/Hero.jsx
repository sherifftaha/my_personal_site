import { useLang } from "../i18n";

const Hero = () => {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section id="top" className="container-page grid items-center gap-8 pb-12 pt-8 sm:pt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-[72px] lg:pb-20 lg:pt-[72px]">
      <div>
        <p className="text-[14px] font-medium tracking-[0.02em] text-brand">{t.role}</p>
        <h1 className="mt-4 text-[33px] font-semibold leading-[1.14] tracking-[-0.02em] sm:text-[44px] lg:mt-5 lg:text-[52px]">
          {h.before}
          <span className="highlight">{h.highlight}</span>
          {h.after}
        </h1>
        <p className="mt-4 max-w-[520px] text-[16px] leading-[1.75] sm:text-[18px] lg:mt-6">{h.lead}</p>
        <div className="mt-6 flex flex-wrap gap-3 sm:gap-[14px] lg:mt-[34px]">
          <a href="#case-studies" className="btn-primary">{h.primary}</a>
          <a href="#contact" className="btn-secondary">{h.secondary}</a>
        </div>
      </div>

      <aside className="card overflow-hidden shadow-card" aria-label={h.labelAria}>
        <div className="flex justify-between border-b border-line bg-tint px-[22px] py-[14px] font-mono text-[12px] tracking-[0.06em] text-body">
          <span>{h.labelTitle}</span>
          <span>{h.labelNo}</span>
        </div>
        <p className="px-[22px] pb-1 pt-5 text-[25px] font-semibold text-ink sm:text-[30px]">
          <span dir="ltr" lang="en">Rx <span className="text-plum">Odoo</span></span>
        </p>
        <dl className="px-[22px] pb-[14px] pt-[6px]">
          {t.label.map((row) => (
            <div key={row.term} className="grid grid-cols-[96px_1fr] border-b border-[#edf1ef] py-[11px] text-[14px] last:border-0 sm:grid-cols-[110px_1fr] sm:py-[13px] sm:text-[15px]">
              <dt className="text-muted">{row.term}</dt>
              <dd className="font-medium text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-line bg-[#fafbfa] px-[22px] py-[14px] text-[13px] text-body">{h.labelUse}</p>
      </aside>
    </section>
  );
};

export default Hero;
