// 'use client';

// import Navbar from '@/components/Navbar';
// import ClientsLogo from '@/components/ClientsLogo';
// import Footer from '@/components/Footer';
// import Services from '@/components/Services';
// import SeoHead from '@/components/SeoHead'; // 🛜 Add SEO
// import Image from 'next/image';
// import excellence from '../../public/assets/excelence.jpg';
// import FooterStyle from '@/components/FooterStyle';

// const About = () => {
//   return (
//     <>
//       <SeoHead 
//         title="About Us - Al Saif Decor"
//         description="Since 2006, Al Saif Decor has delivered outstanding interior design and contracting services across the UAE. Discover our story and expertise."
//         keywords="About Al Saif Decor, Interior Design, Contracting, UAE, Excellence"
//         canonical="https://www.alsaifdecor.com/about"
//       />

//       <Navbar />

//       <section className="relative bg-white overflow-hidden ">
//         {/* Top Wave */}
//         <div className="absolute top-0 left-0 w-full ">
//           <svg viewBox="0 0 1440 320" className="w-full h-auto rotate-360">
//             <path
//               fill="#F9FAEB"
//               fillOpacity="1"
//               d="M0,96L48,85.3C96,75,192,53,288,64C384,75,480,117,576,128C672,139,768,117,864,106.7C960,96,1056,96,1152,90.7C1248,85,1344,75,1392,69.3L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
//             />
//           </svg>
//         </div>

//         {/* Content */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24 lg:px-8">
//           <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
            
//             {/* Image Section */}
//             <div className="flex-shrink-0 hidden sm:block">
//               <Image
//                 src="/assets/excelence.jpg"
//                 alt="17 Years of Excellence"
//                 width={160}
//                 height={160}
//                 className="w-28 sm:w-32 md:w-40 h-auto object-contain"
//                 priority
//               />
//             </div>

//             {/* Text Section */}
//             <div className="text-gray-700 max-w-3xl font-light ">
//               <h2 className="text-2xl sm:text-3xl font-mono text-black mb-4 sm:mb-6">
//                 Shape Your Space with Al Saif Decor
//               </h2>

//               {/* Short version for small screens */}
//               <div className="block md:hidden text-sm space-y-3 font-light">
//                 <p>
//                   Since 2006 Al Saif Decor has delivered quality and innovation across UAE interior design projects
//                 </p>
//                 <p>
//                   With a skilled team and strong partnerships  we provide timely cost-effective solutions tailored to each client
//                 </p>
//               </div>

//               {/* Full version for medium and larger screens */}
//               <div className="hidden md:block space-y-4 font-light">
//                 <p>
//                   Since our establishment in 2006  Al Saif Decor has been committed to delivering quality  integrity  and innovation across every project we undertake Our unwavering focus on excellence has earned us the trust of a broad and loyal client base positioning us as a key player in the contracting and interior design industry across the United Arab Emirates
//                 </p>
//                 <p>
//                   Over the years  our experience with major projects and partnerships has helped us master the intricacies of the business We believe success is built on collaboration — that&rsquo;s why we selectively build a team of skilled professionals who uphold our high standards in engineering and construction
//                 </p>
//                 <p>
//                   At Al Saif Decor  we continuously evolve by integrating cutting-edge project management systems and delivering timely tailored solutions to meet each clients needs We prioritize transparency  regular progress updates and cost-effective service — ensuring customer satisfaction at every step
//                 </p>
//                 <p>
//                   Our employees are the heart of our company Their dedication  expertise  and professionalism drive us forward With a grounded approach and a clear vision we believe the only direction is ahead And for us  the most powerful endorsement is a happy customer
//                 </p>
//               </div>

//             </div>
//           </div>
//         </div>

//         <ClientsLogo />
//         <Services />
//       </section>
// <FooterStyle />
//       <Footer />
//     </>
//   );
// };

// export default About;



'use client';

import Navbar from '@/components/Navbar';
import ClientsLogo from '@/components/ClientsLogo';
import Footer from '@/components/Footer';
import Services from '@/components/Services';
import SeoHead from '@/components/SeoHead';
import FooterStyle from '@/components/FooterStyle';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const capabilities = [
  {
    number: '01',
    title: 'Design',
    description:
      'Architectural design, interior concepts and detailed 3D visualisation that bring ideas to life.',
  },
  {
    number: '02',
    title: 'Engineering',
    description:
      'Integrated MEP, technical coordination and specialist systems planned around each project.',
  },
  {
    number: '03',
    title: 'Execution',
    description:
      'Interior fit-out and project delivery managed with attention to detail, quality and coordination.',
  },
  {
    number: '04',
    title: 'Manufacturing',
    description:
      'Bespoke furniture and joinery solutions supported by our own manufacturing workshop.',
  },
];

