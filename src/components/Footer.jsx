
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowUpRight,
  FiMapPin,
  FiPhone,
  FiMessageCircle,
} from "react-icons/fi";

const Footer = () => {
  const phoneNumber = "971588742991";

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Al Saif, I would like to enquire about your services."
    );

    window.open(
      `https://wa.me/${phoneNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer className="bg-[#ffffff] px-5 pb-8 pt-16 text-white sm:px-8 md:pt-20 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        {/* Main footer grid */}
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/assets/logo2.png"
                alt="Al Saif Decor"
                width={55}
                height={55}
                className="h-12 w-12 object-contain"
              />

              <span className="flex flex-col">
                <span className="font-semibold/20  text-2xl tracking-[0.18em] text-[#8A6A2F]">
                  AL SAIF
                </span>
                <span className="mt-1 text-[9px] tracking-[0.3em] text-black">
                  I N T E R I O R S
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-black/55">
              Integrated interior contracting, engineering and custom
              furniture manufacturing solutions for projects across the UAE.
            </p>

            <button
              onClick={openWhatsApp}
              className="mt-7 inline-flex items-center gap-3 text-xs tracking-[0.12em] text-[#8A6A2F] transition hover:text-black"
            >
              <FiMessageCircle className="text-lg" />
              CHAT WITH OUR TEAM
              <FiArrowUpRight />
            </button>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold tracking-[0.2em] text-[#8A6A2F]">
              EXPLORE
            </h3>

            <ul className="space-y-4 text-sm text-black/55">
              <li>
                <Link href="/" className="transition hover:text-[#D1B47C]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#D1B47C]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="transition hover:text-[#D1B47C]"
                >
                  Our Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#D1B47C]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold tracking-[0.2em] text-[#8A6A2F]">
              OUR CAPABILITIES
            </h3>

            <ul className="space-y-4 text-sm text-black/75">
              <li>Architectural Design</li>
              <li>Interior Fit-Out</li>
              <li>MEP Services</li>
              <li>CCTV & Security</li>
              <li>3D Visualisation</li>
              <li>Furniture Manufacturing</li>
              <li>Project Execution</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold tracking-[0.2em] text-[#8A6A2F]">
              GET IN TOUCH
            </h3>

            <div className="space-y-5 text-sm text-black/75">
              <button
                onClick={openWhatsApp}
                className="flex items-start gap-3 text-left transition hover:text-[#D1B47C]"
              >
                <FiPhone className="mt-1 shrink-0 text-[#8A6A2F]" />
                <span>+971 58 874 2991</span>
              </button>

              <p className="flex items-start gap-3 leading-7">
                <FiMapPin className="mt-1 shrink-0 text-[#8A6A2F]" />
                <span>UAE</span>
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#C6A66D] pb-2 text-[10px] font-semibold tracking-[0.15em] text-[#8A6A2F] transition hover:text-black"
            >
              SEND AN ENQUIRY
              <FiArrowUpRight className="text-base" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-7 text-[10px] tracking-[0.08em] text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Al Saif Decor. All rights reserved.
          </p>

          <p>DESIGN · ENGINEERING · MANUFACTURING · DELIVERY</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
