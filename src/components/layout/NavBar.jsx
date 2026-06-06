import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaPaperPlane } from "react-icons/fa";

import logoImg from "../../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuClass =
    "cursor-pointer text-white/80 hover:text-[#F2994A] transition-all duration-300";

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-[#02040c]/35 backdrop-blur-md border-b border-white/5">
        <div className="w-full px-2 lg:px-4">
          <div className="relative h-[96px]">

            {/* LOGO */}

            <div
              className="
                absolute
                left-2
                top-1/2
                -translate-y-1/2
                flex
                items-center
              "
            >
              <Link
                to="/"
                className="
                  flex
                  items-center
                  overflow-hidden
                  h-20
                "
              >
                <img
                  src={logoImg}
                  alt="Lang3D Logo"
                  className="
                    h-[240px]
                    w-auto
                    max-w-none
                    object-contain
                  "
                />
              </Link>
            </div>

            {/* DESKTOP MENU */}

            <nav
              className="
                hidden
                lg:flex
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
                items-center
                gap-20
                text-[17px]
                whitespace-nowrap
              "
            >
              <a href="#hero" className={menuClass}>
                Trang chủ
              </a>

              <a href="#products" className={menuClass}>
                Sản phẩm
              </a>

              <a href="#process" className={menuClass}>
                Quy trình
              </a>

              <a href="#projects" className={menuClass}>
                Dự án
              </a>

              <a href="#contact" className={menuClass}>
                Liên hệ
              </a>
            </nav>

            {/* CTA */}

            <div
              className="
    hidden
    lg:flex
    absolute
    right-2
    top-1/2
    -translate-y-1/2
  "
            >
              <a
                href="#contact"
                className="
      flex
      items-center
      gap-3
      px-8
      py-4
      rounded-2xl
      border
      border-white/20
      text-white
      font-medium
      hover:border-[#F2994A]
      hover:text-[#F2994A]
      transition-all
      duration-300
    "
              >
                <FaPaperPlane size={13} />
                Liên hệ ngay
              </a>
            </div>

            {/* MOBILE BUTTON */}

            <div
              className="
                lg:hidden
                absolute
                right-4
                top-1/2
                -translate-y-1/2
              "
            >
              <button
                className="text-white text-2xl"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}

      {isOpen && (
        <div className="lg:hidden bg-[#050b16]/95 backdrop-blur-lg border-t border-white/10">
          <div className="flex flex-col gap-5 px-6 py-6 text-white">

            <ScrollLink
              to="hero"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
            >
              Trang chủ
            </ScrollLink>

            <ScrollLink
              to="products"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
            >
              Sản phẩm
            </ScrollLink>

            <ScrollLink
              to="process"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
            >
              Quy trình
            </ScrollLink>

            <ScrollLink
              to="projects"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
            >
              Dự án
            </ScrollLink>

            <ScrollLink
              to="contact"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
            >
              Liên hệ
            </ScrollLink>

            <ScrollLink
              to="contact"
              smooth
              duration={1500}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="
                cursor-pointer
                flex
                items-center
                justify-center
                gap-2
                mt-2
                px-6
                py-3
                rounded-xl
                bg-[#F2994A]
                text-white
                font-semibold
              "
            >
              <FaPaperPlane size={12} />
              Liên hệ ngay
            </ScrollLink>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;