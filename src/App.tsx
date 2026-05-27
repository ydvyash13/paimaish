/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { 
  ChevronDown, 
  ArrowRight, 
  Sparkles, 
  ChefHat, 
  FolderKanban, 
  Lightbulb, 
  Layers, 
  Instagram, 
  Linkedin, 
  ShieldCheck, 
  CheckCircle2,
  Compass
} from "lucide-react";

import Navbar from "./components/Navbar";
import Divider from "./components/Divider";
import CostEstimator from "./components/CostEstimator";
import ProjectShowcase from "./components/ProjectShowcase";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import FAQSection from "./components/FAQSection";
import { SERVICES } from "./data";
import heroImage from "./assets/images/hero_interior_1779892769851.png";


export default function App() {
  // Shared prefill state to sync CostEstimator selections with ContactForm values
  const [prefillState, setPrefillState] = useState<{
    bhkType: string;
    packageType: string;
    selectedItems: string[];
    estimatedValue: string;
  } | null>(null);

  const handlePrefillReceived = (data: {
    bhkType: string;
    packageType: string;
    selectedItems: string[];
    estimatedValue: string;
  }) => {
    setPrefillState(data);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // navbar offset height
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

  // Helper function to return service icons dynamically
  const getServiceIcon = (id: string) => {
    switch (id) {
      case "kitchen": 
        return <ChefHat className="w-8 h-8 text-[#C9A84C] stroke-[1.2]" />;
      case "wardrobes": 
        return <FolderKanban className="w-8 h-8 text-[#C9A84C] stroke-[1.2]" />;
      case "ceilings": 
        return <Lightbulb className="w-8 h-8 text-[#C9A84C] stroke-[1.2]" />;
      default: 
        return <Layers className="w-8 h-8 text-[#C9A84C] stroke-[1.2]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1C] overflow-x-hidden selection:bg-[#2D6A6A]/10 selection:text-[#2D6A6A]">
      
      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Elegant Hero Landing Banner */}
      <header className="relative min-h-screen flex items-center justify-start overflow-hidden bg-stone-900 pt-20">
        
        {/* Underlay master render using our unique generated living room asset */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Paimaish Luxury Living Space Design"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none scale-102 filter brightness-[85%]"
          />
          
          {/* Softer, luxury dimming gradient overlay - highly readable contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/95 via-[#1C1C1C]/75 to-transparent sm:to-[#1C1C1C]/25 transition-opacity duration-1000"></div>
          
          {/* Subtle noise layer to give a warm premium plaster appearance */}
          <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#C9A84C_1px,transparent_1px)] [background-size:16px_16px]"></div>
        </div>

        {/* Hero Interactive Text Deck */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16">
          <div className="max-w-2xl text-left space-y-6">
            
            {/* Elegant Golden Mini-Header Accent */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#FAF8F5] font-semibold">
                Bespoke Design, Built for Centuries
              </span>
            </motion.div>

            {/* Display Header in Elegant Serif Typeface */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
              className="font-serif text-4.5xl sm:text-6.5xl lg:text-7.5xl font-light tracking-tight text-[#FAF8F5] leading-[1.08]"
            >
              Creating <span className="italic block mt-1">Things Out of</span> Nothing.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="font-sans text-xs sm:text-sm md:text-base text-[#FAF8F5]/80 leading-relaxed font-light pr-12"
            >
              We design and construct master-tier spaces that represent your soul. Paimaish translates pure residential space parameters into architectural visual symphonies.
            </motion.p>

            {/* Slow Elegant Transited Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
              className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={() => handleScrollToSection("#estimator")}
                className="bg-[#C9A84C] hover:bg-[#b5953e] text-[#1C1C1C] px-8 py-3.5 rounded-sm font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#C9A84C]/15"
              >
                <span>Calculate Design Cost</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => handleScrollToSection("#projects")}
                className="bg-transparent border border-[#FAF8F5]/30 hover:border-white hover:bg-white/5 text-[#FAF8F5] px-8 py-3.5 rounded-sm font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Browse Portfolio</span>
              </button>
            </motion.div>

          </div>
        </div>

        {/* Gentle scroll prompter widget */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 cursor-pointer opacity-75 hover:opacity-100 transition-opacity duration-300"
             onClick={() => handleScrollToSection("#legacy")}
        >
          <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-[#FAF8F5] font-semibold">
            Discover Paimaish
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-[#C9A84C]" />
          </motion.div>
        </div>

      </header>

      {/* 3. Legacy Section (Subtle upward slide-in) */}
      <section id="legacy" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block">
                The Heritage
              </span>
              <h2 className="font-serif text-3.5xl lg:text-5.5xl font-medium tracking-tight text-[#1C1C1C]">
                An 8+ Year Legacy of Quiet Luxury
              </h2>
              <div className="h-[1px] w-16 bg-[#C9A84C]"></div>
              <p className="font-sans text-xs sm:text-sm text-[#1C1C1C]/75 leading-relaxed">
                As a premier design firm born in NCR, Paimaish rejects noisy superficial trends. We emphasize architectural purity, premium timber grids, matte finishes, and warm lighting setups.
              </p>
              <p className="font-sans text-xs sm:text-sm text-[#1C1C1C]/75 leading-relaxed">
                By maintaining integrated factories and millimeter-accurate CNC production pipelines, we deliver a seamless journey from the blueprint layout to the absolute turnkey physical execution.
              </p>
            </motion.div>

            {/* Statistics panel in grid configuration */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-4 lg:gap-6">
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="bg-[#FAF8F5] p-6 rounded-sm border border-[#2D6A6A]/5 hover:border-[#C9A84C]/20 transition-all duration-500 hover:shadow-sm"
              >
                <div className="font-serif text-3.5xl lg:text-4.5xl font-light text-[#2D6A6A]">8+ Years</div>
                <div className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 mt-1.5 font-bold">Design Legacy</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="bg-[#FAF8F5] p-6 rounded-sm border border-[#2D6A6A]/5 hover:border-[#C9A84C]/20 transition-all duration-500 hover:shadow-sm"
              >
                <div className="font-serif text-3.5xl lg:text-4.5xl font-light text-[#2D6A6A]">120+ Units</div>
                <div className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 mt-1.5 font-bold">Villas & Penthouses</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="bg-[#FAF8F5] p-6 rounded-sm border border-[#2D6A6A]/5 hover:border-[#C9A84C]/20 transition-all duration-500 hover:shadow-sm"
              >
                <div className="font-serif text-3.5xl lg:text-4.5xl font-light text-[#2D6A6A]">100%</div>
                <div className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 mt-1.5 font-bold">Millimeter Accuracy</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="bg-[#FAF8F5] p-6 rounded-sm border border-[#2D6A6A]/5 hover:border-[#C9A84C]/20 transition-all duration-500 hover:shadow-sm"
              >
                <div className="font-serif text-3.5xl lg:text-4.5xl font-light text-[#2D6A6A]">10 Years</div>
                <div className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 mt-1.5 font-bold">Full Warranty Support</div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* Elegant Divider between sections */}
      <Divider />

      {/* 4. Luxury Solutions & Services Section */}
      <section id="services" className="py-20 bg-[#FAF8F5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3 font-medium">
              Aesthetic Portfolios
            </span>
            <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
              Bespoke Solutions for Every Dimension
            </h2>
            <div className="h-[1px] w-20 bg-[#C9A84C] mx-auto mb-6"></div>
            <p className="font-sans text-sm md:text-base text-[#1C1C1C]/70 leading-relaxed">
              We specialize in specific high-profile space segments, combining technical carpentry with curated interior items to create seamless visual cohesion.
            </p>
          </div>

          {/* Service items dynamic map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                className="bg-white p-6 md:p-8 rounded-sm shadow-xs border-t-2 border-transparent hover:border-[#C9A84C] hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-6 items-stretch"
              >
                
                {/* Text section (Flex item) */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="mb-4 inline-flex p-3 bg-[#FAF8F5] rounded-full border border-[#2D6A6A]/10 shadow-inner">
                      {getServiceIcon(service.id)}
                    </div>
                    
                    <h3 className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#1C1C1C] mb-2">
                      {service.title}
                    </h3>
                    
                    <p className="font-sans text-xs text-[#1C1C1C]/70 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Specific inclusions checklist */}
                  <div className="pt-3 border-t border-[#1C1C1C]/5">
                    <ul className="space-y-1.5">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A6A] shrink-0" />
                          <span className="font-sans text-[11px] text-[#1C1C1C]/75">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Cover image (Flex item) */}
                <div className="w-full md:w-2/5 shrink-0 min-h-[160px] md:min-h-auto overflow-hidden rounded-xs bg-[#FAF8F5] relative group shadow-inner">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#2D6A6A]/10 mix-blend-multiply opacity-50 group-hover:opacity-0 transition-opacity duration-300"></div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Elegant Divider between services and estimator */}
      <Divider />

      {/* 5. Live Interactive Cost Estimator Selection Section */}
      <CostEstimator onPrefill={handlePrefillReceived} />

      {/* Elegant Divider between cost estimator and projects */}
      <Divider />

      {/* 6. Selected Turnkey Projects */}
      <ProjectShowcase />

      {/* Elegant Divider between projects and testimonials */}
      <Divider />

      {/* 7. Words from Our Patrons / Testimonials */}
      <Testimonials />

      {/* Elegant Divider between testimonials and FAQs */}
      <Divider />

      {/* 8. Process Timelines and FAQs */}
      <FAQSection />

      {/* Elegant Divider between FAQs and Contact */}
      <Divider />

      {/* 9. Secure Booking Consultation Board Inquiry Form */}
      <ContactForm prefillData={prefillState} />

      {/* 10. Warm Signature Footer */}
      <footer className="bg-[#1C1C1C] text-[#FAF8F5] pt-16 pb-12 relative overflow-hidden border-t border-[#2D6A6A]/20">
        
        {/* Subtle background abstract lines */}
        <div className="absolute inset-0 opacity-[0.012] bg-[radial-gradient(#C9A84C_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-[#FAF8F5]/10">
            
            {/* Column 1: Brand & Bio */}
            <div className="space-y-4">
              <span className="font-serif text-2xl font-medium tracking-widest text-white">
                PAIMAISH
              </span>
              <p className="font-sans text-[11px] text-[#C9A84C] uppercase tracking-[0.22em] font-semibold block leading-none">
                Inspiring a Better Living
              </p>
              <p className="font-sans text-xs text-[#FAF8F5]/60 leading-relaxed font-light mt-4">
                NCR's boutique turnkey design studio fabricating fine cabinetry, glass closet profiles, and luxury plaster architectures with quiet sophistication.
              </p>
            </div>

            {/* Column 2: Navigation shortcuts */}
            <div className="space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-widest text-[#C9A84C] font-bold">
                Design Desks
              </h4>
              <div className="flex flex-col gap-2.5 text-xs text-[#FAF8F5]/65 font-light">
                <a href="#services" onClick={(e) => { e.preventDefault(); handleScrollToSection("#services"); }} className="hover:text-[#C9A84C] transition-colors">Modular Cuisines</a>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleScrollToSection("#services"); }} className="hover:text-[#C9A84C] transition-colors">Walk-in Wardrobes</a>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleScrollToSection("#services"); }} className="hover:text-[#C9A84C] transition-colors">Cove False Ceilings</a>
                <a href="#projects" onClick={(e) => { e.preventDefault(); handleScrollToSection("#projects"); }} className="hover:text-[#C9A84C] transition-colors">Bespoke Residences</a>
              </div>
            </div>

            {/* Column 3: Tools & Resources */}
            <div className="space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-widest text-[#C9A84C] font-bold">
                Client Tools
              </h4>
              <div className="flex flex-col gap-2.5 text-xs text-[#FAF8F5]/65 font-light">
                <a href="#estimator" onClick={(e) => { e.preventDefault(); handleScrollToSection("#estimator"); }} className="hover:text-[#C9A84C] transition-colors">Live Cost Estimator</a>
                <a href="#faq" onClick={(e) => { e.preventDefault(); handleScrollToSection("#faq"); }} className="hover:text-[#C9A84C] transition-colors">Design Protocol Timeline</a>
                <a href="#testimonials" onClick={(e) => { e.preventDefault(); handleScrollToSection("#testimonials"); }} className="hover:text-[#C9A84C] transition-colors font-semibold">Words from Patrons</a>
                <a href="#faq" onClick={(e) => { e.preventDefault(); handleScrollToSection("#faq"); }} className="hover:text-[#C9A84C] transition-colors">Frequently Answered (FAQs)</a>
              </div>
            </div>

            {/* Column 4: Experience Galleries and Newsletter */}
            <div className="space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-widest text-[#C9A84C] font-bold">
                Signature Galleries
              </h4>
              <p className="font-sans text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                Paimaish Tower, Golf Course Road, Sector 54, Gurugram.<br />
                Ph: +91 98765 43210
              </p>
              
              {/* Premium Social Handles */}
              <div className="pt-2 flex items-center gap-4">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollToSection("#contact"); }} className="p-2.5 rounded-full bg-[#C9A84C] text-[#1C1C1C] hover:bg-[#FAF8F5] hover:text-[#2D6A6A] transition-all duration-300">
                  <Compass className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#FAF8F5]/45 font-sans font-light gap-4">
            
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} Paimaish Home Renovation & Design Studio Private Ltd. All Privileged Rights Reserved.
            </div>

            <div className="flex gap-6 justify-center md:justify-end">
              <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Material Index Indexing</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Design Guidelines</a>
            </div>

          </div>

        </div>

      </footer>

    </div>
  );
}
