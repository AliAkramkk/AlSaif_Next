"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

import Navbar from "@/components/Navbar";
import Clients from "@/components/Clients";
import Alsaif from "@/components/Alsaif";
import HomeProjects from "@/components/HomeProjects";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import FooterStyle from "@/components/FooterStyle";
import ServiceCard from "@/components/ServiceCard";

import roomImg from "../../public/assets/hom1.jpg";

// uses the Cormorant font if you added next/font, otherwise falls back to Georgia
const display = "font-[family-name:var(--font-display,Georgia,serif)]";

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="Al Saif Decor | Office Interior Design, Structure Work & Fit-Out Solutions in UAE"
        description="Transform your workspace with Al Saif Decor. We specialize in office interior design, complete structure work, and fit-out services across the UAE. Quality, innovation, and excellence since 2006."
        keywords="Office Interior Design, Structure Work, Office Fit-Out UAE, Commercial Interiors, Al Saif Decor, Office Renovation, Interior Contractors UAE"
        canonical="https://www.alsaifdecor.com"
      />

      <Navbar />

      <main className="overflow-x-clip bg-white text-[#242321]">
       
       
{/* 
<section className="bg-[#ffffff] text-[#242321]">
  <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 py-20 sm:px-10 lg:min-h-[740px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-14 lg:py-24">

    
    <div className="relative z-10 max-w-xl">

      <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-black/60">
      
        INTERIOR DESIGN · FIT-OUT · FURNITURE
      </p>

      <h1
        className={`${display} text-[48px] leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px]`}
      >
        Spaces that
        <br />
        <span className=" text-[#B18D53]">
          feel like home.
        </span>
       
      </h1>

      <p className="mt-8 max-w-[440px] text-[14px] leading-[2] text-[#77736B] sm:text-[15px]">
        From interior design and fit-out to MEP, approvals and
        bespoke furniture manufactured in-house, we deliver
        complete interior solutions across the UAE.
      </p>

   
      <div className="mt-10 flex flex-wrap items-center gap-5">

        <Link
          href="/contact"
          className="inline-flex items-center gap-10 bg-[#1A1A1A] text-white px-7 py-4 rounded-md text-xs font-semibold hover:bg-[#8A6A2F] transition-colors duration-300"
        >
          Start a project

          <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>

        <Link
          href="/portfolio"
          className="inline-flex items-center gap-3 text-xs font-semibold hover:text-[#8A6A2F] transition-colors
              duration-300"
        >
          Explore our work
          
          <FiArrowDown className="transition-transform group-hover:translate-x-1" />
        </Link>

      </div>

    
      <div className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-6 border-t border-[#DDD9D0] pt-7">

        <div>
          <p className={`${display} text-3xl text-[#8A6A2F]`}>
            2006
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77736B]">
            Established
          </p>
        </div>

        <div className="h-10 w-px bg-[#DDD9D0]" />

        <div>
          <p className={`${display} text-3xl text-[#8A6A2F]`}>
            In-house
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77736B]">
            Furniture manufacturing
          </p>
        </div>

      </div>
    </div>

   
    <div className="relative mt-2 lg:mt-0">

     
      <div className="absolute -right-3 -top-3 h-full w-full border border-[#C6A66D]/60 sm:-right-5 sm:-top-5" />

      <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE6DE] sm:aspect-[5/4] lg:aspect-[4/5]">

        <Image
          src={roomImg}
          alt="Interior design and fit-out project by Al Saif Decor"
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <div className="absolute bottom-5 left-5 text-white">
          <p className="text-[9px] font-medium uppercase tracking-[0.2em]">
            AL SAIF DECOR
          </p>
        
        </div>

      </div>

   
      <div className="absolute -bottom-6 left-5 z-10 bg-white px-6 py-5 shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:-left-8 sm:bottom-10 sm:px-8">

        <p className={`${display} text-2xl italic text-[#292720]`}>
          One team.
        </p>

        <p className="mt-1 text-[9px] font-semibold tracking-[0.16em] text-[#8A6A2F]">
          COMPLETE PROJECT DELIVERY
        </p>

      </div>

    </div>
  </div>
</section> */}


{/* HERO — AL SAIF EDITORIAL DESIGN */}

