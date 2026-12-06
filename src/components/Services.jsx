
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    number: "01",
    title: "Interior Design & Consultancy",
    category: "DESIGN",
    description:
      "Thoughtfully designed residential and commercial interiors that balance aesthetics, functionality and the way people experience a space. From initial concepts to detailed design development.",
  },
  {
    number: "02",
    title: "Interior Fit-Out & Contracting",
    category: "EXECUTION",
    description:
      "Complete interior fit-out solutions, delivered with careful project coordination, quality craftsmanship and attention to detail. From boutique spaces to corporate environments.",
  },
  {
    number: "03",
    title: "Bespoke Furniture & Manufacturing",
    category: "IN-HOUSE PRODUCTION",
    description:
      "Custom furniture designed and manufactured in-house to complement each project. From distinctive pieces to complete furniture packages, every detail is made with purpose.",
  },
  {
    number: "04",
    title: "MEP & Maintenance Solutions",
    category: "ENGINEERING",
    description:
      "Mechanical, electrical and plumbing solutions, alongside maintenance services, supporting the performance, safety and long-term reliability of your property.",
  },
  {
    number: "05",
    title: "3D Visualization & Space Planning",
    category: "PLANNING",
    description:
      "Visualize your space before it is built. We develop considered layouts and detailed 3D presentations to help clients understand the design, layout and possibilities.",
  },
  {
    number: "06",
    title: "CCTV & Project Approvals",
    category: "PROJECT SUPPORT",
    description:
      "CCTV solutions and project approval coordination to support a smoother delivery process, helping bring design, technical requirements and execution together.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#F8F7F3] px-6 py-24 text-[#242321] sm:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A6A2F]">
            <span className="h-px w-9 bg-[#C6A66D]" />
            OUR SERVICES
          </p>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <h2 className="max-w-[750px] font-serif text-[42px] leading-[1.08] tracking-[-0.035em] text-[#242321] sm:text-5xl lg:text-[65px]">
              Complete solutions.
              <br />
              <span className=" text-[#967641]">
                Considered in every detail.
              </span>
            </h2>

            <div className="max-w-[360px] lg:pb-2">
              <p className="text-[13px] leading-[2] text-[#77736B]">
                From the first design concept to the final finishing touch,
                we bring design, engineering and craftsmanship together
                to deliver complete interior solutions across the UAE.
              </p>

              <Link
                href="/portfolio"
                className="group mt-6 inline-flex items-center gap-3 border-b border-[#C6A66D] pb-2 text-[10px] font-semibold tracking-[0.15em] text-[#34322D] transition-colors hover:text-[#8A6A2F]"
              >
                EXPLORE OUR PROJECTS
                <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 border-l border-t border-[#DEDAD1] sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
              }}
              className="group relative flex min-h-[285px] flex-col justify-between border-b border-r border-[#DEDAD1] bg-transparent p-7 transition-colors duration-500 hover:bg-[#F0EDE5] sm:p-9 lg:min-h-[310px] lg:p-10"
            >

              {/* TOP */}
              <div>
                <div className="mb-12 flex items-center justify-between">

                  <span className="font-serif text-[28px]  text-[#B49A6D] transition-colors duration-300 group-hover:text-[#8A6A2F]">
                    {service.number}
                  </span>

                  <span className="text-[8px] font-semibold tracking-[0.18em] text-[#9B9589]">
                    {service.category}
                  </span>

                </div>

                <h3 className="max-w-[300px] font-serif text-[25px] leading-[1.15] tracking-[-0.02em] text-[#292720] transition-colors duration-300 group-hover:text-[#8A6A2F] sm:text-[27px]">
                  {service.title}
                </h3>

                <p className="mt-5 max-w-[340px] text-[12px] leading-[1.9] text-[#77736B]">
                  {service.description}
                </p>
              </div>

              {/* BOTTOM */}
              <div className="mt-8 flex items-center justify-between border-t border-[#DEDAD1] pt-5">

                <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#8C877C]">
                  AL SAIF DECOR
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D2C5] text-[#8A6A2F] transition-all duration-300 group-hover:border-[#8A6A2F] group-hover:bg-[#8A6A2F] group-hover:text-white">
                  <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>

              </div>

            </motion.article>
          ))}

        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-[#DEDAD1] pt-7 sm:flex-row sm:items-center">

          <p className="max-w-[500px] font-serif text-xl  text-[#6F675B]">
            One team. Multiple disciplines. A complete vision.
          </p>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 text-[10px] font-semibold tracking-[0.15em] text-[#8A6A2F] transition-colors hover:text-[#5D4520]"
          >
            DISCUSS YOUR PROJECT
            <FiArrowUpRight className="text-base transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Services;
