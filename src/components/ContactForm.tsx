import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  CheckCircle, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Sparkles, 
  User, 
  Bookmark, 
  CheckSquare,
  ShieldCheck, 
  CalendarCheck2 
} from "lucide-react";

interface PrefillData {
  bhkType: string;
  packageType: string;
  selectedItems: string[];
  estimatedValue: string;
}

interface ContactFormProps {
  prefillData: PrefillData | null;
}

export default function ContactForm({ prefillData }: ContactFormProps) {
  // 1. Form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bhkType: "3 BHK Apartment",
    packageType: "Premium Grandeur",
    budgetRange: "₹5,00,000 - ₹10,00,000",
    message: "",
    agreeToTerms: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync prefill from estimator
  useEffect(() => {
    if (prefillData) {
      setFormData(prev => ({
        ...prev,
        bhkType: prefillData.bhkType,
        packageType: prefillData.packageType,
        message: `I have customized a layout on your Live Cost Estimator:
- Space: ${prefillData.bhkType}
- Package: ${prefillData.packageType}
- Items: ${prefillData.selectedItems.join(", ")}
- Live Estimate: ${prefillData.estimatedValue}
Please schedule my expert consultation call board regarding this.`,
        budgetRange: `Locked Estimate: ${prefillData.estimatedValue}`
      }));
    }
  }, [prefillData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate real-life premium API submit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative vertical lines on margins mimicking high-end architectural blueprint */}
      <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#2D6A6A]/5 via-[#2D6A6A]/10 to-transparent hidden lg:block"></div>
      <div className="absolute right-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#2D6A6A]/5 via-[#2D6A6A]/10 to-transparent hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Block: Design Studio Details & Trust factors (Columns 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            
            <div className="space-y-6">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3">
                Connect With Us
              </span>
              <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] leading-none mb-4">
                Begin Your Design Journey
              </h2>
              <div className="h-[1px] w-16 bg-[#C9A84C] mb-6"></div>
              <p className="font-sans text-sm text-[#1C1C1C]/70 leading-relaxed">
                Whether you wish to furnish a high-concept modular kitchen or unlock a complete turnkey makeover, our award-winning designers are here to translate your vision into a structural reality.
              </p>
            </div>

            {/* Direct Contact info assets */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#2D6A6A]/10 rounded-full text-[#2D6A6A] mt-0.5">
                  <MapPin className="w-5 h-5 text-[#2D6A6A]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1C1C]">Experience Gallery</h4>
                  <p className="font-sans text-xs text-[#1C1C1C]/65 mt-1 leading-normal">
                    Paimaish Tower, 3rd Floor, Golf Course Road,<br />Sector 54, Gurugram, Haryana - 122002
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#2D6A6A]/10 rounded-full text-[#2D6A6A] mt-0.5">
                  <Phone className="w-5 h-5 text-[#2D6A6A]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1C1C]">Direct Concierge</h4>
                  <p className="font-sans text-xs text-[#1C1C1C]/65 mt-1">
                    Sales Inquiry: <a href="tel:+919876543210" className="hover:text-[#2D6A6A] underline">+91 98765 43210</a><br />
                    Office Support: <a href="tel:+91124450000" className="hover:text-[#2D6A6A] underline">+91 124 450 0000</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#2D6A6A]/10 rounded-full text-[#2D6A6A] mt-0.5">
                  <Mail className="w-5 h-5 text-[#2D6A6A]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1C1C]">Mailrooms</h4>
                  <p className="font-sans text-xs text-[#1C1C1C]/65 mt-1">
                    Design Desk: <a href="mailto:curated@paimaish.com" className="hover:text-[#2D6A6A] underline">curated@paimaish.com</a><br />
                    Business Inquiries: <a href="mailto:concierge@paimaish.com" className="hover:text-[#2D6A6A] underline">concierge@paimaish.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#2D6A6A]/10 rounded-full text-[#2D6A6A] mt-0.5">
                  <Clock className="w-5 h-5 text-[#2D6A6A]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1C1C]">Visiting Hours</h4>
                  <p className="font-sans text-xs text-[#1C1C1C]/65 mt-1">
                    Monday to Saturday: 10:00 AM – 7:30 PM<br />
                    Sundays: Prior booking appointments only
                  </p>
                </div>
              </div>

            </div>

            {/* Credibility badges */}
            <div className="pt-6 border-t border-dashed border-[#1C1C1C]/15 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C9A84C]" />
              <div className="font-sans text-[11px] uppercase tracking-wider text-[#1C1C1C]/70 font-semibold leading-none">
                ISO 9001:2015 Structural Safety Certified Studio
              </div>
            </div>

          </div>

          {/* Right Block: The Premium Booking Form (Columns 7) */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-sm border border-[#2D6A6A]/10 shadow-lg relative">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Estimator Lock Status Banner Indicator */}
                  {prefillData && (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="bg-[#2D6A6A]/5 border border-[#2D6A6A] p-4 rounded-xs flex items-start gap-3"
                    >
                      <Bookmark className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-sans text-xs font-bold text-[#2D6A6A] uppercase tracking-wider">
                          Live Estimate Connected & Locked!
                        </div>
                        <p className="font-sans text-[11px] text-[#1C1C1C]/75 mt-1">
                          We linked your customized <strong>{prefillData.bhkType}</strong> profile (valued at <strong>{prefillData.estimatedValue}</strong> using <strong>{prefillData.packageType}</strong> parameters) into this slot.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="text-left mb-2">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1C1C] mb-1">
                      Request Luxury Consultation Board
                    </h3>
                    <p className="font-sans text-[11px] text-[#1C1C1C]/55">
                      Submit details to obtain high-resolution material grids and configure structural boards.
                    </p>
                  </div>

                  {/* Dual columns Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                        Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3.5 text-[#1C1C1C]/40">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Meenakshi Chaudhary"
                          className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs pl-10 pr-4 py-3 text-xs md:text-sm text-[#1C1C1C] focus:outline-none transition-colors duration-300"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                        Contact Number *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3.5 text-[#1C1C1C]/40 text-[10px] font-bold font-serif">+91</span>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          pattern="[0-9]{10}"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="9876543210"
                          className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs pl-12 pr-4 py-3 text-xs md:text-sm text-[#1C1C1C] focus:outline-none transition-colors duration-300"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="meenakshi@example.com"
                      className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs px-4 py-3 text-xs md:text-sm text-[#1C1C1C] focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  {/* Dual select options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Size Select */}
                    <div className="space-y-1.5">
                      <label htmlFor="bhkType" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                        Property Configuration *
                      </label>
                      <select
                        id="bhkType"
                        name="bhkType"
                        value={formData.bhkType}
                        onChange={handleChange}
                        className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs px-4 py-3 text-xs md:text-sm text-[#1C1C1C]/80 focus:outline-none transition-colors duration-300"
                      >
                        <option>1 BHK Apartment</option>
                        <option>2 BHK Apartment</option>
                        <option>3 BHK Apartment</option>
                        <option>4 BHK Spacious Apartment</option>
                        <option>Independent Villa / Penthouse</option>
                        <option>Premium Commercial / Workspace</option>
                      </select>
                    </div>

                    {/* Quality Package Select */}
                    <div className="space-y-1.5">
                      <label htmlFor="packageType" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                        Desired Finish Quality *
                      </label>
                      <select
                        id="packageType"
                        name="packageType"
                        value={formData.packageType}
                        onChange={handleChange}
                        className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs px-4 py-3 text-xs md:text-sm text-[#1C1C1C]/80 focus:outline-none transition-colors duration-300"
                      >
                        <option>Classic Elegance</option>
                        <option>Premium Grandeur</option>
                        <option>Bespoke Opulence</option>
                        <option>Undecided (Need Consultancy)</option>
                      </select>
                    </div>

                  </div>

                  {/* Budget Ranges */}
                  <div className="space-y-1.5">
                    <label htmlFor="budgetRange" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                      Target Budget Range *
                    </label>
                    <input
                      id="budgetRange"
                      type="text"
                      name="budgetRange"
                      required
                      value={formData.budgetRange}
                      onChange={handleChange}
                      placeholder="e.g. ₹5,00,000 - ₹10,00,000"
                      className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs px-4 py-3 text-xs md:text-sm text-[#1C1C1C] focus:outline-none transition-colors duration-300 font-medium"
                    />
                  </div>

                  {/* Custom Scope / message text */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="font-sans text-[10px] uppercase tracking-widest text-[#1C1C1C]/65 font-bold block">
                      Custom Requirements / Project Scope
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Mention custom choices like: looking for high-gloss PU kitchen finish, wardrobe with tinted sensor profiles, custom double-height living room execution, etc."
                      className="w-full bg-[#FAF8F5]/50 border border-natural-input-border focus:border-[#2D6A6A] rounded-xs px-4 py-3 text-xs md:text-sm text-[#1C1C1C] focus:outline-none transition-colors duration-300 resize-none leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Disclaimer check */}
                  <div className="flex items-start gap-2.5">
                    <input
                      id="agreeToTerms"
                      type="checkbox"
                      name="agreeToTerms"
                      required
                      checked={formData.agreeToTerms}
                      onChange={handleCheckboxChange}
                      className="mt-0.5 rounded-xs border-stone-300 accent-[#2D6A6A] h-4 w-4 bg-[#FAF8F5]"
                    />
                    <label htmlFor="agreeToTerms" className="font-sans text-[10px] text-[#1C1C1C]/65 leading-tight select-none">
                      I agree to let Paimaish designers coordinate a diagnostic virtual meeting or Experience Gallery walkthrough. My details are strictly protected under premium client confidentiality bounds.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#2D6A6A] hover:bg-[#1f4949] text-white py-4 px-6 rounded-xs font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg focus:outline-none disabled:bg-[#2D6A6A]/60"
                  >
                    {isSubmitting ? (
                      <span>Reserving Consultation Slot...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#C9A84C]" />
                        <span>Reserve Consultation & Lock Price</span>
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="space-y-6 text-center py-10"
                >
                  <div className="w-16 h-16 bg-[#2D6A6A]/10 text-[#2D6A6A] flex items-center justify-center rounded-full mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-[#C9A84C]" />
                  </div>
                  
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">
                    Reservations Successful
                  </span>
                  
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1C1C] max-w-md mx-auto leading-tight">
                    Your Personalized Design Slot has been Secured!
                  </h3>
                  
                  <p className="font-sans text-xs md:text-sm text-[#1C1C1C]/70 max-w-lg mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. A Paimaish premium senior designer has been allocated to your file (Reference Slot: #{Math.floor(Math.random() * 9000) + 1000}). We will send customized 3D design grids and catalogs directly to <strong>{formData.email}</strong>, and coordinate our design call.
                  </p>

                  <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#2D6A6A]/5 max-w-sm mx-auto space-y-2 text-xs">
                    <div className="flex justify-between font-medium">
                      <span className="text-[#1C1C1C]/65">Layout Reference:</span>
                      <span className="text-[#2D6A6A]">{formData.bhkType}</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span className="text-[#1C1C1C]/65">Material Finish:</span>
                      <span className="text-[#2D6A6A]">{formData.packageType}</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span className="text-[#1C1C1C]/65">Target Allocation:</span>
                      <span className="text-[#C9A84C] font-semibold">{formData.budgetRange}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <div className="flex items-center gap-1.5 justify-center text-[11px] font-sans text-stone-500">
                      <CalendarCheck2 className="w-4 h-4 text-[#C9A84C]" />
                      <span>Allocated: Call within 24 Hours</span>
                    </div>
                    <div className="hidden sm:block text-stone-300">|</div>
                    <div className="flex items-center gap-1.5 justify-center text-[11px] font-sans text-stone-500">
                      <Sparkles className="w-4 h-4 text-[#2D6A6A]" />
                      <span>Complimentary 2D Layout Plan</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      // Clear forms appropriately
                    }}
                    className="mt-6 border border-[#2D6A6A]/30 text-[#2D6A6A] px-5 py-2 rounded-xs font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#2D6A6A] hover:text-white transition-all duration-300 focus:outline-none"
                  >
                    Modify Inquiry Slots
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
