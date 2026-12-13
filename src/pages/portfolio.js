



"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FooterStyle from "@/components/FooterStyle";

import {
  portfolio,
  portfolioDetail,
  categories,
  categoryData,
} from "@/data/clientsData";

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState(
    categories?.[0]?.key || ""
  );

  const featuredProjects = Array.isArray(portfolio)
    ? portfolio.slice(0, 6)
    : [];

  const selectedProjects = categoryData?.[selectedCategory] || [];

  const activeCategory = categories?.find(
    (category) => category.key === selectedCategory
  );

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white">

        {/* ======================================
            01. PORTFOLIO HERO
        ====================================== */}

        <section className="relative bg-white px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-28 lg:px-14">
          <div className="mx-auto max-w-[1500px]">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
             

              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

                <div>
                  <h1 className="font-serif text-6xl font-normal leading-[1.04] tracking-tight text-[#242321] sm:text-7xl md:text-8xl lg:text-[100px]">
                    Spaces.
                    <br />

                    <span className=" text-[#B18D53]">
                      Ideas.
                    </span>

                    <br />
                    Realised.
                  </h1>
                </div>

                <div className="max-w-lg lg:pb-3">
                  <p className="text-sm leading-8 text-[#77756F] sm:text-base">
                    Explore selected work by Al Saif. From architectural
                    concepts and interior fit-out to technical execution
                    and bespoke furniture, discover how ideas take shape
                    through thoughtful project delivery.
                  </p>

                  <Link
                    href="/contact"
                    className="group mt-8 inline-flex items-center gap-4 border-b border-[#C6A66D] pb-3 text-[10px] font-semibold tracking-[0.18em] text-[#A18451] transition hover:text-[#242321]"
                  >
                    START A PROJECT

                    <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>

              </div>
            </motion.div>

            {/* CAPABILITIES STRIP */}

            <div className="mt-16 border-t border-[#E9E6DF] pt-6">
              <div className="flex flex-wrap gap-x-10 gap-y-4 text-[9px] font-medium tracking-[0.18em] text-[#77756F] sm:text-[10px]">
                <span>INTERIOR DESIGN</span>
                <span>FIT-OUT</span>
                <span>ENGINEERING</span>
                <span>MANUFACTURING</span>
                <span>PROJECT EXECUTION</span>
              </div>
            </div>

          </div>
        </section>


        {/* ======================================
            02. FEATURED PROJECTS
        ====================================== */}

       
