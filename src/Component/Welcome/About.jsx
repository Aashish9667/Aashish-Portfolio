export default function AboutSection() {
  const tags = [
    "Tailwind CSS",
    "Figma",
    "HTML / CSS",
    "JavaScript",
    "Symfony",
    "Framer",
    "Webflow",
  ];

  return (
    <section className="pt-20 pb-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto !px-5 lg:!px-15">
        <div className="flex flex-col md:flex-row items-start gap-12 lg:gap-20">
          <div className="w-full md:w-5/12 flex-shrink-0">
            <img
              src="./my.png"
              alt="Eliott - Freelance Designer & Developer"
              className="w-full max-w-[440px] aspect-[4/5] object-cover rounded-[32px] shadow-sm"
            />
          </div>
          <div className="w-full md:w-7/12 flex flex-col justify-center">
            <span className="uppercase text-orange-500 text-xs font-bold tracking-widest mb-3 block">
              About me
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              A bit about
              <br />
              who I am
            </h1>

            <div className="text-gray-500 text-[16px] md:text-[17px] leading-relaxed space-y-4 mb-8 max-w-[560px]">
              <p>
                I'm Eliott, a freelance designer and frontend developer based in
                Paris with{" "}
                <span className="text-gray-700 font-medium">
                  5 years of experience
                </span>{" "}
                shipping digital products for startups, agencies, and scale-ups
                across Europe. I thrive at the intersection of great design and
                clean code.
              </p>
              <p>
                I believe great interfaces are invisible — they get out of the
                user's way. My work is fast, accessible and built to last. When
                I'm not coding, you'll find me hiking or hunting for a good
                espresso.
              </p>
            </div>
            <div>
              <span className="uppercase text-gray-400 text-[11px] font-bold tracking-wider mb-3.5 block">
                Stack & Tools
              </span>
              <div className="flex flex-wrap gap-2 max-w-[560px]">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white text-gray-600 text-[14px] font-medium border border-gray-100 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
