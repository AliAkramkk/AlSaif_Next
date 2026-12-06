// import React from 'react';
// import Image from 'next/image';

// const FooterStyle = () => {
//   return (
//     <div className='-mb-16 mt-36'>
//       <div className="relative bg-gray-100 px-6 md:px-1 w-full  md:rounded-tr-full">
//         <div className='flex flex-row items-start relative'>
//           {/* Text Section */}
//           <div className="w-2/3 z-10">
//             <h1 className='mt-6 md:mt-5 text-2xl md:text-6xl font-stretch-50% px-3'>
//               Interest in <br />
//               <span>Working with Us?</span>
//             </h1>
//           </div>

//           {/* Image Positioned to the Right */}
//           <div className="hidden md:block w-1/3  justify-end pr-6 relative">
//             <div className="absolute -top-20 right-24  shadow-gray-500 shadow-2xl rounded-t-full bg-amber-200">
//               <Image
//                 src="/assets/proj1.jpg"
//                 alt="Interior Design"
//                 width={226}
//                 height={750}
//                 className=" h-[300px]  object-contain  rounded-t-full  "
//               />
//             </div>
//           </div>
//         </div>

//         {/* Paragraph Section */}
//         <div className='pt-14'> {/* push down to make room for image overlap */}
//           <p className='font-mono px-5'>
//             Do you have a passion for creating beautiful and functional spaces? If you are interested <br />
//             <span>in working with us please contact us or chat on WhatsApp</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FooterStyle;



import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const FooterStyle = () => {
  return (
    <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] px-5 py-16 sm:px-8 md:py-24 lg:px-14 md:m-24">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden bg-[#e6f0ec]">
        <div className="grid min-h-[380px] lg:grid-cols-[1.1fr_0.9fr]">
          {/* Text */}
          <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 md:px-16 lg:py-20">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#8A7045]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#725B38]">
                Start a Conversation
              </p>
            </div>

            <h2 className="max-w-2xl font-serif text-5xl leading-[1.08] text-[#20201E] sm:text-6xl md:text-7xl">
              Have a project
              <br />
              <span className=" text-[#B18D53]">
                in mind?
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#625F58] sm:text-base">
              Tell us what you are planning. Let’s discuss how our design,
              engineering, fit-out and manufacturing capabilities can
              bring your vision to life.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex w-fit items-center gap-5 bg-[#171715] px-7 py-4 text-[10px] font-semibold tracking-[0.16em] text-white transition hover:bg-[#8A7045]"
            >
              DISCUSS YOUR PROJECT
              <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative min-h-[260px] lg:min-h-full">
            <Image
              src="/assets/proj1.jpg"
              alt="Interior project by Al Saif Decor"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#171715]/10" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterStyle;