<section className="relative overflow-hidden bg-[#F4F2EC] px-5 py-20 sm:px-8 md:py-28 lg:px-14 md:m-10">

  <div className="mx-auto max-w-[1500px]">

    {/* SECTION HEADER */}
    <div className="mb-12 md:mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">

      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-9 bg-[#A18451]" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#A18451]">
            Selected projects
          </span>
        </div>

        <h2 className="font-serif text-4xl leading-[1.1] text-[#242321] sm:text-5xl md:text-7xl">
          Our work,
          <br className="hidden sm:block" />
          <span className="italic text-[#A18451]">
            in focus.
          </span>
        </h2>
      </div>

      <div className="max-w-sm md:pb-2">
        <p className="text-sm leading-7 text-[#77756F]">
          A collection of spaces shaped by thoughtful design,
          technical expertise and precise execution.
        </p>

        <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#A18451]">
          Design · Engineering · Execution
        </p>
      </div>
    </div>

    {featuredProjects.length > 0 ? (

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">

        {/* LARGE FEATURED PROJECT */}
        {featuredProjects[0] && (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="group lg:col-span-8"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#DED8CC] sm:aspect-[16/10] lg:aspect-[1.35/1]">

              <Image
                src={featuredProjects[0].image}
                alt={featuredProjects[0].title || "Featured Al Saif project"}
                fill
                sizes="(max-width: 1024px) 100vw, 67vw"
                priority
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

              <div className="absolute left-6 top-6 sm:left-9 sm:top-9">
                <span className="border border-white/50 px-3 py-2 text-[9px] uppercase tracking-[0.22em] text-white backdrop-blur-sm">
                  Featured project
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6 sm:p-9">

                <div>
                  <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-[#E5C994]">
                    01 / FEATURED WORK
                  </p>

                  <h3 className="max-w-xl font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
                    {featuredProjects[0].title}
                  </h3>
                </div>

                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 text-white transition-all duration-300 group-hover:border-[#C6A66D] group-hover:bg-[#C6A66D]">
                  <FiArrowUpRight className="text-xl" />
                </span>

              </div>
            </div>
          </motion.article>
        )}

        {/* TWO SECONDARY PROJECTS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">

          {featuredProjects.slice(1, 3).map((project, index) => (

            <motion.article
              key={project.id || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#DED8CC] lg:aspect-[1.65/1]">

                <Image
                  src={project.image}
                  alt={project.title || "Al Saif project"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5 sm:p-6">

                  <div>
                    <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#E5C994]">
                      0{index + 2} / PROJECT
                    </p>

                    <h3 className="font-serif text-2xl text-white sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/70 text-white transition-all group-hover:bg-[#C6A66D] group-hover:border-[#C6A66D]">
                    <FiArrowUpRight />
                  </span>

                </div>
              </div>
            </motion.article>

          ))}

        </div>

        {/* REMAINING PROJECTS */}
        {featuredProjects.length > 3 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">

            {featuredProjects.slice(3).map((project, index) => (

              <motion.article
                key={project.id || index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[5/3] overflow-hidden bg-[#DED8CC]">

                  <Image
                    src={project.image}
                    alt={project.title || "Al Saif project"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5">

                    <h3 className="font-serif text-2xl text-white">
                      {project.title}
                    </h3>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/70 text-white transition-all group-hover:bg-[#C6A66D] group-hover:border-[#C6A66D]">
                      <FiArrowUpRight />
                    </span>

                  </div>
                </div>
              </motion.article>

            ))}

          </div>
        )}

      </div>

    ) : (

      <p className="border border-[#DED8CD] bg-white p-8 text-sm text-[#77736B]">
        Featured projects will appear here when project information is added.
      </p>

    )}

    {/* BOTTOM LINK */}
    {/* <div className="mt-12 flex justify-end border-t border-[#DCD8CE] pt-7">
      <Link
        href=""
        className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#35332D] transition-colors hover:text-[#A18451]"
      >
        Explore all projects

        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CFC8BB] transition-all group-hover:border-[#A18451] group-hover:bg-[#A18451] group-hover:text-white">
          <FiArrowDown />
        </span>
      </Link>
    </div> */}

  </div>
</section>



        {/* ======================================
            03. OUR PROCESS
        ====================================== */}

        <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-14">
          <div className="mx-auto max-w-[1500px]">

            <div className="mx-auto mb-16 max-w-3xl text-center">

              <div className="mb-6 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#C6A66D]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A18451]">
                  How We Work
                </p>

                <span className="h-px w-8 bg-[#C6A66D]" />
              </div>

              <h2 className="font-serif text-4xl leading-tight text-[#242321] sm:text-5xl md:text-6xl">
                From first idea
                <br />

                <span className=" text-[#A18451]">
                  to final detail.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#77756F]">
                Every project follows a considered process, bringing
                together creative thinking, technical planning and
                coordinated execution.
              </p>

            </div>

            <div className="grid gap-0 border-t border-[#E9E6DF] md:grid-cols-3">

              {Array.isArray(portfolioDetail) &&
                portfolioDetail.map((step, index) => (

                  <motion.article
                    key={step.title || index}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className={`border-b border-[#E9E6DF] py-9 md:border-b-0 md:px-8 md:py-12 ${
                      index !== 0
                        ? "md:border-l md:border-[#E9E6DF]"
                        : "md:pl-0"
                    }`}
                  >

                    <p className="font-serif text-4xl  text-[#C6A66D]">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="mt-7 font-serif text-2xl text-[#242321] sm:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-sm text-sm leading-7 text-[#77756F]">
                      {step.description}
                    </p>

                  </motion.article>

                ))}

            </div>

          </div>
        </section>


        {/* ======================================
            04. PROJECT CATEGORIES
        ====================================== */}

        <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] px-5 py-20 sm:px-8 md:py-28 lg:px-14 md:m-10">
          <div className="mx-auto max-w-[1500px]">

            <div className="mb-12">

              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#A18451]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
                  Explore Our Work
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

                <h2 className="font-serif text-4xl text-[#242321] sm:text-5xl md:text-6xl">
                  Projects by{" "}
                  <span className=" text-[#A18451]">
                    category.
                  </span>
                </h2>

                <p className="max-w-md text-sm leading-7 text-[#77756F]">
                  Browse our work by project type and explore the different
                  capabilities we bring to each environment.
                </p>

              </div>
            </div>


            {/* CATEGORY FILTERS */}

            <div className="mb-10 flex gap-3 overflow-x-auto border-b border-[#DEDAD1] pb-4">

              {Array.isArray(categories) &&
                categories.map((category) => (

                  <button
                    key={category.key}
                    onClick={() => setSelectedCategory(category.key)}
                    aria-pressed={selectedCategory === category.key}
                    className={`shrink-0 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] transition duration-300 ${
                      selectedCategory === category.key
                        ? "border border-[#C6A66D] bg-[#C6A66D] text-white"
                        : "border border-[#DEDAD1] bg-white text-[#77756F] hover:border-[#A18451] hover:text-[#242321]"
                    }`}
                  >
                    {category.title}
                  </button>

                ))}

            </div>


            {/* CATEGORY TITLE */}

            <div className="mb-8 flex items-center justify-between">

              <h3 className="font-serif text-2xl text-[#242321] sm:text-3xl">
                {activeCategory?.title || "Selected Projects"}
              </h3>

              <p className="text-[10px] tracking-[0.12em] text-[#8A7045]">
                {selectedProjects.length} PROJECT
                {selectedProjects.length === 1 ? "" : "S"}
              </p>

            </div>


            {/* CATEGORY GALLERY */}

            {selectedProjects.length > 0 ? (

              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
              >

                {selectedProjects.map((item, index) => (

                  <article
                    key={item.id || `${selectedCategory}-${index}`}
                    className="group"
                  >

                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E4DED2]">

                      <Image
                        src={item.image}
                        alt={item.title || "Al Saif project"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />

                      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                      <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#A18451] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                        <FiArrowUpRight className="text-xl" />
                      </span>

                    </div>

                    <div className="mt-4 flex items-start justify-between gap-4">

                      <h4 className="font-serif text-xl text-[#242321]">
                        {item.title}
                      </h4>

                      <span className="pt-1 text-[10px] tracking-[0.12em] text-[#A18451]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                  </article>

                ))}

              </motion.div>

            ) : (

              <div className="border border-[#DEDAD1] bg-white px-6 py-16 text-center">

                <p className="font-serif text-2xl text-[#242321]">
                  More projects coming soon.
                </p>

                <p className="mt-3 text-sm text-[#77756F]">
                  We are preparing more work to showcase in this category.
                </p>

              </div>

            )}

          </div>
        </section>


        {/* ======================================
            05. ENQUIRY CTA AND FOOTER
        ====================================== */}

        <FooterStyle />

      </main>

      <Footer />
    </>
  );
};

export default Portfolio;
