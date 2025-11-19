const Footer = () => {
  const mainMenu = [
    { label: 'होम', link: '#home' },
    { label: 'आमच्याबद्दल', link: '#about' },
    { label: 'फोटो गॅलरी', link: '#gallery' },
    { label: 'न्युज/अपडेट्स', link: '#news' },
    { label: 'संपर्क साधा', link: '#contact' },
  ];

  const otherMenu = [
    { label: 'पुरस्कार / यशोगाथा', link: '#awards' },
    { label: 'पर्यटन स्थळ', link: '#tourism' },
    { label: 'मंदिर', link: '#temple' },
    { label: 'आरोग्य दवाखाने', link: '#health' },
    { label: 'शाळा', link: '#school' },
  ];

  const importantSites = [
    'india.gov.in',
    'maharashtra.gov.in',
    'mahapanchayat.com',
    'pmkisan.gov.in',
  ];

  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80 py-12 text-white">
      <div className="gp-shell space-y-10">
        <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr,0.8fr]">
          <div className="glass-panel p-6">
            <p className="text-xl font-semibold">आसारखेडे ग्रामपंचायत</p>
            <p className="mt-3 text-sm text-white/70">
              एक समृद्ध व शांत गाव, जिथे शेती, परंपरा आणि एकतेला महत्त्व दिले जाते. ग्रामस्थांचा सहभाग आणि पारदर्शक
              प्रशासन हीच आमची ओळख.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/80">
              <a href="tel:+91xxxxxxxxxx" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                📞 +91 xxxxxxxxxx
              </a>
              <a href="mailto:xxxx@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                ✉️ xxxx@gmail.com
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.35em] text-white/60">
              {['Facebook', 'Instagram', 'Youtube'].map((network) => (
                <a key={network} href="#" className="rounded-full border border-white/10 px-4 py-1 transition hover:border-white/30">
                  {network}
                </a>
              ))}
            </div>
          </div>
          <div className="glass-panel p-6">
            <p className="text-lg font-semibold">मुख्य मेनू</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {mainMenu.map((item) => (
                <li key={item.label}>
                  <a href={item.link} className="transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel p-6">
            <p className="text-lg font-semibold">इतर मेनू</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {otherMenu.map((item) => (
                <li key={item.label}>
                  <a href={item.link} className="transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glass-panel border border-white/10 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold">महत्वाच्या वेबसाईट</p>
              <p className="text-sm text-white/70">सरकारी व स्थानिक सुविधांच्या जलद दुवे</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              {importantSites.map((site) => (
                <a key={site} href="#" className="rounded-full border border-white/10 px-4 py-2 text-white/70 transition hover:border-emerald-300/50 hover:text-white">
                  {site}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/60 md:flex md:items-center md:justify-between">
          <p>Copyright © 2025 Vadalibhoi Gram Panchayat. All Rights Reserved</p>
          <p className="mt-3 md:mt-0">डिजिटल ग्रामविकास • पारदर्शकता • सहभाग</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

