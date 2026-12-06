// import React, { useState } from "react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import {
//   portfolio,
//   portfolioDetail,
//   categories,
//   categoryData,
// } from "@/data/clientsData";
// import Image from "next/image";
// import homecard from "../../public/assets/homcard6.jpg";
// import FooterStyle from "@/components/FooterStyle";
// const Portfolio = () => {
//   const [selectedCategory, setSelectedCategory] = useState(categories[0].key);

//   const handleCategoryClick = (category) => {
//     setSelectedCategory(category);
//   };
//   // console.log("categoryData", categoryData[selectedCategory]);
//   return (
//     <>
//       <Navbar />

//       <section className="px-6 py-12 bg-gray-50">
//         <div className="max-w-7xl mx-auto">
//           <div>
//             <div className="md:w-2/3">
//               {/* <h1 className="text-xl md:text-2xl md:text-start font-mono mt-4 px-2 text-gray-600">
//                 Portfolio
//               </h1>
//               <hr className="hidden md:block border-t-2 border-gray-500 md:w-1/3 w-1/2 md:-mt-1 ml-1" /> */}
//               <h2 className="text-2xl font-mono text-gray-800 mt-2 ">
//                 Our Creations Speak for Themselves
//               </h2>
//               <p className="text-gray-600 mt-2 mb-6 max-w-xl font-mono">
//                 Explore our diverse range of projects showcasing innovation
//                 elegance and functionality
//               </p>
//             </div>

//             <div className="grid gap-6 lg:grid-cols-3 ">
//               {/* Featured project */}
//               <div className="lg:col-span-2 ">
//                 <Image
//                   src={portfolio[1].image}
//                   alt={portfolio[1].title}
//                   width={1000}
//                   height={450}
//                   className="w-full md:h-[450px] object-cover "
//                 />
//                 <p className="mt-2 text-lg font-medium text-gray-700">
//                   {portfolio[1].title}
//                 </p>
//               </div>

//               {/* Side images */}
//               <div className="flex flex-col gap-6 ">
//                 {[portfolio[0], portfolio[2]].map((item, idx) => (
//                   <div key={idx}>
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       width={600}
//                       height={350}
//                       className="w-full h-36 object-cover md:h-[400px] "
//                     />
//                     <p className="mt-2 text-lg font-medium text-gray-700">
//                       {item.title}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               {/* Bottom images */}
//               <div className="flex lg:col-span-2 md:w-full gap-6 md:-mt-11 ">
//                 {[portfolio[3], portfolio[4]].map((item, idx) => (
//                   <div key={idx} >
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       width={800}
//                       height={350}
//                       className="w-full h-72 object-cover md:h-[350px] md:w-auto md:-mt-92 "
//                     />
//                     <p className="mt-2 text-lg font-medium text-gray-700">
//                       {item.title}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* How it Works */}
//       <section className="font-mono bg-gray-50">
//         <h3 className="text-sm uppercase text-gray-400 mb-2 text-center">
//           How it Works
//         </h3>
//         <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
//           How We Bring Your Vision to Life
//         </h2>
//         <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-center">
//           A simple seamless process to create stunning architectural and
//           interior designs
//         </p>

//         <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
//           {portfolioDetail.map((step, index) => (
//             <div
//               key={index}
//               className="p-6 hover:shadow-inner shadow-lg scale-105 duration-300 bg-no-repeat bg-center bg-contain   border-dotted odd:border-black even:border-black "
//               style={{
//                 backgroundImage: `url('/assets/logo.png')`,
//                 backgroundColor: "rgba(255,255,255,0.5)", // optional light background
//                 backgroundBlendMode: "overlay",
//               }}
//             >
//               <p className="text-sm text-gray-800 mb-2">Step {index + 1}</p>
//               <h3 className="text-xl font-semibold mb-2 text-left">
//                 {step.title}
//               </h3>
//               <p className="text-gray-900 text-left">{step.description}</p>
//             </div>
//           ))}
//         </div>

