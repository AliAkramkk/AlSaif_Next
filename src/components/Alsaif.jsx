// import React from "react";
// import img from "next/image";
// import { FaRegCommentDots, FaRegStickyNote ,FaCheckCircle} from "react-icons/fa";
// const Alsaif = () => {
//   return (
//     <>
//     <div className="bg-white py-10 px-6 md:px-10 md:py-10 overflow-hidden relative">
//       <h1 className="text-3xl md:text-8xl text-center font-stretch-50% py-8 md:m-20">
//         Shape Your space with <br /> <span className="font-semibold text-purple-900">Al Saif Interiors</span>
//       </h1>

//       <div className="flex flex-col md:flex-row gap-8">
//         {/* Advice Card */}
//         <div className="  md:h-[600px] m-4  md:ml-24 rounded-3xl p-8 flex flex-col ">
     

//       {/* Big Heading */}
//       <div className="md:flex justify-center gap-y-6 md:gap-6 ">
//         <div className="md:w-56 md:h-44 bg-[#fae4ca] rounded-2xl p-4 text-center shadow-md -rotate-2 ">
//           <h2 className="md:font-stretch-50% md:text-4xl">Interior Fit Out Services</h2>
//           {/* <p className="text-xs md:text-sm mt-2">Discover your brand voice</p> */}
//         </div>
//         <div className="md:w-56 md:h-44 bg-[#fde68a] rounded-2xl p-4 text-center shadow-md z-10">
//           <h2 className="md:font-stretch-50% md:text-4xl">Architectural Design & Consultancy</h2>
//         </div>
//         <div className="md:w-56 md:h-44 bg-[#fca5a5] rounded-2xl p-4 text-center shadow-md transform rotate-3">
//        <h2 className="md:font-stretch-50% md:text-4xl">Maintenance & MEP Solutions</h2>
//         </div>
//         <div className="md:w-56 md:h-44 bg-[#fde68a] rounded-2xl p-2 text-center shadow-md z-10">
//           <h2 className="md:font-stretch-50% md:text-4xl ">3D Visualization & Rendering</h2>
//         </div>
//          {/* <div className="w-40 h-32 bg-[#fae4ca] rounded-2xl p-4 text-center shadow-md transform rotate-6">
//          <h2 className="md:font-stretch-50% md:text-2xl">Interior Design & Consultation</h2>
//         </div> */}
//       </div>

//       {/* Step Cards */}
//       <div className="flex justify-center gap-6 mt-10">
//         <div className="w-56 h-44 bg-[#fae4ca] rounded-2xl p-4 text-center shadow-md transform -rotate-6">
//         <h2 className="md:font-stretch-50% md:text-3xl">Space Planning & Furniture Layouts</h2>
//         </div>
//         <div className="w-56 h-44 bg-[#fde68a] rounded-2xl p-4 text-center shadow-md z-10">
//           <h2 className="md:font-stretch-50% md:text-4xl">Interior Design & Consultation</h2>
//         </div>
//         <div className="w-56 h-44 bg-[#fca5a5] rounded-2xl p-4 text-center shadow-md transform rotate-6">
//          <h2 className="md:font-stretch-50% md:text-3xl">Kiosk Design & Manufacturing</h2>
//         </div>
//       </div>
//     </div>

//         {/* Action Card */}
       
//       </div>
//     </div>
   
//     </>
//   );
// };

// export default Alsaif;




