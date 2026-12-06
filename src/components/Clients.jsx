// import React from 'react';
// import clients from '../data/clientsData';

// const Clients = () => {
//   const allClients = [...clients, ...clients]; // duplicate for smooth loop

//   return (
//   <div className="bg-slate-50 py-10 px-6 md:px-10 md:py-3 overflow-hidden relative space-y-10">
//       {/* Inline keyframe CSS */}
//       <style>
//         {`
//           @keyframes slideLeft {
//             0% { transform: translateX(0); }
//             100% { transform: translateX(-50%); }
//           }
//           @keyframes slideRight {
//             0% { transform: translateX(-50%); }
//             100% { transform: translateX(0); }
//           }
//           .slider:hover {
//             animation-play-state: paused;
//           }
//         `}
//       </style>

//       {/* Title */}
//       <div className="flex flex-col md:flex-row items-center md:items-start">
//         <div className="w-full text-center">
         
//         </div>
//       </div>

//       {/* First Slider (Big Clients - Right to Left) */}
//       <div className="w-full overflow-hidden">
//         <div
//           className="flex space-x-10 w-max hover:animate-none"
//           style={{
//             animation: 'slideLeft 140s linear infinite ',
//           }}
//         >
//           {allClients.map((client, index) => (
//             <img
//               key={index}
//               src={client.logo}
//               alt={client.name}
//               className="h-10 md:h-14 w-auto object-contain hover:grayscale-0 transition duration-300 bg-transparent"
//             />
//           ))}
//         </div>
//       </div>

//       {/* Second Slider (Normal Clients - Left to Right) */}
//       <div className="w-full overflow-hidden">
//         <div
//           className="flex space-x-10 w-max slider"
//           style={{
//             animation: 'slideRight 70s linear infinite',
//           }}
//         >
//           {allClients.map((client, index) => (
//             <img
//               key={index}
//               src={client.logo}
//               alt={client.name}
//               className="h-7 md:h-10 w-auto object-contain hover:grayscale-0 transition duration-300 bg-transparent"
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Clients;




"use client";

import React from "react";
import clients from "../data/clientsData";

const Clients = () => {
  const allClients = Array.isArray(clients) ? clients : [];
  const repeatedClients = [...allClients, ...allClients];

  if (allClients.length === 0) return null;

  return (
    <section className="overflow-hidden bg-white py-20 md:py-24">
      <style jsx>{`
        @keyframes clientMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .client-track {
          animation: clientMarquee 55s linear infinite;
        }

        .client-track:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .client-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#A18451]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7045]">
              Our Network
            </p>
            <span className="h-px w-8 bg-[#A18451]" />
          </div>

          <h2 className="font-serif text-3xl text-[#20201E] sm:text-4xl">
            Built on trusted relationships.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#77736B]">
            We value the relationships we build with our clients and
            collaborators throughout every project.
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

        <div className="client-track flex w-max items-center gap-14 py-5 sm:gap-20">
          {repeatedClients.map((client, index) => (
            <div
              key={`${client.name || "client"}-${index}`}
              className="flex h-16 w-32 shrink-0 items-center justify-center sm:w-40"
            >
              <img
                src={client.logo}
                alt={client.name || "Client logo"}
                loading="lazy"
                className="max-h-12 max-w-full object-contain opacity-65 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-14"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
