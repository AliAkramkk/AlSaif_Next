// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/router";
// import { FiInstagram, FiPlus, FiX } from "react-icons/fi";
// import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
// import logo from "../../public/assets/logo.png"
// import { site } from "@/config/site";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const isActive = (path) =>
//     router.pathname === path
//       ? `border-b-2 ${isScrolled ? 'border-gray-700 text-black' : 'border-gray-700 text-black'}`
//       : '';

//   const textColor = isScrolled ? 'text-black' : 'text-black';

//   const handleClick = () => {
//     const phoneNumber = '971588742991';
//     const url = `https://api.whatsapp.com/send?phone=${phoneNumber}`;
//     window.open(url, "_blank");
//   };

//   return (
//     <>
//       {/* Navbar */}
//       <nav className="sticky w-full px-6 py-4 items-center justify-between border-b z-20 bg-white ">
//         {/* Left - Logo and Toggle */}
//         <div className="md:flex-none max-sm:flex justify-between items-center">
//           <div className="text-lg md:text-3xl tracking-widest font-semibold/20 text-left md:text-center text-black/70">
//            <div className="flex gap-2 items-center justify-center">
//           <img className="rounded-full w-[50px]" src="/assets/logo.png" alt="al saif logo" />

//           AL &nbsp; S A I F &nbsp; I N T E R I O R S
//           </div>
//           </div>
//           <div className="md:hidden text-2xl" onClick={() => setMenuOpen(true)}>
//             <FiPlus />
//           </div>
//         </div>

//         {/* Desktop Nav */}
//         <div className="hidden md:flex justify-between">
//           <div className="flex gap-4 text-xl">
//            <a
//   href={site.instagram}
//   target="_blank"
//   rel="noopener noreferrer"
//   className="hover:text-gray-500"
// >
//   <FiInstagram />
// </a>
//             <a
//   href={site.linkedin}
//   target="_blank"
//   rel="noopener noreferrer"
//   className="hover:text-gray-500"
// >
//   <FaLinkedinIn />
// </a>
//             <a onClick={handleClick} className="cursor-pointer">
//               <FaWhatsapp className="hover:text-black transition-all animate-bounce" />
//             </a>
//           </div>

//           <div className="hidden md:flex">
//             <Link href="/contact">
//               <button className="relative overflow-hidden px-4 py-2 rounded-md text-sm tracking-widest flex items-center gap-2 group border">
//                 <span className="relative z-10 text-black group-hover:text-white transition-colors duration-300">CONTACT</span>
//                 <span className="text-2xl relative z-10 text-black group-hover:text-white transition-colors duration-300">↗</span>
//                 <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out z-0"></span>
//               </button>
//             </Link>
//           </div>
//         </div>

//         {/* Center Navigation */}
//         <ul className="space-y-6 text-lg hidden md:flex md:space-x-8 md:space-y-0 justify-center items-center font-semibold/30 ">
//           <li className={`text-lg hover:scale-110 transition-all ease-in-out ${isActive('/')}`}>
//             <Link href="/">HOME</Link>
//           </li>
//           <li className={`text-lg hover:scale-110 transition-all ease-in-out ${isActive('/portfolio')}`}>
//             <Link href="/portfolio">PORTFOLIO</Link>
//           </li>
//           <li className={`text-lg hover:scale-110 transition-all ease-in-out ${isActive('/about')}`}>
//             <Link href="/about">ABOUT</Link>
//           </li>
//         </ul>
//       </nav>

//       {/* Mobile Fullscreen Menu */}
//       {menuOpen && (
//         <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center text-center px-8">
//           <button className="absolute top-5 right-5 text-3xl" onClick={() => setMenuOpen(false)}>
//             <FiX />
//           </button>
//           <div className="text-lg font-light tracking-widest mb-10">
//             A L &nbsp; S A I F &nbsp; I N T E R I O R S
//           </div>
//           <ul className="space-y-6 text-xl font-thin">
//             <li><Link href="/" onClick={() => setMenuOpen(false)}>HOME</Link></li>
//             <li><Link href="/portfolio" onClick={() => setMenuOpen(false)}>PORTFOLIO</Link></li>
//             <li><Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link></li>
//             <li><Link href="/contact" onClick={() => setMenuOpen(false)}>CONTACT</Link></li>
//           </ul>
//         </div>
//       )}
//     </>
//   );
// };

// export default Navbar;


// cluade

