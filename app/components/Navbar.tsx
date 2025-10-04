import { Link, NavLink } from "react-router";
import { FaLaptop, FaBars, FaTimesCircle } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const links = [
    {
      to: "/",
      label: "Home",
    },
    {
      to: "/about",
      label: "About",
    },
    {
      to: "/blog",
      label: "Blog",
    },
    {
      to: "/projects",
      label: "Projects",
    },
    {
      to: "/contact",
      label: "Contact",
    },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toogleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="fixed z-50 top-0 left-0 w-full">
      {/* Phone Menu */}
      <div className="relative md:hidden mx-6 top-12 my-8 py-4 flex flex-col">
        <div className="flex justify-end items-center relative ">
          <div className="flex flex-col justify-center items-end gap-4 absolute top-3 z-20">
            <button
              onClick={toogleMenu}
              className="text-2xl hover:cursor-pointer"
            >
              {!isMenuOpen ? <FaBars /> : <FaTimesCircle />}
            </button>
            {isMenuOpen && (
              <div className="">
                <div className="flex flex-col gap-4 text-white px-4 py-4 bg-mydark/80 rounded-2xl font-bold">
                  {links.map((link) => (
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `link-base ${isActive ? "link-active" : "link-hover"}`
                      }
                      key={link.label}
                      onClick={toogleMenu}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Menu */}
      <div
        className="md:flex justify-between items-center text-white 
  mx-auto my-8 px-16 py-4 w-fit gap-12 font-bold text-sm hidden bg-mydark rounded-full"
      >
        {links.map((link) => (
          <NavLink
            to={link.to}
            className={({ isActive }) =>
              `link-base ${isActive ? "link-active" : "link-hover"}`
            }
            key={link.label}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
