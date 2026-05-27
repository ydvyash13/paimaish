import { motion } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Star, Quote, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background radial accent flare */}
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#2D6A6A]/3 blur-[120px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-[#C9A84C]/3 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3">
            In Their Own Words
          </span>
          <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
            Words from Our Patrons
          </h2>
          <div className="h-[1px] w-20 bg-[#C9A84C] mx-auto mb-6"></div>
          <p className="font-sans text-sm md:text-base text-[#1C1C1C]/70 leading-relaxed">
            Discover how we collaborate with prominent business leaders, art curators, and healthcare innovators across Gurugram NCR to establish signature quiet luxury spaces.
          </p>
        </div>

        {/* Testimonials Columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
              className="bg-[#FAF8F5] p-8 rounded-sm shadow-xs border border-[#2D6A6A]/5 hover:border-[#C9A84C]/25 hover:shadow-md transition-all duration-500 flex flex-col justify-between relative group"
            >
              
              {/* Giant elegant background Quote mark */}
              <div className="absolute top-4 right-6 text-[#2D6A6A]/5 transform group-hover:scale-110 group-hover:text-[#2D6A6A]/10 transition-all duration-500">
                <Quote className="w-16 h-16 stroke-[1.2]" />
              </div>

              <div className="space-y-6">
                
                {/* 5 Stars Rating Indicator */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A84C] stroke-none" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-xs sm:text-sm text-[#1C1C1C]/80 italic leading-relaxed relative pr-4">
                  "{test.text}"
                </p>

              </div>

              {/* Author Info Block */}
              <div className="mt-8 pt-6 border-t border-[#1C1C1C]/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C9A84C]/30 shadow-inner">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1C1C] tracking-tight">
                    {test.name}
                  </h4>
                  <div className="font-sans text-[10px] text-[#1C1C1C]/60 uppercase tracking-widest mt-0.5">
                    {test.role}
                  </div>
                  <div className="font-sans text-[10px] text-[#C9A84C] font-semibold tracking-wider mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{test.location}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* High Profile Endorsement Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="mt-16 text-center max-w-2xl mx-auto p-5 rounded-sm bg-[#FAF8F5]/50 border border-dashed border-[#C9A84C]/30"
        >
          <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#2D6A6A] font-bold">
            The Paimaish Assurance
          </span>
          <p className="font-serif text-xs md:text-sm text-[#1C1C1C]/75 italic mt-2">
            "An 8+ Year Legacy means standing by our craft. From the first 2D layout to the 10th year of delivery, your peace of mind is our absolute signature."
          </p>
        </motion.div>

      </div>
    </section>
  );
}