<section className="relative overflow-hidden bg-[#ffffff] text-[#3A332C] ">
{/* F3EFE6 */}
  <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 py-16 sm:px-10 lg:min-h-[720px] lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-20">

    {/* LEFT CONTENT */}
    <div className="relative z-10 max-w-xl">

      {/* Eyebrow */}
      <p className="mb-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#8A7B69]">
        <span className="h-px w-9 bg-[#B99A6B]" />
        INTERIOR DESIGN & DECOR
      </p>

      {/* Heading */}
      <h1
        className={`${display} text-[50px] font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px]`}
      >
        Spaces that
        <br />
        <span className="text-[#967B55]">
          feel like home.
        </span>
      </h1>

      {/* Tagline */}
      <p className="mt-7 font-serif text-[21px] italic leading-relaxed text-[#6B5D4E] sm:text-[23px]">
        Thoughtful interiors, made personal.
      </p>

      {/* Description */}
      <p className="mt-6 max-w-[390px] text-[13px] leading-[2] text-[#777064] sm:text-sm">
        From interior design and fit-out to MEP, approvals and
        bespoke furniture manufactured in-house, we create
        thoughtful spaces with quality and precision across the UAE.
      </p>

      {/* CTA */}
      <div className="mt-9 flex flex-wrap items-center gap-8">

        <Link
          href="/portfolio"
          className="group inline-flex items-center gap-3 border-b border-[#A77B45] pb-2 text-[10px] font-semibold tracking-[0.16em] text-[#493B2D] transition-colors duration-300 hover:text-[#A77B45]"
        >
          EXPLORE OUR WORK

          <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>

        {/* <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#766B5E] transition-colors duration-300 hover:text-[#A77B45]"
        >
          START A PROJECT

          <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link> */}

      </div>

      {/* COMPANY DETAILS */}
      <div className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-5 border-t border-[#DCD5C8] pt-6">

        <div>
          <p className={`${display} text-[27px] text-[#8A7150]`}>
            Since 2006
          </p>

          <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#82796C]">
            Industry experience
          </p>
        </div>

        <div className="hidden h-10 w-px bg-[#DCD5C8] sm:block" />

        <div>
          <p className={`${display} text-[27px] text-[#8A7150]`}>
            In-house
          </p>

          <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#82796C]">
            Furniture manufacturing
          </p>
        </div>

      </div>

    </div>


    {/* RIGHT — CSS ROOM SCENE */}
    <div className="relative mt-3 w-full lg:mt-16">

      {/* Decorative frame */}
      <div className="absolute -right-3 -top-3 h-full w-full border border-[#B99A6B]/50 sm:-right-5 sm:-top-5" />

      {/* Room container */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#e6e3d3] sm:aspect-[5/4] lg:aspect-[4/5]">
{/* bg-[#E6E3D3] */}
        {/* WALL */}
        <div className="absolute inset-0 bg-[#ffc0c0]/30" />

        {/* Wall panel detail */}
        <div className="absolute left-[7%] top-0 h-[70%] w-[1px] bg-[#D4CFBD]/70" />

        <div className="absolute left-[34%] top-0 h-[70%] w-[1px] bg-[#D4CFBD]/70" />

        {/* Window */}
        <div className="absolute right-[9%] top-[10%] h-[43%] w-[34%] overflow-hidden border-[5px] border-[#F2EEE4] bg-[#D4D9CF]">

          <div className="absolute inset-0 bg-gradient-to-b from-[#CDD5CF] to-[#E8E1D1]" />

          {/* Window divisions */}
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-[#F2EEE4]" />
          <div className="absolute left-0 top-1/2 h-[2px] w-full bg-[#F2EEE4]" />

          {/* Outdoor light */}
          <div className="absolute right-[10%] top-[10%] h-[30%] w-[35%] rounded-full bg-[#E8D9B9]/60 blur-xl" />

        </div>

        {/* Curtain */}
        <div className="absolute right-[43%] top-[8%] h-[48%] w-[5%] bg-[#C5BBA7]/70" />

        {/* Pendant light wire */}
        <div className="absolute left-[43%] top-0 h-[24%] w-px bg-[#5A554B]" />

        {/* Pendant lamp */}
        <div className="absolute left-[38%] top-[23%] h-[3.5%] w-[11%] rounded-t-full bg-[#8E8775]" />

        <div className="absolute left-[40%] top-[25%] h-[2%] w-[7%] rounded-b-full bg-[#A59A81]" />

        {/* Floor */}
        <div className="absolute bottom-0 left-0 h-[32%] w-full bg-[#A39C86]" />

        {/* Wall / floor transition */}
        <div className="absolute bottom-[32%] left-0 h-[1.2%] w-full bg-[#C4BCA9]" />

        {/* Sofa shadow */}
        <div className="absolute bottom-[12%] left-[16%] h-[5%] w-[72%] rounded-full bg-[#625F50]/20 blur-md" />

        {/* Sofa back */}
        <div className="absolute bottom-[26%] left-[10%] h-[25%] w-[76%] rounded-t-[2.5cqw] bg-[#9C957F]" />

        {/* Sofa cushions */}
        <div className="absolute bottom-[26%] left-[12%] h-[19%] w-[35%] rounded-tl-[1.5cqw] bg-[#A9A18C]" />

        <div className="absolute bottom-[26%] left-[49%] h-[19%] w-[35%] rounded-tr-[1.5cqw] bg-[#8F8875]" />

        {/* Sofa seat */}
        <div className="absolute bottom-[20%] left-[8%] h-[10%] w-[82%] rounded-[1.2cqw] bg-[#938C77]" />

        {/* Sofa arm */}
        <div className="absolute bottom-[20%] left-[7%] h-[18%] w-[9%] rounded-[1cqw] bg-[#8C856F]" />

        <div className="absolute bottom-[20%] right-[8%] h-[18%] w-[9%] rounded-[1cqw] bg-[#8C856F]" />

        {/* Coffee table */}

        {/* <div className="absolute bottom-[12%] left-[37%] h-[9%] w-[2px] bg-[#685E4D]" />

        <div className="absolute bottom-[12%] right-[37%] h-[9%] w-[2px] bg-[#685E4D]" />

        <div className="absolute bottom-[12%] left-[33%] h-[3%] w-[36%] rounded-full bg-[#756C5B]" /> */}
        {/* Decorative plant */}
        <div className="absolute bottom-[32%] right-[7%] h-[15%] w-[2px] bg-[#74785D]" />

        <div className="absolute bottom-[43%] right-[3%] h-[9%] w-[12%] rotate-[-30deg] rounded-full bg-[#7E8569]" />

        <div className="absolute bottom-[44%] right-[7%] h-[9%] w-[12%] rotate-[30deg] rounded-full bg-[#8A9273]" />

        {/* Plant pot */}
        <div className="absolute bottom-[32%] right-[4%] h-[6%] w-[9%] rounded-b-md bg-[#A58E72]" />

        {/* Scene caption */}
        <div className="absolute bottom-0 left-0 z-10 w-full bg-gradient-to-t from-[#29261F]/30 to-transparent px-6 pb-5 pt-12">
          <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white">
            AL SAIF DECOR
          </p>
        </div>

      </div>

    

    </div>

  </div>
</section>


        <ServiceCard />
        <Alsaif />
        <HomeProjects />
        <Clients />

        
      </main>

      <FooterStyle />
      <Footer />
    </>
  );
}

// import Image from "next/image";
// import Link from "next/link";
// import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";

// import Navbar from "@/components/Navbar";
// import Clients from "@/components/Clients";
// import Alsaif from "@/components/Alsaif";
// import HomeProjects from "@/components/HomeProjects";
// import Footer from "@/components/Footer";
// import SeoHead from "@/components/SeoHead";
// import FooterStyle from "@/components/FooterStyle";
// import ServiceCard from "@/components/ServiceCard";

// export default function HomePage() {
//   return (
//     <>
//       <SeoHead
//         title="Al Saif Decor | Interior Fit-Out, Engineering & Furniture Manufacturing UAE"
//         description="Al Saif delivers integrated interior design, fit-out, MEP, CCTV, project execution and bespoke furniture manufacturing solutions across the UAE."
//         keywords="Interior Fit Out UAE, Interior Contracting Dubai, MEP Services UAE, Custom Furniture Manufacturing UAE, Architectural Design UAE, Al Saif Decor"
//         canonical="https://www.alsaifdecor.com"
//       />

//       <main className="overflow-hidden bg-white">
//         <Navbar />

//         {/* HERO SECTION */}
//         <section className="relative bg-white text-[#242321]">
//           <div className="mx-auto grid min-h-[680px] max-w-[1600px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 md:min-h-[720px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-14 lg:py-20">

//             {/* LEFT CONTENT */}
//             <div className="relative z-10 max-w-2xl">
//               <div className="mb-8 flex items-center gap-3">
//                 <span className="h-px w-10 bg-[#C6A66D]" />

//                 <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A18451] sm:text-xs">
//                   Integrated Project Solutions · UAE
//                 </p>
//               </div>

//               <h1 className="font-serif text-[49px] font-normal leading-[1.08] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[76px]">
//                 We Design.
//                 <br />
//                 We Engineer.
//                 <br />
//                 <span className="italic text-[#B18D53]">
//                   We Deliver.
//                 </span>
//               </h1>

//               <p className="mt-8 max-w-lg text-sm leading-8 text-[#77756F] sm:text-base">
//                 From architectural design and interior fit-out to
//                 engineering and bespoke furniture manufacturing,
//                 we bring every part of your project together under
//                 one roof.
//               </p>

//               {/* CALL TO ACTIONS */}
//               <div className="mt-10 flex flex-col gap-4 sm:flex-row">
//                 <Link
//                   href="/portfolio"
//                   className="group inline-flex items-center justify-center gap-4 bg-[#C6A66D] px-7 py-4 text-[11px] font-semibold tracking-[0.14em] text-white transition hover:bg-[#A18451]"
//                 >
//                   EXPLORE OUR PROJECTS

//                   <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//                 </Link>

//                <Link
//   href="/contact"
//   className="relative inline-flex items-center justify-center gap-3
//   border border-[#D8D5CE] px-7 py-4
//   text-[11px] font-semibold tracking-[0.14em]
//   text-[#242321] overflow-hidden
//   before:absolute before:inset-0
//   before:bg-black before:scale-x-0
//   before:origin-left before:transition-transform
//   before:duration-300 before:ease-out
//   hover:before:scale-x-100
//   hover:text-white transition-colors duration-600"
// >
//   <span className="relative z-10 flex items-center gap-3">
//     DISCUSS YOUR PROJECT
//     <FiArrowUpRight className="text-lg" />
//   </span>
// </Link>
//               </div>

//               {/* MINIMAL TRUST INDICATORS */}
//               <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-[#E9E6DF] pt-6">
//                 <div>
//                   <p className="font-serif text-2xl text-[#A18451]">
//                     Since 2006
//                   </p>

//                   <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77756F]">
//                     Industry experience
//                   </p>
//                 </div>

//                 <div className="hidden h-10 w-px bg-[#E9E6DF] sm:block" />

//                 <div>
//                   <p className="font-serif text-2xl text-[#A18451]">
//                     In-house
//                   </p>

//                   <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#77756F]">
//                     Furniture manufacturing
//                   </p>
//                 </div>
//               </div>

//               {/* SCROLL INDICATOR */}
//               <div className="mt-12 hidden items-center gap-4 lg:flex">
//                 <span className="text-[10px] tracking-[0.2em] text-[#77756F]">
//                   SCROLL TO EXPLORE
//                 </span>

//                 <FiChevronDown className="animate-bounce text-lg text-[#C6A66D]" />
//               </div>
//             </div>

//             {/* RIGHT VIDEO */}
//             <div className="relative min-h-[360px] sm:min-h-[480px] lg:min-h-[570px]">
//               <div className="absolute -right-3 -top-3 z-0 h-full w-full border border-[#C6A66D]/40 sm:-right-5 sm:-top-5" />

//               <div className="relative z-10 h-[360px] w-full overflow-hidden bg-[#F5F3EE] sm:h-[480px] lg:h-[570px]">
//                 <video
//                   className="absolute inset-0 h-full w-full object-cover"
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   preload="metadata"
//                   poster="/assets/hom1.jpg"
//                   aria-label="Al Saif Decor interior design and project work"
//                 >
//                   <source
//                     src="/assets/alsaif-hero.mp4"
//                     type="video/mp4"
//                   />
//                 </video>

//                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
//               </div>

//               {/* VIDEO CAPTION */}
//               <div className="absolute -bottom-5 left-5 z-20 bg-white px-6 py-4 shadow-lg sm:bottom-8 sm:-left-8 sm:px-8 sm:py-5">
//                 <p className="font-serif text-2xl italic text-[#242321] sm:text-3xl">
//                   One team.
//                 </p>

//                 <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#A18451]">
//                   COMPLETE PROJECT DELIVERY
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* BOTTOM CAPABILITIES */}
//           <div className="border-t border-[#E9E6DF]">
//             <div className="mx-auto grid max-w-[1600px] grid-cols-2 px-5 sm:px-8 md:grid-cols-4 lg:px-14">
//               {[
//                 "DESIGN & CONSULTANCY",
//                 "INTERIOR FIT-OUT",
//                 "ENGINEERING & MEP",
//                 "CUSTOM MANUFACTURING",
//               ].map((item, index) => (
//                 <div
//                   key={item}
//                   className={`flex min-h-[72px] items-center gap-3 py-4 ${
//                     index % 2 === 0 ? "pr-3" : "pl-3"
//                   } ${
//                     index < 2
//                       ? "border-b border-[#E9E6DF] md:border-b-0"
//                       : ""
//                   } ${
//                     index !== 0 && index !== 2
//                       ? "md:border-l md:border-[#E9E6DF] md:pl-6"
//                       : ""
//                   }`}
//                 >
//                   <span className="text-[10px] text-[#B18D53]">
//                     0{index + 1}
//                   </span>

//                   <span className="text-[9px] font-medium leading-5 tracking-[0.12em] text-[#66635D] sm:text-[10px]">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* SERVICES */}
//         <section id="services" className="scroll-mt-24 bg-white">
//           <ServiceCard />
//         </section>

//         {/* ABOUT / CAPABILITIES / WORKSHOP */}
//         <section id="workshop" className="scroll-mt-24 bg-white">
//           <Alsaif />
//         </section>

//         {/* SELECTED PROJECTS */}
//         <section id="projects" className="scroll-mt-24 bg-white">
//           <HomeProjects />
//         </section>

//         {/* CLIENTS */}
//         <section className="bg-white">
//           <Clients />
//         </section>

//         {/* FOOTER */}
//         <FooterStyle />
//         <Footer />
//       </main>
//     </>
//   );
// }
