export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 border-b border-[#1a1a1a] pb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg mb-3">
              Wolvix Studio
            </div>

            <p className="text-[#888] text-sm mb-4">
              Websites that bring in leads, not just compliments.
            </p>

            <div className="flex gap-2">
              <Social>𝕏</Social>
              <Social>in</Social>
              <Social>ig</Social>
            </div>
          </div>

          {/* Links */}
          <FooterCol
            title="Services"
            items={["Landing pages", "Business sites", "Web apps"]}
          />
          <FooterCol title="Studio" items={["Work", "About", "Contact"]} />
          <FooterCol title="Contact" items={["wolvixstudio@gmail.com"]} />
        </div>

        {/* Bottom */}
        <div className="flex justify-between mt-6 text-xs text-[#333] flex-wrap gap-3">
          <p>© 2025 Wolvix Studio</p>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="font-display text-xs uppercase mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-[#888]">
        {items.map((item, i) => (
          <li key={i} className="hover:text-white cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({ children }) {
  return (
    <div className="w-8 h-8 border border-[#1e1e1e] rounded-md flex items-center justify-center text-[#888] hover:border-[#c8f04c] hover:text-[#c8f04c] cursor-pointer">
      {children}
    </div>
  );
}