// components/Navbar.jsx
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { FiInstagram, FiMenu, FiX } from "react-icons/fi";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { site } from "@/config/site";
import logo from "../../public/assets/logo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// overHero: true on pages that start with a dark full-bleed hero
export default function Navbar({ overHero = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, asPath } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close on route change
  useEffect(() => setOpen(false), [asPath]);

  // lock scroll + Escape to close
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = overHero && !scrolled; // white text over dark hero
  const tone = light ? "text-white" : "text-neutral-900";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-black/10"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 ${tone}`}
        >
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={logo}
              alt="Al Saif Interiors logo"
              width={40}
              height={40}
              priority
              className="rounded-full"
            />
            <span className="text-sm tracking-[0.3em] md:text-[26px] font-sans">
              AL SAIF <span className="hidden sm:inline opacity-90">INTERIORS</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-10 text-sm font-sans tracking-widest md:flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`pb-1 uppercase font-medium transition-opacity hover:opacity-60 ${
                    pathname === href ? "border-b border-current" : ""
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 text-lg md:flex">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-600 transition-colors">
                <FiInstagram />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-700 transition-colors">
                <FaLinkedinIn />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="text-green-600 hover:text-green-700 transition-colors animate-bounce">
                <FaWhatsapp />
              </a>
            </div>
            <button
              className="text-2xl md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <FiMenu />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-8 text-center"
        >
          <button
            className="absolute right-5 top-5 text-3xl"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>
          <ul className="space-y-7 text-2xl uppercase tracking-widest">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-2 rounded-sm bg-neutral-900 px-6 py-3 text-white"
          >
            <FaWhatsapp /> Chat on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}


// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useRouter } from "next/router";
// import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

// const navigation = [
//   { label: "HOME", href: "/" },
//   { label: "ABOUT", href: "/about" },
//   { label: "SERVICES", href: "/#services" },
//   { label: "PROJECTS", href: "/portfolio" },
//   { label: "WORKSHOP", href: "/#workshop" },
// ];

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 30);

//     handleScroll();
//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     setMenuOpen(false);
//   }, [router.asPath]);

//   const isActive = (href) => {
//     if (href === "/") return router.pathname === "/";
//     if (href.startsWith("/#")) return false;
//     return router.pathname === href || router.pathname.startsWith(`${href}/`);
//   };

//   const openWhatsApp = () => {
//     const phoneNumber = "971588742991";
//     const message = encodeURIComponent(
//       "Hello Al Saif, I would like to discuss a project."
//     );

//     window.open(
//       `https://wa.me/${phoneNumber}?text=${message}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <header
//       className={`sticky top-0 z-50 w-full transition-all duration-300 ${
//         isScrolled
//           ? "bg-[#171715]/95 shadow-lg shadow-black/10 backdrop-blur-md"
//           : "bg-[#171715]"
//       }`}
//     >
//       <nav className="mx-auto flex min-h-[82px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-14">
//         {/* Brand */}
//         <Link href="/" className="flex shrink-0 items-center gap-3">
//           <Image
//             src="/assets/logo.png"
//             alt="Al Saif Decor"
//             width={54}
//             height={54}
//             priority
//             className="h-11 w-11 object-contain sm:h-12 sm:w-12"
//           />

//           <span className="flex flex-col leading-none">
//             <span className="font-serif text-[23px] tracking-[0.19em] text-[#D1B47C] sm:text-[26px]">
//               AL SAIF
//             </span>
//             <span className="mt-1 text-[9px] tracking-[0.34em] text-white/70">
//               DECOR & CONTRACTING
//             </span>
//           </span>
//         </Link>

//         {/* Desktop navigation */}
//         <div className="hidden items-center gap-8 lg:flex xl:gap-10">
//           {navigation.map((item) => (
//             <Link
//               key={item.label}
//               href={item.href}
//               className={`relative py-2 text-[11px] font-medium tracking-[0.17em] transition-colors duration-300 ${
//                 isActive(item.href)
//                   ? "text-[#D1B47C]"
//                   : "text-white/75 hover:text-[#D1B47C]"
//               }`}
//             >
//               {item.label}

//               {isActive(item.href) && (
//                 <span className="absolute -bottom-1 left-0 h-px w-full bg-[#C6A66D]" />
//               )}
//             </Link>
//           ))}
//         </div>

//         {/* Desktop CTA */}
//         <div className="hidden items-center gap-5 lg:flex">
//           <button
//             onClick={openWhatsApp}
//             className="text-[11px] font-medium tracking-[0.15em] text-white/75 transition hover:text-[#D1B47C]"
//           >
//             WHATSAPP
//           </button>

//           <Link
//             href="/contact"
//             className="group inline-flex items-center gap-3 border border-[#C6A66D] px-5 py-3 text-[10px] font-semibold tracking-[0.16em] text-[#D1B47C] transition duration-300 hover:bg-[#C6A66D] hover:text-[#171715]"
//           >
//             REQUEST A QUOTE
//             <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
//           </Link>
//         </div>

//         {/* Mobile menu button */}
//         <button
//           type="button"
//           aria-label={menuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={menuOpen}
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="flex h-11 w-11 items-center justify-center border border-white/20 text-2xl text-[#D1B47C] lg:hidden"
//         >
//           {menuOpen ? <FiX /> : <FiMenu />}
//         </button>
//       </nav>

//       {/* Mobile navigation */}
//       <div
//         className={`overflow-hidden bg-[#171715] transition-all duration-300 lg:hidden ${
//           menuOpen ? "max-h-[520px] border-t border-white/10" : "max-h-0"
//         }`}
//       >
//         <div className="px-6 pb-8 pt-5">
//           <div className="flex flex-col">
//             {navigation.map((item, index) => (
//               <Link
//                 key={item.label}
//                 href={item.href}
//                 onClick={() => setMenuOpen(false)}
//                 className="flex items-center justify-between border-b border-white/10 py-4 text-sm tracking-[0.16em] text-white/85 transition hover:text-[#D1B47C]"
//               >
//                 <span>{item.label}</span>
//                 <span className="text-xs text-[#C6A66D]">
//                   0{index + 1}
//                 </span>
//               </Link>
//             ))}
//           </div>

//           <div className="mt-6 flex flex-col gap-3">
//             <Link
//               href="/contact"
//               onClick={() => setMenuOpen(false)}
//               className="flex items-center justify-center gap-2 bg-[#C6A66D] px-5 py-4 text-xs font-semibold tracking-[0.15em] text-[#171715]"
//             >
//               REQUEST A QUOTE
//               <FiArrowUpRight className="text-base" />
//             </Link>

//             <button
//               onClick={openWhatsApp}
//               className="border border-white/20 px-5 py-4 text-xs tracking-[0.15em] text-white"
//             >
//               CHAT WITH US ON WHATSAPP
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;
