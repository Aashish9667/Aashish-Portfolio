import { MonitorCloud,CodeXml,ChartPie } from "lucide-react";
export default function Service() {
  return (
    <>
      <section className="bg-gray-100/50">
        <div className="!px-5 lg:!px-15 pt-20 pb-20">
          <div className="max-w-7xl mx-auto">
            <div>
              <h6 className="uppercase !text-orange-500 !text-xs">What I do</h6>
              <h1 className="!text-5xl tracking-tight">Services</h1>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mt-5 relative">
              <div className="border bg-white py-4 px-4 rounded-xl hover:!border-orange-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg cursor-pointer">
                <button className="text-orange-500 bg-orange-100 px-2.5 py-2 !rounded-lg">
                  <MonitorCloud />
                </button>
                <h1 className="!text-lg !font-bold mt-3">UI/UX Design</h1>
                <p className="!text-[15px] text-gray-500">
                  From wireframes to polished Figma prototypes. Intuitive,
                  visually compelling interfaces that convert visitors into
                  users and put usability first.
                </p>
              </div>

              <div className="border bg-black py-4 px-4 rounded-xl hover:!border-orange-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg cursor-pointer">
                <button className="text-orange-500 bg-orange-100 px-2.5 py-2 !rounded-lg">
                  <CodeXml />
                </button>
                <h1 className="!text-lg !font-bold text-white mt-3">
                  Frontend Dev
                </h1>
                <p className="!text-[15px] text-gray-400/90">
                  Production-grade code with Tailwind CSS and Alpine.js.
                  Pixel-perfect, fully responsive, SEO-friendly and blazing fast
                  — no bloat, no heavy frameworks.
                </p>
              </div>
              <div className="border bg-white py-4 px-4 rounded-xl hover:!border-orange-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg cursor-pointer">
                <button className="text-orange-500 bg-orange-100 px-2.5 py-2 !rounded-lg">
                  <ChartPie />
                </button>
                <h1 className="!text-lg !font-bold mt-3">Landing Pages</h1>
                <p className="!text-[15px] text-gray-500">
                  High-converting pages for SaaS, apps and personal brands.
                  Designed to communicate value instantly and drive action from
                  the first scroll.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