"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const capabilities = [
  {
    number: "01",
    title: "Architectural Design & Consultancy",
    description:
      "Architectural concepts, interior design development, space planning and design consultancy shaped around each project's requirements.",
    tags: ["Architecture", "Interior Design", "Space Planning"],
  },
  {
    number: "02",
    title: "Interior Fit-Out",
    description:
      "Interior fit-out solutions for commercial, residential, retail and hospitality environments, from site preparation to finishing.",
    tags: ["Commercial", "Residential", "Retail"],
  },
  {
    number: "03",
    title: "MEP & Technical Services",
    description:
      "Mechanical, electrical, plumbing and related technical works coordinated with the wider project scope.",
    tags: ["Mechanical", "Electrical", "Plumbing"],
  },
  {
    number: "04",
    title: "3D Visualisation",
    description:
      "Detailed 3D visualisation and rendering to help clients understand the proposed design before execution.",
    tags: ["3D Rendering", "Visualisation", "Design"],
  },
  {
    number: "05",
    title: "CCTV & Security Systems",
    description:
      "CCTV and security-system solutions planned and coordinated to suit the operational needs of each property.",
    tags: ["CCTV", "Security", "Installation"],
  },
  {
    number: "06",
    title: "Approvals & Project Execution",
    description:
      "Technical documentation, coordination for applicable authority approval processes, site execution and project handover.",
    tags: ["Documentation", "Coordination", "Execution"],
  },
];

export default function Alsaif() {
  return (
    <section className="bg-white">
      {/* Section introduction */}
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-24 sm:px-8 md:pb-20 md:pt-32 lg:px-14">
        <div className="grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A18451]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
                What We Do
              </p>
            </div>

            <h2 className="max-w-3xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#20201E] sm:text-6xl md:text-7xl">
              Complete capabilities
              <br />
              <span className=" text-[#B18D53]">
                Thoughtful execution.
              </span>
            </h2>
          </div>

          <div className="md:pb-2">
            <p className="max-w-lg text-sm leading-8 text-[#77736B] sm:text-base">
              We bring design, technical services and project delivery
              together to create functional, considered spaces — supported
              by our own custom furniture manufacturing capability.
            </p>
          </div>
        </div>
      </div>

      {/* Capabilities grid */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 border-t border-[#E6E2DA] sm:grid-cols-2 lg:grid-cols-3 lg:px-14">
        {capabilities.map((item, index) => (
          <motion.article
            key={item.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
            className={`group flex min-h-[310px] flex-col border-b border-[#E6E2DA] px-6 py-9 transition-colors duration-300 hover:bg-[#F8F6F1] sm:px-8 sm:py-11 ${
              index % 3 !== 2 ? "lg:border-r" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-[0.15em] text-[#A18451]">
                {item.number}
              </span>

              <FiArrowUpRight className="text-xl text-[#A18451] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>

            <h3 className="mt-10 max-w-sm font-serif text-2xl leading-snug text-[#20201E] sm:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#77736B]">
              {item.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-7">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#E2DDD2] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[#77736B]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Furniture manufacturing feature */}
      {/* <div className="bg-[#171715] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-24">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A66D]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D1B47C]">
                Our Manufacturing Capability
              </p>
            </div>

            <h2 className="max-w-2xl font-serif text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
              Designed with purpose.
              <br />
              <span className="italic text-[#C6A66D]">
                Made with precision.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/65 sm:text-base">
              Our own furniture manufacturing workshop gives us the
              capability to develop custom furniture and joinery solutions
              for individual project requirements. It connects the design
              vision with the finished product.
            </p>

            <div className="mt-8 border-t border-white/15 pt-7">
              <p className="text-xs leading-7 tracking-wide text-white/50">
                BESPOKE FURNITURE
                <span className="mx-3 text-[#C6A66D]">/</span>
                CUSTOM JOINERY
                <span className="mx-3 text-[#C6A66D]">/</span>
                PROJECT-BASED MANUFACTURING
              </p>
            </div>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-4 border border-[#C6A66D] px-6 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#D1B47C] transition duration-300 hover:bg-[#C6A66D] hover:text-[#171715]"
            >
              ENQUIRE ABOUT CUSTOM FURNITURE
              <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </div> */}

      {/* Closing CTA */}
      {/* <div className="bg-[#F5F3EE] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A7045]">
              Have a project in mind?
            </p>
            <h3 className="mt-3 font-serif text-3xl text-[#20201E] sm:text-4xl">
              Let’s bring it together.
            </h3>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-4 bg-[#171715] px-7 py-4 text-[10px] font-semibold tracking-[0.16em] text-white transition hover:bg-[#A18451]"
          >
            TALK TO OUR TEAM
            <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div> */}
    </section>
  );
}
