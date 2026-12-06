// import React from "react";
// import Image from "next/image";
// import { homeProjects } from "../data/clientsData";

// const ProjectGallery = () => {
//   return (
//     <section className="bg-slate-50 py-16 px-6 md:px-12">
//       {/* Section Title */}
//       <h1 className="text-6xl md:text-8xl font-stretch-50% text-center mb-14">
//         Our <span className="font-semibold text-purple-900">Recent Works</span>
//       </h1>

//       {/* Image Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//         {homeProjects.map((project, index) => (
//           <div
//             key={project.id}
//             className={`relative overflow-hidden rounded-3xl shadow-md group 
//               ${index % 5 === 0 ? "row-span-1" : ""} 
//               ${index % 3 === 0 ? "col-span-2" : ""}`}
//           >
//             <Image
//               src={project.image}
//               alt={project.title}
//               width={600}
//               height={400}
//               className="object-cover w-full h-full transform group-hover:scale-105 transition duration-500"
//             />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ProjectGallery;




"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { homeProjects } from "../data/clientsData";

const ProjectGallery = () => {
  const projects = homeProjects.slice(0, 6);

  return (
    <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] px-5 py-24 sm:px-8 md:py-32 lg:px-14 md:m-24">
      <div className="mx-auto max-w-[1300px]">
        {/* Heading */}
        <div className="mb-14 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            {/* <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A18451]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
                Selected Work
              </p>
            </div> */}

            <h2 className="font-serif text-5xl leading-[1.08] text-[#20201E] sm:text-6xl md:text-7xl">
              Spaces made
              <br />
              <span className=" text-[#B18D53]">
                to inspire.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#77736B]">
            Explore a selection of our work across interior design, fit-out
            and project delivery. Every space begins with an idea and takes
            shape through thoughtful execution.
          </p>
        </div>

        {/* Projects */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {projects.map((project, index) => {
              const wide = index === 0 || index === 3;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                  className={`group ${
                    wide ? "lg:col-span-7" : "lg:col-span-5"
                  }`}
                >
                  <Link
                    href="/portfolio"
                    className="block"
                    aria-label={`View ${project.title} in our portfolio`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#E5E0D6] ${
                        wide ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title || "Al Saif project"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 60vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-7">
                        <div>
                          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#D1B47C]">
                            {project.title}
                          </p>
                          <h3 className="font-serif text-2xl text-white sm:text-3xl">
                            {project.title}
                          </h3>
                        </div>

                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-[#C6A66D] group-hover:bg-[#C6A66D] group-hover:text-[#171715]">
                          <FiArrowUpRight className="text-xl" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <p className="border border-[#DED8CD] p-8 text-sm text-[#77736B]">
            Project images will appear here once they are added to the
            projects collection.
          </p>
        )}

        {/* Portfolio link */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-4 border border-[#20201E] px-7 py-4 text-[10px] font-semibold tracking-[0.17em] text-[#20201E] transition duration-300 hover:border-[#20201E] hover:bg-[#20201E] hover:text-white"
          >
            VIEW ALL PROJECTS
            <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
