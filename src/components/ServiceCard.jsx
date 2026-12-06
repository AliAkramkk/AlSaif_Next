"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    title: "20 Years of Expertise",
    description:
      "Proudly shaping Dubai’s interiors for nearly two decades — trusted by leading businesses and elite homeowners alike.",
  },
  {
    title: "Collaborative Approach",
    description:
      "We work hand-in-hand with clients, architects, and developers to deliver interiors that exceed expectations.",
  },
  {
    title: "Luxury Residences",
    description:
      "From penthouses on the Palm to villas in Emirates Hills, we craft bespoke spaces for Dubai’s most prestigious addresses.",
  },
  {
    title: "Corporate & Commercial",
    description:
      "Elegant offices, hospitality venues, and retail spaces designed to inspire, engage, and reflect your brand’s identity.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From concept design to execution, project management, and finishing — we handle every detail with precision.",
  }
];


const StepCard = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.6, once: false });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, scale: 0.9, filter: "blur(6px)" }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          : { opacity: 0.4, scale: 0.95, filter: "blur(4px)" }
      }
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100 relative"
    >
      {/* Number Badge */}
      <div className="absolute -left-6 top-6 w-10 h-10 flex items-center justify-center rounded-full bg-[#1C3F3A] text-white font-bold shadow-md">
        {index + 1}
      </div>

      <h2 className="text-2xl font-semibold text-[#1C3F3A] mb-4">
        {step.title}
      </h2>
      <p className="text-gray-600">{step.description}</p>
    </motion.div>
  );
};

const ServiceCard = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] my-28 mx-4 md:m-20">
      <div className="md:max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6">
        {/* Left fixed heading */}
        <div className="sticky md:top-40 h-fit flex flex-col items-start">
         <h1 className="text-3xl md:text-7xl font-stretch-50% text-[#1C3F3A] m-4 md:m-0 mb-6">
      Designing Dubai’s Interiors<br /> for Over <span className="font-bold ">20</span> Years
    </h1>
    <p className="text-lg text-black font-thin m-4 md:m-0 max-w-sm">
      Specializing in co-operative projects and high-profile residences, we blend luxury, functionality, and timeless design for Dubai’s most discerning clients.
    </p>
        </div>

        {/* Right scroll steps */}
        <div className="space-y-32 relative">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;






// import { motion } from "framer-motion";

// const principles = [
//   {
//     number: "01",
//     title: "One Integrated Team",
//     description:
//       "Design, fit-out, engineering and furniture manufacturing brought together through one coordinated project team.",
//   },
//   {
//     number: "02",
//     title: "From Concept to Completion",
//     description:
//       "A connected process covering planning, design development, technical coordination, execution and final handover.",
//   },
//   {
//     number: "03",
//     title: "Design Meets Engineering",
//     description:
//       "We consider aesthetics, functionality and technical requirements together, helping create spaces that work as well as they look.",
//   },
//   {
//     number: "04",
//     title: "Made to Your Requirements",
//     description:
//       "Our furniture manufacturing capability supports bespoke furniture and joinery solutions developed around each project's needs.",
//   },
//   {
//     number: "05",
//     title: "Coordinated Project Delivery",
//     description:
//       "A practical, detail-focused approach to project coordination, site execution, finishing and installation.",
//   },
// ];

// export default function ServiceCard() {
//   return (
//     <section className="relative bg-[#F5F3EE] px-5 py-24 sm:px-8 md:py-32 lg:px-14">
//       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
//         {/* Intro column */}
//         <div className="h-fit lg:sticky lg:top-32">
//           <div className="mb-7 flex items-center gap-3">
//             <span className="h-px w-10 bg-[#A18451]" />
//             <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
//               The Al Saif Approach
//             </p>
//           </div>

//           <h2 className="max-w-xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#20201E] sm:text-6xl md:text-7xl">
//             More than
//             <br />
//             individual
//             <br />
//             <span className="italic text-[#A18451]">services.</span>
//             <br />
//             One complete
//             <br />
//             solution.
//           </h2>

//           <p className="mt-8 max-w-md text-sm leading-8 text-[#68665F] sm:text-base">
//             Successful projects need more than good design. They need the
//             right people, technical expertise and careful coordination at
//             every stage. Al Saif brings these capabilities together.
//           </p>

//           <div className="mt-10 flex items-center gap-4">
//             <span className="h-12 w-px bg-[#C6A66D]" />
//             <p className="max-w-xs text-xs leading-6 tracking-wide text-[#77736B]">
//               A connected approach to design, engineering, manufacturing
//               and execution.
//             </p>
//           </div>
//         </div>

//         {/* Principles */}
//         <div className="border-t border-[#D8D3C9]">
//           {principles.map((item, index) => (
//             <motion.article
//               key={item.number}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.55, delay: index * 0.06 }}
//               className="group grid gap-4 border-b border-[#D8D3C9] py-8 sm:grid-cols-[55px_1fr] sm:gap-7 sm:py-10"
//             >
//               <span className="pt-1 text-xs tracking-[0.15em] text-[#A18451]">
//                 {item.number}
//               </span>

//               <div>
//                 <h3 className="font-serif text-2xl text-[#20201E] transition-colors duration-300 group-hover:text-[#A18451] sm:text-3xl">
//                   {item.title}
//                 </h3>

//                 <p className="mt-3 max-w-xl text-sm leading-7 text-[#77736B]">
//                   {item.description}
//                 </p>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
