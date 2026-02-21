import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

const links = [
  { label: ".sobre()", href: "#sobre" },
  { label: ".skills()", href: "#skills" },
  { label: ".experiencia()", href: "#experiencia" },
  { label: ".formacao()", href: "#formacao" },
  { label: ".contato()", href: "#contato" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass" : "bg-transparent"}`}>
      <div className="container mx-auto px-6 lg:px-16 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold text-primary">
          <Terminal className="w-4 h-4" />
          <span>antoniocarlos.dev</span>
        </a>

        <ul className="hidden md:flex gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass px-6 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
