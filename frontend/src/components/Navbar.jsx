import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="w-full border-b bg-black">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight">BookStore</div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-blue-600">
              Books
            </a>
            <a href="#" className="hover:text-blue-600">
              Categories
            </a>
            <a href="#" className="hover:text-blue-600">
              Authors
            </a>
          </div>

          {/* Search + Actions */}
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search books..."
              className="hidden sm:block h-9 w-44 rounded-md border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-100">
              Cart
            </button>

            <button className="rounded-md bg-blue-600 px-4 py-1.5 text-sm text-white hover:bg-blue-700">
              Login
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
