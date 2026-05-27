import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calculator, 
  ChefHat, 
  Maximize2, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Bookmark,
  Gem,
  Cpu,
  BookmarkCheck,
  ShieldCheck,
  Info
} from "lucide-react";
import { 
  BHK_CONFIGS, 
  ESTIMATOR_ITEMS, 
  QUALITY_PACKAGES, 
  QualityPackage, 
  SpacePriceConfig, 
  EstimatorItem 
} from "../data";

// Type definitions for our props
interface CostEstimatorProps {
  onPrefill: (prefillData: {
    bhkType: string;
    packageType: string;
    selectedItems: string[];
    estimatedValue: string;
  }) => void;
}

export default function CostEstimator({ onPrefill }: CostEstimatorProps) {
  // 1. Selector states
  const [selectedBhk, setSelectedBhk] = useState<string>("3-bhk");
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "kitchen",
    "wardrobe-master",
    "living-styling",
    "ceiling-lighting"
  ]);
  const [selectedPackage, setSelectedPackage] = useState<"classic" | "premium" | "bespoke">("premium");
  const [showItemizedDetails, setShowItemizedDetails] = useState(false);
  const [isPrefilled, setIsPrefilled] = useState(false);

  // 2. Calculations
  const bhkConfig = BHK_CONFIGS[selectedBhk];
  const pkgConfig = QUALITY_PACKAGES.find(p => p.id === selectedPackage) || QUALITY_PACKAGES[1];

  const calculateItemCost = (item: EstimatorItem) => {
    return Math.round(item.baseCost * bhkConfig.multiplier * pkgConfig.multiplier);
  };

  const totalEstimate = selectedItems.reduce((acc, itemId) => {
    const item = ESTIMATOR_ITEMS.find(i => i.id === itemId);
    if (item) {
      return acc + calculateItemCost(item);
    }
    return acc;
  }, 0);

  // Format currency
  const formatINR = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleToggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      // Keep at least one item selected
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter(item => item !== id));
      }
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handlePrefillClick = () => {
    const dataSummary = {
      bhkType: bhkConfig.name,
      packageType: pkgConfig.name,
      selectedItems: selectedItems.map(id => ESTIMATOR_ITEMS.find(i => i.id === id)?.name || ""),
      estimatedValue: formatINR(totalEstimate)
    };
    onPrefill(dataSummary);
    setIsPrefilled(true);
    
    // Reset confirmation status after a delay
    setTimeout(() => {
      setIsPrefilled(false);
    }, 4000);

    // Smooth scroll down to contact section
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Helper icons selector
  const itemIcon = (iconName: string) => {
    switch (iconName) {
      case "chef-hat": return <ChefHat className="w-5 h-5" />;
      case "wardrobe": return <Layers className="w-5 h-5 text-emerald-700" />;
      case "closet": return <Maximize2 className="w-5 h-5" />;
      case "armchair": return <Sparkles className="w-5 h-5 text-amber-600" />;
      default: return <Calculator className="w-5 h-5" />;
    }
  };

  return (
    <section id="estimator" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative subtle grid background */}
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#2D6A6A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3">
            Real-time Valuation Tool
          </span>
          <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
            Calculate Your Interior Budget Live
          </h2>
          <div className="h-[1px] w-20 bg-[#C9A84C] mx-auto mb-6"></div>
          <p className="font-sans text-sm md:text-base text-[#1C1C1C]/70 leading-relaxed">
            Configure your residence, choose custom features, and instantly compare premium tiers. Our algorithm calibrates against standard luxury indexes to provide an authentic, itemized valuation.
          </p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left panel: Inputs (Columns 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Layout Selection */}
            <div className="bg-white p-6 lg:p-8 rounded-sm shadow-xs border border-natural-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-7 rounded-full bg-[#2D6A6A]/10 text-[#2D6A6A] flex items-center justify-center text-xs font-bold">1</div>
                <h3 className="font-serif text-lg lg:text-xl font-medium text-[#1C1C1C]">
                  Select Property Dimension
                </h3>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(BHK_CONFIGS).map(([key, value]) => {
                  const isCurSelected = selectedBhk === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedBhk(key)}
                      className={`text-left p-3.5 rounded-xs border transition-all duration-300 focus:outline-none ${
                        isCurSelected 
                          ? "border-[#2D6A6A] bg-white text-[#1C1C1C] shadow-xs ring-1 ring-[#2D6A6A]/50" 
                          : "border-[#1C1C1C]/10 hover:border-[#2D6A6A]/30 text-[#1C1C1C]/80 bg-transparent hover:bg-white/50"
                      }`}
                    >
                      <div className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#C9A84C] mb-1">
                        {key.replace("-", " ")}
                      </div>
                      <div className="font-serif text-sm font-semibold truncate">
                        {value.name.split(" ")[0]} {value.name.split(" ")[1] || ""}
                      </div>
                      <div className="font-sans text-[10px] text-[#1C1C1C]/55 mt-1.5 flex items-center justify-between">
                        <span>Avg. {value.baseSqFt} Sq Ft</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Custom Elements Selection */}
            <div className="bg-white p-6 lg:p-8 rounded-sm shadow-xs border border-natural-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-7 h-7 rounded-full bg-[#2D6A6A]/10 text-[#2D6A6A] flex items-center justify-center text-xs font-bold">2</div>
                <h3 className="font-serif text-lg lg:text-xl font-medium text-[#1C1C1C]">
                  Choose Elements to Design
                </h3>
              </div>
              <p className="font-sans text-[11px] text-[#1C1C1C]/60 mb-6 ml-10">
                Pick the areas you want included in your custom design project.
              </p>
              
              <div className="space-y-3">
                {ESTIMATOR_ITEMS.map((item) => {
                  const isChecked = selectedItems.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleItem(item.id)}
                      className={`flex items-center justify-between p-4 rounded-xs border transition-all duration-300 cursor-pointer ${
                        isChecked 
                          ? "border-[#2D6A6A] bg-white shadow-xs" 
                          : "border-[#1C1C1C]/5 hover:border-[#1C1C1C]/15 bg-transparent hover:bg-white/40"
                      }`}
                    >
                      <div className="flex items-start gap-3.5 pr-2">
                        <div className={`mt-0.5 p-2 rounded-full ${isChecked ? "bg-[#2D6A6A]/10 text-[#2D6A6A]" : "bg-neutral-100 text-[#1C1C1C]/50"}`}>
                          {itemIcon(item.icon)}
                        </div>
                        <div>
                          <h4 className={`font-sans text-xs md:text-sm font-semibold uppercase tracking-wider ${isChecked ? "text-[#2D6A6A]" : "text-[#1C1C1C]"}`}>
                            {item.name}
                          </h4>
                          <p className="font-sans text-[11px] text-[#1C1C1C]/60 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-[11px] font-bold text-[#1C1C1C]/55">
                          {formatINR(calculateItemCost(item))}
                        </span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isChecked 
                            ? "bg-[#2D6A6A] border-[#2D6A6A] text-white" 
                            : "border-neutral-300 bg-white"
                        }`}>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Luxury Quality Package */}
            <div className="bg-white p-6 lg:p-8 rounded-sm shadow-xs border border-natural-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-7 rounded-full bg-[#2D6A6A]/10 text-[#2D6A6A] flex items-center justify-center text-xs font-bold">3</div>
                <h3 className="font-serif text-lg lg:text-xl font-medium text-[#1C1C1C]">
                  Select Quality Tier & Finish
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {QUALITY_PACKAGES.map((pkg) => {
                  const isPkgSelected = selectedPackage === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id as "classic" | "premium" | "bespoke")}
                      className={`flex flex-col justify-between p-5 rounded-xs border transition-all duration-500 cursor-pointer ${
                        isPkgSelected
                          ? "border-[#C9A84C] bg-white shadow-md ring-1 ring-[#C9A84C]/40"
                          : "border-[#1C1C1C]/10 bg-transparent hover:border-[#2D6A6A]/20 hover:bg-white/40"
                      }`}
                    >
                      <div>
                        <div className={`flex items-center justify-between`}>
                          <span className={`font-sans text-xs font-bold uppercase tracking-widest ${isPkgSelected ? "text-[#C9A84C]" : "text-[#1C1C1C]/75"}`}>
                            {pkg.name}
                          </span>
                          {pkg.id === "bespoke" && <Gem className="w-4 h-4 text-[#C9A84C]" />}
                          {pkg.id === "premium" && <Cpu className="w-4 h-4 text-[#2D6A6A]" />}
                        </div>
                        <div className="font-sans text-[10px] text-[#1C1C1C]/50 mt-1 mb-3">
                          Multiplier: {pkg.multiplier}x
                        </div>
                        <p className="font-sans text-[11px] text-[#1C1C1C]/70 leading-normal mb-4">
                          {pkg.tagline}
                        </p>
                      </div>

                      {/* Package Checklist highlight */}
                      <div className="pt-3 border-t border-dashed border-[#1C1C1C]/10">
                        <ul className="space-y-1.5">
                          {pkg.features.slice(0, 3).map((feat, i) => (
                            <li key={i} className="flex items-start gap-1 w-full">
                              <span className="text-[#C9A84C] text-[10px] mt-0.5 font-bold">✓</span>
                              <span className="font-sans text-[10px] text-[#1C1C1C]/70 truncate w-full" title={feat}>
                                {feat}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right panel: Sticky pricing summary (Columns 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#2D6A6A] text-[#FAF8F5] p-8 rounded-sm shadow-xl border border-[#C9A84C]/25 relative">
              
              {/* Luxury Accent Corner Borders */}
              <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-[#C9A84C]/50"></div>
              <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t border-r border-[#C9A84C]/50"></div>
              <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b border-l border-[#C9A84C]/50"></div>
              <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-[#C9A84C]/50"></div>

              <div className="text-center pb-6 border-b border-[#FAF8F5]/10">
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#C9A84C] font-semibold mb-1">
                  Custom Estimate Summary
                </p>
                <div className="font-serif text-md text-[#FAF8F5]/85 italic mb-4">
                  For your {bhkConfig.name}
                </div>
                
                {/* Total dynamic price display */}
                <span className="font-sans text-3.5xl sm:text-5xl font-light tracking-tight block text-[#FAF8F5]">
                  {formatINR(totalEstimate)}
                </span>
                <span className="font-sans text-[10px] text-[#C9A84C] uppercase tracking-widest block mt-2 font-semibold">
                  Estimated Inclusive Rate*
                </span>
              </div>

              {/* Specification Highlights */}
              <div className="py-6 space-y-4 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[#FAF8F5]/70 uppercase tracking-wider">Property scale:</span>
                  <span className="font-sans font-bold">{bhkConfig.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[#FAF8F5]/70 uppercase tracking-wider">Quality Standard:</span>
                  <span className="font-sans font-bold text-[#C9A84C]">{pkgConfig.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[#FAF8F5]/70 uppercase tracking-wider">Selected Elements:</span>
                  <span className="font-sans font-bold">{selectedItems.length} modules</span>
                </div>

                {/* Progress-rate dynamic visualization */}
                <div className="pt-2">
                  <div className="flex justify-between items-center text-[10px] text-[#FAF8F5]/60 mb-1.5 uppercase">
                    <span>Pricing Index Level</span>
                    <span>{selectedPackage === 'classic' ? 'Moderate' : selectedPackage === 'premium' ? 'High End' : 'Connoisseur Elite'}</span>
                  </div>
                  <div className="h-1 bg-[#FAF8F5]/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: selectedPackage === 'classic' ? '33%' : selectedPackage === 'premium' ? '66%' : '100%' }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-[#C9A84C]"
                    ></motion.div>
                  </div>
                </div>
              </div>

              {/* Prefill callback action button */}
              <div className="pt-4 border-t border-[#FAF8F5]/10 space-y-3">
                <button
                  onClick={handlePrefillClick}
                  className="w-full bg-[#C9A84C] hover:bg-[#b09140] text-[#1C1C1C] py-3.5 rounded-xs font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg focus:outline-none focus:ring-1 focus:ring-[#C9A84C]"
                >
                  {isPrefilled ? (
                    <>
                      <BookmarkCheck className="w-4 h-4 text-[#1C1C1C]" />
                      <span>Configuration Shared!</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      <span>Lock Design & Prefill Form</span>
                    </>
                  )}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <div className="text-center font-sans text-[10px] text-[#FAF8F5]/65 italic">
                  *Disclaimer: Calculated based on local premium rates in Gurugram NCR. Subject to actual site evaluation. Direct tax excluded.
                </div>
              </div>

              {/* High End Trust Badge */}
              <div className="mt-6 flex items-center gap-3 justify-center p-3 rounded-xs bg-[#FAF8F5]/5 border border-[#FAF8F5]/10">
                <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#FAF8F5]/80 font-semibold">
                  10-Year Structural Warranty Included
                </span>
              </div>

            </div>

            {/* Switchable breakdown */}
            <div className="bg-white p-5 rounded-sm border border-natural-border text-xs text-[#1C1C1C]/80 shadow-xs">
              <button 
                onClick={() => setShowItemizedDetails(!showItemizedDetails)}
                className="w-full flex items-center justify-between font-serif font-semibold hover:text-[#2D6A6A] focus:outline-none"
              >
                <span>View Itemized Price Breakdown</span>
                <span className="text-[#C9A84C] text-lg font-bold">{showItemizedDetails ? "−" : "+"}</span>
              </button>
              
              <AnimatePresence>
                {showItemizedDetails && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden mt-4 space-y-2 pt-3 border-t border-[#1C1C1C]/5"
                  >
                    {selectedItems.map((itemId) => {
                      const item = ESTIMATOR_ITEMS.find(i => i.id === itemId);
                      if (!item) return null;
                      return (
                        <div key={itemId} className="flex justify-between py-1 border-b border-neutral-100 last:border-0">
                          <span className="font-sans text-[11px] text-[#1C1C1C]/70 truncate max-w-[200px]">{item.name}</span>
                          <span className="font-sans font-bold text-[#1C1C1C]">{formatINR(calculateItemCost(item))}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
