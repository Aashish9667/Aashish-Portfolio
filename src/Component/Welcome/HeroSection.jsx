import { MoveRight } from "lucide-react";
import CountUpModule from "react-countup";
export default function HeroSection() {
  const CountUp = CountUpModule.default || CountUpModule;
  return (
    <>
      <section className="pt-30 pb-20 ">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col min-[876px]:flex-row lg:gap-50 md:gap-[120px] max-[877px]:!gap-0 lg:!px-12 !px-5 ">
            <div>
              <h6 className="uppercase !text-orange-500 !text-sm tracking-wider pb-1.5">
                Available for work
              </h6>
              <h1 className="min-[428px]:!text-6xl max-[428px]:!text-[clamp(3rem,12vw,3.75rem)] tracking-tight pb-3">
                Hi, I'm <strong className="!text-orange-500 !font-medium">Aashish</strong>
              </h1>
              <p className="!text-gray-500 !text-xl pb-6">
                Freelance{" "}
                <strong className="!font-medium !text-gray-600">
                  UI/UX Designer & Frontend Developer.
                </strong>{" "}
                I design and build digital products that people love to use —
                fast, clean, and accessible.
              </p>
              <div className="flex gap-3 pb-12">
                <a
                  href="#work"
                  className="relative py-2.5 px-6 bg-black !text-white !text-[15px] !rounded-4xl flex gap-1.5 items-center overflow-hidden group transition-all duration-300 hover:bg-zinc-900 !no-underline w-fit"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
                  <span className="relative z-10 flex items-center gap-1.5">
                    View my work
                    <MoveRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </a>

                <a
                  href="#contact"
                  className="py-2.5 px-4 border !text-black !text-[15px] !rounded-4xl !no-underline hover:!text-white hover:bg-black"
                >
                  Get in touch
                </a>
              </div>
              <hr className="!text-gray-600/50" />
              <div className="flex gap-10 pt-2.5">
                <div>
                  <h1 className="!text-3xl !font-[600]">
                    {" "}
                    <CountUp
                      start={0}
                      end={34}
                      duration={2.75}
                      suffix="+"
                      enableScrollSpy={true}
                      scrollSpyOnce={true}
                    />
                  </h1>
                  <p className="!text-[12px] !text-gray-500 leading-0.5">
                    Projects done
                  </p>
                </div>
                <div>
                  <h1 className="!text-3xl !font-[600]">
                    <CountUp
                      start={0}
                      end={21}
                      duration={2.75}
                      suffix="+"
                      enableScrollSpy={true}
                      scrollSpyOnce={true}
                    />
                  </h1>
                  <p className="!text-[12px] !text-gray-500  leading-0.5">
                    Happy clients
                  </p>
                </div>
                <div>
                  <h1 className="!text-3xl !font-[600]">
                    <CountUp
                      start={0}
                      end={5}
                      duration={2.75}
                      suffix="y"
                      enableScrollSpy={true}
                      scrollSpyOnce={true}
                    />
                  </h1>
                  <p className="!text-[12px] !text-gray-500  leading-0.5">
                    Experience
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full mt-12 relative ">
              <img
                src="./my.png"
                alt=""
                className="w-100 h-[415px] object-cover rounded-3xl float-right"
              />
              <div className="absolute -bottom-5.5 -left-4  .5">
                <h6 className="!text-sm bg-orange-500 !text-white px-3 py-2 rounded-xl w-fit !font-bold">
                  Open to projects
                </h6>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
