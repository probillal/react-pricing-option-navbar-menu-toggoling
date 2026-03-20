import React, { useState } from "react";
import Link from "../Link/Link";
import { Menu, X } from "lucide-react";

const navData = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = navData.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));
  return (
    <div className="flex justify-between mx-10 mt-6">
      <span className="flex" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul
          className={`md:hidden absolute duration-1000 ${open ? "top-14" : "-top-40"}`}
        >
          {links}
        </ul>
        <h2 className="ml-4">Bilred</h2>
      </span>
      <ul className="md:flex gap-5 hidden ">{links}</ul>
      <button>Sign In</button>
    </div>
  );
};

export default Navbar;
