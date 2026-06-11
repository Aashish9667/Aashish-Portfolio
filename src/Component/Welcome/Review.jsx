import { Star } from "lucide-react";
//import { motion } from "framer-motion";
//import { FadeInUp } from "../FramerMotion/FadeInUp";
export default function Review() {
  return (
    <section className="lg:!px-15 !px-5 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="pb-5">
          <h6 className="uppercase !text-orange-500 !text-xs animate-scroll-up">
            Social proof
          </h6>
          <h3 className="!text-5xl tracking-tight animate-scroll-up delay-100">
            What clients say
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Light Theme (Sarah Müller) */}

          <div className="bg-[#fafafa] p-8 rounded-2xl flex flex-col justify-between shadow-sm min-h-[280px]">
            <div>
              <div className="flex gap-1 text-orange-500 mb-5">
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
              </div>
              <p className="text-gray-700 italic text-[15px] font-normal leading-relaxed">
                "Eliott delivered our redesign in record time and the quality
                blew us away. Our conversion rate jumped 28% in the first month.
                Absolutely recommend."
              </p>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 mt-6">
              <img
                src="./Review/review.jpg"
                alt="Sarah Müller"
                className="w-10 h-10 rounded-full object-cover bg-gray-300"
              />
              <div>
                <h6 className="text-sm font-bold text-gray-900 leading-tight">
                  Sarah Müller
                </h6>
                <p className="text-xs text-gray-500 mt-0.5">CPO, Novu</p>
              </div>
            </div>
          </div>

          {/* Card 2: Dark Theme (Thomas Renault) */}

          <div className="bg-[#18181b] p-8 rounded-2xl flex flex-col justify-between shadow-md min-h-[280px]">
            <div>
              <div className="flex gap-1 text-orange-500 mb-5">
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
              </div>
              <p className="text-gray-300 italic text-[15px] font-normal leading-relaxed">
                "Working with Eliott is a dream. He asks the right questions,
                moves fast, and the final result always exceeds what we
                imagined. Our best hire of 2024."
              </p>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 mt-6">
              <img
                src="./Review/review2.jpg"
                alt="Thomas Renault"
                className="w-10 h-10 rounded-full object-cover bg-gray-600"
              />
              <div>
                <h6 className="text-sm font-bold text-white leading-tight">
                  Camille Dufresne
                </h6>
                <p className="text-xs text-gray-400 mt-0.5">
                  Creative Director, Orea
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Light Theme (Camille Dufresne) */}

          <div className="bg-[#fafafa] p-8 rounded-2xl flex flex-col justify-between shadow-sm min-h-[280px]">
            <div>
              <div className="flex gap-1 text-orange-500 mb-5">
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
                <Star size={14} fill="currentColor" stroke="none" />
              </div>
              <p className="text-gray-700 italic text-[15px] font-normal leading-relaxed">
                "We had a tight deadline and a vague brief. Eliott turned both
                into a polished site in under two weeks. Clean code, zero
                hand-holding needed."
              </p>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 mt-6">
              <img
                src="./Review/review3.jpg"
                alt="Camille Dufresne"
                className="w-10 h-10 rounded-full object-cover bg-gray-300"
              />
              <div>
                <h6 className="text-sm font-bold text-gray-900 leading-tight">
                  Thomas Renault
                </h6>
                <p className="text-xs text-gray-500 mt-0.5">Founder, Finlo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
