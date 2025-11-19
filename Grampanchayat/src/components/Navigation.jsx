import { useState } from "react";
import logo from "../images/logo.png";

const Navigation = ({ onOpenComplaint }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "होम", link: "#home" },
    { label: "आमच्याबद्दल", link: "#about" },
    { label: "न्युज/अपडेट्स", link: "#news" },
    { label: "पुरस्कार / यशोगाथा", link: "#awards" },
    { label: "पर्यटन स्थळ", link: "#tourism" },
    { label: "फोटो गॅलरी", link: "#gallery" },
    {
      label: "इतर",
      submenu: [
        // { label: "मंदिर", link: "#temple" },
        // { label: "शाळा", link: "#school" },
        { label: "गावाची माहिती", link: "#village-info" },
        { label: "Admin", link: "#admin-login" },
      ],
    },
  ];

  return (
    <nav className="sticky top-0 z-40 py-4 backdrop-blur-3xl">
      <div className="gp-shell">
        <div className="glass-panel border border-white/10 px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-400 via-emerald-300 to-sky-400 shadow-lg shadow-emerald-500/30">
                <img src={logo} alt="शिंदे ग्रामपंचायत लोगो" className="h-10 w-10 object-contain" />
              </div>
              <div>
                <p className="text-base font-semibold text-white md:text-lg">आसारखेडे ग्रामपंचायत</p>
                <p className="text-xs text-white/70">तालुका-चांदवड, जिल्हा-नाशिक</p>
              </div>
            </div>
            <button
              className="text-white md:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            <div className="hidden items-center gap-6 md:flex">
              <ul className="flex items-center gap-5 text-sm font-medium text-white/80">
                {menuItems.map((item) => (
                  <li key={item.label} className="relative group">
                    <a
                      href={item.link || "#"}
                      className="inline-flex items-center gap-1 py-2 transition hover:text-emerald-300"
                    >
                      {item.label}
                      {item.submenu && (
                        <svg className="h-3 w-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                        </svg>
                      )}
                    </a>
                    {item.submenu && (
                      <ul className="absolute left-0 mt-3 w-48 rounded-xl border border-white/10 bg-slate-900/90 p-2 opacity-0 shadow-xl shadow-black/30 backdrop-blur-xl transition duration-200 group-hover:opacity-100">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.link}
                              className="block rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/5"
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <button onClick={onOpenComplaint} className="btn-primary text-sm">
                <span>तक्रार नोंदवा</span>
              </button>
            </div>
          </div>
          {isMenuOpen && (
            <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
              <ul className="space-y-2 text-sm text-white/80">
                {menuItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.link || "#"}
                      className="block rounded-lg px-3 py-2 transition hover:bg-white/5"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                    {item.submenu && (
                      <ul className="mt-1 space-y-1 rounded-lg bg-white/5 p-2 text-white/70">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.link}
                              className="block rounded-md px-3 py-1 text-xs transition hover:bg-white/10"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenComplaint();
                }}
                className="btn-primary mt-4 w-full text-sm"
              >
                तक्रार नोंदवा
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
