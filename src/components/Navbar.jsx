import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0C2B4E]   text-white px-10 py-4 flex justify-between items-center shadow-lg">
      {/* Logo */}
      <div className="flex items-center">
        <div className="w-15 h-15 rounded-[8px] border-2 border-[#DB8820] flex justify-center items-center shadow-[0_0_15px_#DB8820] animate-pulse">
          <img className = "rounded-[8px]" src="https://gocarclean.vercel.app/logo.jpg" alt="logo" />
        </div>
        <span className="ml-3 text-xl font-bold">Go Car Clean</span>
      </div>

      {/* Nav Links */}
      <ul className="hidden md:flex gap-8 font-medium">
        {["Home", "Categories", "Services", "Blogs", "Contact", "Legal"].map(
          (item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-[#DB8820] transition duration-300"
            >
              {item}
            </li>
          )
        )}
      </ul>

      {/* Mobile Menu Icon */}
      <div className="md:hidden text-xl cursor-pointer">☰</div>
    </nav>
  );
};

export default Navbar;
