const contactItems = [
  {
    label: "+91 xxxxxxxxxx",
    href: "tel:+91xxxxxxxxxx",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
    ),
  },
  {
    label: "+91 xxxxxxxxxx",
    href: "https://wa.me/91xxxxxxxxxx",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
      </svg>
    ),
  },
  {
    label: "xxxx@gmail.com",
    href: "mailto:xxxx@gmail.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
      </svg>
    ),
  },
];

const Header = () => {
  const selectedLanguage = "मराठी";

  return (
    <header className="border-b border-white/10 bg-white/5 text-slate-100 backdrop-blur-3xl">
      <div className="gp-shell py-3">
        <div className="flex flex-col gap-3 text-xs text-slate-100/80 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1.5 transition hover:text-emerald-200"
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em]">
              <span className="opacity-70">EN</span>
              <span className="opacity-70">HI</span>
              <span className="text-white">{selectedLanguage}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              {["Facebook", "Instagram", "Youtube"].map((network) => (
                <a
                  key={network}
                  href="#"
                  aria-label={network}
                  className="transition hover:text-emerald-300"
                >
                  {network}
                </a>
              ))}
            </div>
            {/* <a href="#contact" className="btn-secondary text-xs">
              त्वरित संपर्क
            </a> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