const values = [
  {
    number: '01',
    title: 'Quality in every detail',
    description:
      'We focus on materials, workmanship and finishing standards throughout every stage of a project.',
  },
  {
    number: '02',
    title: 'One coordinated team',
    description:
      'Design, engineering, execution and manufacturing work together to create a more connected process.',
  },
  {
    number: '03',
    title: 'Clear communication',
    description:
      'We believe in transparent discussions, practical planning and keeping clients informed.',
  },
];

const About = () => {
  return (
    <>
      <SeoHead
        title="About Al Saif Decor | Interior Contracting & Engineering UAE"
        description="Discover Al Saif Decor, an UAE-based company providing interior fit-out, architectural design, engineering, project execution and bespoke furniture manufacturing."
        keywords="Al Saif Decor, interior fit-out UAE, interior contracting Dubai, architectural design UAE, MEP services, furniture manufacturing UAE"
        canonical="https://www.alsaifdecor.com/about"
      />

      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#ffffff] text-black">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full border border-black/10" />
          <div className="absolute -top-24 -right-24 w-[350px] h-[350px] rounded-full border border-[#C6A66D]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-20 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="text-[#B18D53] text-xs sm:text-sm tracking-[0.28em] uppercase mb-7">
              About Al Saif Decor
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.04] tracking-tight">
              More than
              <br />
              <span className="text-[#B18D53] ">interiors.</span>
              <br />
              Complete solutions.
            </h1>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <p className="max-w-xl text-black/65 text-base sm:text-lg leading-8">
                We bring design, engineering, interior contracting and
                bespoke furniture manufacturing together to deliver
                thoughtfully executed spaces across the UAE.
              </p>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-3 text-sm text-black border-b border-[#C6A66D] pb-3 w-fit hover:text-[#C6A66D] transition"
              >
                Explore our projects
                <FiArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="h-1 bg-gradient-to-r from-transparent via-[#C6A66D] to-transparent opacity-70" />
      </section>

      {/* OUR STORY */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] py-20 sm:py-28 md:m-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <p className="text-[#A18451] text-xs tracking-[0.25em] uppercase mb-5">
                Our story
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20201E] leading-[1.1]">
                Built on experience.
                <br />
                Driven by <span className="">possibility.</span>
              </h2>

              <div className="w-16 h-[2px] bg-[#C6A66D] mt-8" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-7 space-y-6 text-[#62615D] text-base leading-8"
            >
              <p>
                Established in 2006, Al Saif Decor has developed its
                experience in the UAE contracting and interior design
                industry. Our approach is built around quality,
                professional collaboration and understanding the
                requirements of each project.
              </p>

              <p>
                We bring several disciplines together under one
                coordinated approach. From architectural design and
                interior concepts to engineering, fit-out, technical
                systems and project execution, we work to connect every
                stage of the process.
              </p>

              <p>
                Our furniture manufacturing workshop further supports
                this approach, allowing us to develop bespoke furniture
                and joinery solutions that complement the design and
                functional requirements of a space.
              </p>

              <p>
                Every project is an opportunity to combine thoughtful
                design with practical execution. Our aim is to create
                spaces that are functional, considered and built with
                care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14 sm:mb-20">
            <p className="text-[#A18451] text-xs tracking-[0.25em] uppercase mb-5">
              What brings it together
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20201E] leading-tight">
              One vision.
              <br />
              <span className="text-[#B18D53]">Four connected strengths.</span>
            </h2>

            <p className="text-[#77756F] leading-7 mt-6 max-w-2xl">
              Our integrated capabilities help create a more connected
              journey from the first design idea to the finished space.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#DEDCD5]">
            {capabilities.map((item) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="py-9 sm:px-7 border-b border-[#DEDCD5] lg:border-b-0 lg:border-r last:border-r-0 first:pl-0"
              >
                <span className="text-xs tracking-widest text-[#A18451]">
                  {item.number}
                </span>

                <h3 className="font-serif text-3xl text-[#20201E] mt-7 mb-4">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-[#77756F]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

   

      {/* OUR APPROACH */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-[#e6f0ec] py-20 sm:py-28 md:m-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <p className="text-[#A18451] text-xs tracking-[0.25em] uppercase mb-5">
                Our approach
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl text-[#20201E] leading-tight">
                The principles behind our work.
              </h2>
            </div>

            <div className="lg:col-span-8">
              {values.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-[48px_1fr] sm:grid-cols-[64px_1fr] gap-5 py-7 border-t border-[#DAD7CF]"
                >
                  <span className="text-sm text-[#A18451] pt-1">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#20201E]">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#77756F] leading-7 mt-3 max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING COMPONENTS */}
      <ClientsLogo />
      <Services />
      <FooterStyle />
      <Footer />
    </>
  );
};

export default About;
