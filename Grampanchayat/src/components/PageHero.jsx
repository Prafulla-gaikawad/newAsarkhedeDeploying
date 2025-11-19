const PageHero = ({ title, subtitle, image }) => {
  return (
    <section className="relative py-10 sm:py-14">
      <div className="gp-shell">
        <div className="relative h-[260px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40 md:h-[360px]">
          <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30"></div>
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
            {subtitle && (
              <span className="gp-pill text-[11px] tracking-[0.4em] text-white/80">{subtitle}</span>
            )}
            <h1 className="mt-4 text-3xl font-bold md:text-5xl">{title}</h1>
            <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.6em] text-white/60">
              <span className="inline-flex h-px w-12 bg-white/40"></span>
              आसारखेडे
              <span className="inline-flex h-px w-12 bg-white/40"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;

