import { useLang } from "../i18n";

const Experience = () => {
  const { t } = useLang();
  const s = t.experienceSection;

  return (
    <section id="experience" className="section border-t border-line bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <div>
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="section-title">{s.title}</h2>
          <p className="mt-4 text-[16px] leading-[1.75] sm:text-[18px]">{s.lead}</p>

          <h3 className="mt-10 text-[13px] font-semibold uppercase tracking-[0.05em] text-brand">{s.education}</h3>
          <ul className="mt-3 space-y-4">
            {t.education.map((item) => (
              <li key={item.title}>
                <p className="text-[16px] font-medium text-ink">{item.title}</p>
                <p className="text-[15px]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <ol className="relative border-s border-line">
          {t.experience.map((job) => (
            <li key={job.period} className="relative pb-9 ps-6 last:pb-0 sm:ps-8">
              <span aria-hidden="true" className="absolute -start-[6px] top-[7px] h-[11px] w-[11px] rounded-full border-2 border-white bg-brand" />
              <p className="font-mono text-[13px] text-muted">{job.period}</p>
              <h3 className="mt-1 text-[19px] font-semibold">{job.title}</h3>
              <p className="text-[15px] font-medium text-brand">{job.place}</p>
              <p className="mt-2 max-w-[600px] text-[16px] leading-[1.7]">{job.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