//         {/* Final Showcase Section */}
//         <div className="mt-16 relative w-full max-w-7xl mx-auto">
//           <Image
//             src="/assets/homcard6.jpg"
//             alt="Interior Design Showcase"
//             width={1600}
//             height={600}
//             className="w-full object-cover"
//           />
//           <h1 className="absolute top-[30%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xs md:text-5xl font-mono bg-black/10 px-4 py-2 rounded">
//             Shape Your Space <br /> with{" "}
//             <span className="font-mono">Al Saif</span>
//           </h1>
//         </div>
//         <div className="m-3 ">
//           <h2 className="text-md font-thin m-10  md:w-1/4 px-4 ">
//                 P O P U L A R C A T E G O R I E S
//               </h2>
//           <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 m-5 lg:m-10 ">
//             {/* Sidebar */}
//             <div className="hidden bg-white md:flex md:flex-col  w-full md:w-1/6 p-4 lg:mt-0  h-full py-10 ">
              

//               <ul className="space-y-5 md:flex md:flex-col items-start ">
//                 {categories.map((cat) => (
//                   <button
//                     key={cat.key}
//                     onClick={() => setSelectedCategory(cat.key)}
//                     className={`transition-colors duration-200 ${
//                       selectedCategory === cat.key
//                         ? "text-gray-900 font-semibold"
//                         : "text-gray-500 hover:text-gray-900"
//                     }`}
//                   >
//                     {cat.title}
//                   </button>
//                 ))}
//               </ul>
//             </div>

//             {/* Main Content */}
//             <div className="w-full md:w-3/4 p-4 max-h-[80vh] overflow-y-auto">
//               <div className="flex justify-between items-center mb-4">
//                 <h1 className="text-2xl font-bold"></h1>
//                 {/* <button className="bg-black text-white text-xs font-thin px-10 py-1 rounded-full">VIEW ALL <br /> PRODUCTS</button> */}
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:mt-10">
//                 {(categoryData[selectedCategory] || []).map((item, index) => (
//                   <div
//                     key={index}
//                     className="bg-bg-gray-50   overflow-hidden  lg:odd:mb-10 "
//                   >
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       width={600}
//                       height={208}
//                       className="w-full h-52 object-contain md:h-72 lg:h-80 lg:object-cover"
//                     />
//                     <div className="p-4">
//                       <h3 className="text-lg font-semibold">{item.title}</h3>
//                       <div className="flex justify-between lg:mt-16">
//                         {/* <p className="text-gray-500 text-xs">{article.category}</p>
//                 <p className="text-gray-500 text-xs text-end"> {article.date}</p> */}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <FooterStyle />
//         <Footer />
//       </section>
//     </>
//   );
// };

// export default Portfolio;




"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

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
    ? portfolio.slice(0, 3)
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

        <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] px-5 py-20 sm:px-8 md:py-28 lg:px-14 md:m-10">
          <div className="mx-auto max-w-[1500px]">

            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>
                {/* <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#A18451]" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
                    Selected Projects
                  </p>
                </div> */}

                <h2 className="font-serif text-4xl text-[#242321] sm:text-5xl md:text-6xl">
                  Our work,{" "}
                  <span className=" text-[#A18451]">
                    in focus.
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[#77756F]">
                A closer look at spaces shaped through design thinking,
                technical coordination and careful execution.
              </p>

            </div>

            {featuredProjects.length > 0 ? (

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">

                {featuredProjects.map((project, index) => (

                  <motion.article
                    key={project.id || index}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className={
                      index === 0
                        ? "group lg:col-span-7"
                        : "group lg:col-span-5"
                    }
                  >

                    <div
                      className={`relative overflow-hidden bg-[#E4DED2] ${
                        index === 0
                          ? "aspect-[4/3] lg:aspect-[1.25/1]"
                          : "aspect-[4/3]"
                      }`}
                    >

                      <Image
                        src={project.image}
                        alt={project.title || "Al Saif project"}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-90" />

                      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-7">

                        <div>
                          <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#E2C995]">
                            FEATURED WORK
                          </p>

                          <h3 className="font-serif text-2xl text-white sm:text-3xl">
                            {project.title}
                          </h3>
                        </div>

                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 text-white transition duration-300 group-hover:border-[#C6A66D] group-hover:bg-[#C6A66D] group-hover:text-white">
                          <FiArrowUpRight className="text-xl" />
                        </span>

                      </div>
                    </div>

                  </motion.article>

                ))}

              </div>

            ) : (

              <p className="border border-[#DED8CD] bg-white p-8 text-sm text-[#77736B]">
                Featured projects will appear here when project information
                is added.
              </p>

            )}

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
