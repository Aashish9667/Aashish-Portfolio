export default function Contact() {
  return (
    <div className="!px-5 lg:!px-15 py-20 font-['Plus_Jakarta_Sans',sans-serif] flex justify-center items-center">
      <div className="bg-[#18181c] max-w-7xl rounded-[24px] p-5 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[60px] shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden before:absolute before:top-0 before:right-0 before:w-[300px] before:h-[300px] before:bg-[radial-gradient(circle_at_top_right,rgba(255,90,31,0.08),transparent_70%)] before:pointer-events-none">
        <div className="flex flex-col z-10">
          <span className="!text-orange-500 uppercase text-[12px] tracking-wider mb-5">
            Get in touch
          </span>
          <h1 className="text-white text-[32px] md:text-[44px] font-bold leading-[1.2] mb-6">
            Let's work
            <br />
            together
          </h1>
          <p className="text-[#9ca3af] text-[16px] leading-[1.6] mb-10">
            I'm open to UI/UX and frontend missions, short or long-term. Landing
            page, full product redesign, or just a second pair of eyes — let's
            talk.
          </p>
          <div className="flex flex-col gap-2">
            <a
              href="https://mail.google.com/mail/u/0/#sent"
              className="flex items-center gap-4 !text-gray-400 text-[15px] hover:!text-white transition-colors duration-200 group"
            >
              <div className="w-9 h-9 bg-[#222226] rounded-lg flex justify-center items-center text-[#9ca3af] group-hover:text-white transition-colors duration-200">
                <svg
                  xmlns="http://w3.org"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5A2.25 2.25 0 0 1 2.25 17.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              hello@Aashish.dev
            </a>

            <a
              href="https://github.com/Aashish9667"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 !text-gray-400 text-[15px] hover:!text-white transition-colors duration-200 group"
            >
              <div className="w-9 h-9 bg-[#222226] rounded-lg flex justify-center items-center text-[#9ca3af] group-hover:text-white transition-colors duration-200">
                <svg
                  xmlns="http://w3.org"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              linkedin.com/in/aashish-dev
            </a>

            <a
              href="https://github.com/Aashish9667"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 !text-gray-400 text-[15px] hover:!text-white transition-colors duration-200 group"
            >
              <div className="w-9 h-9 bg-[#222226] rounded-lg flex justify-center items-center text-[#9ca3af] group-hover:text-white transition-colors duration-200">
                <svg
                  xmlns="http://w3.org"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
              github.com/Aashish9667
            </a>
          </div>
        </div>
        <form
          className="flex flex-col gap-6 z-10"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[#9ca3af] text-[14px] font-medium"
              >
                Name <span className="text-[#ff5a1f]">*</span>
              </label>
              <input
                type="text"
                id="name"
                placeholder="Jane Smith"
                className="bg-[#222226] border border-transparent rounded-lg text-white p-[14px_16px] text-[15px] outline-none focus:border-[#ff5a1f] transition-colors duration-200 placeholder:text-[#4b5563]"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[#9ca3af] text-[14px] font-medium"
              >
                Email <span className="text-[#ff5a1f]">*</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="jane@company.com"
                className="bg-[#222226] border border-transparent rounded-lg text-white p-[14px_16px] text-[15px] outline-none focus:border-[#ff5a1f] transition-colors duration-200 placeholder:text-[#4b5563]"
                required
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="subject"
              className="text-[#9ca3af] text-[14px] font-medium"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="Project inquiry"
              className="bg-[#222226] border border-transparent rounded-lg text-white p-[14px_16px] text-[15px] outline-none focus:border-[#ff5a1f] transition-colors duration-200 placeholder:text-[#4b5563]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-[#9ca3af] text-[14px] font-medium"
            >
              Message <span className="text-[#ff5a1f]">*</span>
            </label>
            <textarea
              id="message"
              placeholder="Tell me about your project..."
              className="bg-[#222226] border border-transparent rounded-lg text-white p-[14px_16px] text-[15px] outline-none focus:border-[#ff5a1f] transition-colors duration-200 placeholder:text-[#4b5563] resize-none h-[140px]"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="relative bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-semibold p-4 text-[16px] cursor-pointer !rounded-lg flex justify-center items-center gap-2 overflow-hidden group transition-all duration-300 mt-2"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
            <span className="relative z-10 flex items-center gap-2">
              Send message
              <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                &rarr;
              </span>
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
