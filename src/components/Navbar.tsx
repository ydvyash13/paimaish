import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, SunMoon } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Bespoke Services", href: "#services" },
    { label: "Design Portfolio", href: "#projects" },
    { label: "Cost Estimator", href: "#estimator" },
    { label: "Patrons", href: "#testimonials" },
    { label: "FAQs", href: "#faq" },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#2D6A6A]/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Tagline Title */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex flex-col focus:outline-none group"
          >
            <span className="font-serif text-2xl lg:text-3xl font-medium tracking-widest text-[#1C1C1C] group-hover:text-[#2D6A6A] transition-colors duration-500">
              PAIMAISH
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#C9A84C] font-semibold mt-0.5 leading-none transition-all duration-500">
              Inspiring a Better Living
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-7">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(item.href);
                  }}
                  className="font-sans text-xs uppercase tracking-widest text-[#1C1C1C]/70 hover:text-[#2D6A6A] font-medium transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A84C] hover:after:w-full after:transition-all after:duration-500"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Live Estimator CTA */}
            <button
              onClick={() => handleScrollTo("#estimator")}
              className="bg-[#2D6A6A] hover:bg-[#204e4e] text-[#FAF8F5] px-5 py-2.5 rounded-sm font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 flex items-center gap-2 hover:shadow-md border border-transparent hover:border-[#C9A84C]/20"
            >
              <span>Instant Cost Estimator</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A84C]" />
            </button>
          </div>

          {/* Mobile Hamburg Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1C1C1C] hover:text-[#2D6A6A] p-2 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAF8F5] border-b border-[#2D6A6A]/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.6 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(item.href);
                    }}
                    className="block font-sans text-sm uppercase tracking-widest text-[#1C1C1C]/80 hover:text-[#2D6A6A] font-semibold py-2"
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.05 + 0.1, duration: 0.6 }}
                className="pt-2"
              >
                <button
                  onClick={() => handleScrollTo("#estimator")}
                  className="w-full bg-[#2D6A6A] text-white py-3 px-4 rounded-sm font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
                >
                  <span>Instant Cost Estimator</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A84C]" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
