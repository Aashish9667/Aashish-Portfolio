export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#fafafa] border-t border-gray-100 py-4 px-5 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-4 text-[13px] text-gray-400">
        <div className="text-gray-400">
          <p className="m-0 p-0 leading-normal">
            &copy; {currentYear} Aashish. All rights reserved.
          </p>
          <p className="text-gray-400/80 m-0 p-0 leading-normal">
            Developed by{" "}
            <span className="text-gray-600 font-medium">Aashish</span>
            <span className="mx-2">&bull;</span>
            Distributed by{" "}
            <span className="text-gray-600 font-medium">A@sh$hBrand</span>
          </p>
        </div>
        <div className="text-gray-400/90 md:text-right leading-normal">
          Built with{" "}
          <span className="text-gray-600 font-medium">Tailwind CSS</span> &{" "}
          <span className="text-gray-600 font-medium">React</span>
        </div>
      </div>
    </footer>
  );
}
