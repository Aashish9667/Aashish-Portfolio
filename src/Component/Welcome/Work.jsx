export default function Work() {
  return (
    <>
      <section className="lg:!px-15 !px-5 py-20">
        <div className="max-w-7xl mx-auto">
          <div>
            <h6 className="uppercase !text-orange-500 !text-xs">Portfolio</h6>
            <h3 className="!text-5xl tracking-tight lg:!pb-10 pb-0 ">
              Selected work{" "}
              <h6 className="hidden lg:block float-right !mt-4.5 !text-sm tracking-normal !text-gray-500/70 group cursor-pointer hover:!text-orange-500">
                All projects →
              </h6>
              <div className="!border-t-2 !border-black !rounded-xl !transition-all !duration-300 !ease-in-out w-0 group-hover:w-full"></div>
            </h3>
            <h6 className="pb-5 lg:hidden block !mt-4.5 !text-sm tracking-normal !text-gray-500/70 group cursor-pointer hover:!text-orange-500">
              All projects →
            </h6>
          </div>
          <div className="columns-1 md:columns-2 gap-6 space-y-6 [column-fill:_balance] mx-auto max-w-6xl">
            {/* Card 1: Novu - SaaS Dashboard (Lamba Card - Left Column) */}
            <div className="break-inside-avoid border rounded-2xl bg-[#f8f9fa] shadow-sm overflow-hidden pb-6 hover:!border-orange-500  hover:!scale-101 duration-300">
              <div className="w-full">
                <img
                  src="./Work/work.jpg"
                  alt="SaaS Dashboard"
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-5 px-6">
                <ul className="flex gap-2 mb-4 -ml-8">
                  <li className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium">
                    SaaS
                  </li>
                  <li className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    Figma
                  </li>
                  <li className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    Tailwind
                  </li>
                </ul>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Novu — SaaS Dashboard
                </h3>
                <div className="space-y-4 text-sm text-gray-500 leading-relaxed">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Eligendi quis, odit nam aperiam fugiat optio libero. Nisi,
                    minus officiis eius odio tempora velit fugit at, id labore
                    ut libero reiciendis!
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Ipsa ducimus repudiandae eligendi veritatis dicta quo fuga
                    fugiat autem tempore perspiciatis illo doloremque est
                    labore, molestiae eius, voluptatum ex aut quibusdam.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Consequatur neque ipsum eveniet eligendi dolores, dicta
                    beatae? Velit iusto nemo praesentium architecto, ipsa
                    excepturi facere quisquam, reprehenderit a cumque sapiente?
                    Laudantium!
                  </p>
                </div>
                <h6 className="text-sm font-semibold text-gray-900 mt-6 cursor-pointer hover:underline">
                  View case study →
                </h6>
              </div>
            </div>

            {/* Card 2: Finlo - Fintech App (Chota Card - Right Column Top) */}
            <div className="break-inside-avoid border rounded-2xl bg-[#f8f9fa] shadow-sm overflow-hidden pb-6 hover:!border-orange-500  hover:!scale-101 duration-300">
              <div className="w-full">
                <img
                  src="./Work/work2.jpg"
                  alt="Fintech App"
                  className="w-full !h-42 object-cover"
                />
              </div>
              <div className="mt-5 px-6">
                <ul className="flex gap-2 mb-4 -ml-8">
                  <li className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium">
                    Fintech
                  </li>
                  <li className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    Landing page
                  </li>
                </ul>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Finlo — Fintech App
                </h3>
                <div className="text-sm text-gray-500 leading-relaxed">
                  <p>
                    Marketing site and onboarding flow for a personal finance
                    app targeting young professionals. Tailwind CSS + Alpine.js.
                  </p>
                </div>
                <h6 className="text-sm font-semibold text-gray-900 mt-6 cursor-pointer hover:underline">
                  View case study →
                </h6>
              </div>
            </div>

            {/* Card 3: Orea - Creative Agency (Chota Card - Right Column Bottom) */}
            <div className="break-inside-avoid border rounded-2xl bg-[#f8f9fa] shadow-sm overflow-hidden pb-6 hover:!border-orange-500 hover:!scale-101 duration-300 ">
              <div className="w-full">
                <img
                  src="./Work/work3.jpg"
                  alt="Creative Agency"
                  className="w-full !h-42 object-cover"
                />
              </div>
              <div className="mt-5 px-6">
                <ul className="flex gap-2 mb-4 -ml-8">
                  <li className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium">
                    Agency
                  </li>
                  <li className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    Animation
                  </li>
                </ul>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Orea — Creative Agency
                </h3>
                <div className="text-sm text-gray-500 leading-relaxed">
                  <p>
                    Bold editorial site for a Paris-based branding studio.
                    Scroll-driven animations and custom cursor to match their
                    premium positioning.
                  </p>
                </div>
                <h6 className="text-sm font-semibold text-gray-900 mt-6 cursor-pointer hover:underline">
                  View case study →
                </h6>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
