
'use client';

import { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import {
  FiArrowUpRight,
  FiMapPin,
  FiMail,
  FiPhone,
  FiMessageCircle,
} from 'react-icons/fi';

import 'react-phone-input-2/lib/style.css';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import FooterStyle from '@/components/FooterStyle';

const WHATSAPP_NUMBER = '971588742991';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Al Saif Decor,

I would like to discuss a project with your team.

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: +${formData.phone}

Project Details:
${formData.description}
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    toast.success('Opening WhatsApp to share your enquiry.');

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      description: '',
    });
  };

  return (
    <>
      <SeoHead
        title="Contact Al Saif Decor | Interior Fit-Out & Design UAE"
        description="Contact Al Saif Decor for interior design, fit-out, furniture manufacturing, MEP and contracting solutions across the UAE."
        keywords="Contact Al Saif Decor, Interior Fit Out UAE, Interior Design Sharjah, Furniture Manufacturing UAE"
        canonical="https://www.alsaifdecor.com/contact"
      />

      <Toaster position="top-right" />

      <Navbar />

      <main className="bg-[#F8F7F3] text-[#25241F]">

        {/* INTRODUCTION */}
        <section className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-14">
          <div className="max-w-7xl mx-auto">

            <div className="flex items-center gap-3 mb-7">
              {/* <span className="w-8 h-px bg-[#A88955]" /> */}
              <span className="text-[10px] md:text-xs uppercase tracking-[0.28em] text-[#8A7047]">
                Contact Al Saif Decor
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-end">
              <h1 className="font-[family-name:var(--font-display,Georgia,serif)] text-5xl md:text-6xl lg:text-7xl leading-[1.04] tracking-tight">
                Let’s create
                <br />
                something
                <br />
                <span className=" text-[#A88955]">
                  exceptional.
                </span>
              </h1>

              <div className="lg:pl-16 lg:pb-2">
                <p className="text-sm md:text-base text-[#77746D] leading-8 max-w-lg">
                  Have a project in mind? We would love to hear about it.
                  Whether it’s an interior transformation, a complete
                  fit-out, or a bespoke furniture requirement, our team
                  is ready to help bring your vision to life.
                </p>
              </div>
            </div>

            <div className="mt-14 border-t border-[#DCD8CE]" />
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="px-6 md:px-12 lg:px-20 pb-24">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-16 lg:gap-28">

            {/* LEFT: CONTACT INFORMATION */}
            <div className="space-y-12">

              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#A88955] mb-5">
                  Get in touch
                </p>

                <h2 className="font-[family-name:var(--font-display,Georgia,serif)] text-3xl md:text-4xl leading-tight">
                  We’re here to
                  <br />
                  <span className="">help you begin.</span>
                </h2>
              </div>

              {/* ADDRESS */}
              <div className="flex gap-5 border-b border-[#DEDAD0] pb-7">
                <div className="text-[#A88955] mt-1">
                  <FiMapPin size={19} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B877E] mb-3">
                    Visit our office
                  </p>

                  <p className="text-sm leading-7 text-[#393832]">
                    Office 307, Al Faisal Building 1,
                    <br />
                    King Faisal Street,
                    <br />
                    Sharjah, United Arab Emirates
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex gap-5 border-b border-[#DEDAD0] pb-7">
                <div className="text-[#A88955] mt-1">
                  <FiMail size={19} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B877E] mb-3">
                    Email us
                  </p>

                  <a
                    href="mailto:creative@alsaifdecor.com"
                    className="text-sm text-[#393832] hover:text-[#A88955] transition-colors"
                  >
                    creative@alsaifdecor.com
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex gap-5 border-b border-[#DEDAD0] pb-7">
                <div className="text-[#A88955] mt-1">
                  <FiPhone size={19} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B877E] mb-3">
                    Call us
                  </p>

                  <a
                    href="tel:+971588742991"
                    className="text-sm text-[#393832] hover:text-[#A88955] transition-colors"
                  >
                    +971 58 874 29 91
                  </a>
                </div>
              </div>

              {/* WHATSAPP */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm text-[#393832] hover:text-[#A88955] transition-colors"
              >
                <FiMessageCircle size={18} />
                <span>Chat with us on WhatsApp</span>
                <FiArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <div className="pt-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A88955] mb-3">
                  Our approach
                </p>

                <p className="font-[family-name:var(--font-display,Georgia,serif)] text-2xl italic text-[#77746D] leading-snug max-w-xs">
                  Thoughtful design. Precise execution. Complete solutions.
                </p>
              </div>
            </div>

            {/* RIGHT: ENQUIRY FORM */}
            <div className="bg-white border border-[#E9E5DC] p-7 md:p-10 lg:p-12">

              <div className="mb-10">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#A88955] mb-4">
                  Project enquiry
                </p>

                <h2 className="font-[family-name:var(--font-display,Georgia,serif)] text-3xl md:text-4xl">
                  Tell us about your project.
                </h2>

                <p className="text-sm text-[#8B877E] mt-3 leading-6">
                  Share a few details and our team will be happy to connect with you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">

                {/* NAME */}
                <div className="grid sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#77746D] mb-3"
                    >
                      First name <span className="text-[#A88955]">*</span>
                    </label>

                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Your first name"
                      required
                      className="w-full bg-transparent border-0 border-b border-[#DCD8CE] px-0 py-3 text-sm text-[#25241F] placeholder:text-[#B5B1A8] focus:border-[#A88955] focus:ring-0 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#77746D] mb-3"
                    >
                      Last name
                    </label>

                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Your last name"
                      className="w-full bg-transparent border-0 border-b border-[#DCD8CE] px-0 py-3 text-sm text-[#25241F] placeholder:text-[#B5B1A8] focus:border-[#A88955] focus:ring-0 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] uppercase tracking-[0.16em] text-[#77746D] mb-3"
                  >
                    Email address <span className="text-[#A88955]">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-transparent border-0 border-b border-[#DCD8CE] px-0 py-3 text-sm text-[#25241F] placeholder:text-[#B5B1A8] focus:border-[#A88955] focus:ring-0 outline-none transition-colors"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#77746D] mb-3">
                    Phone number <span className="text-[#A88955]">*</span>
                  </label>

                  <PhoneInput
                    country="ae"
                    value={formData.phone}
                    onChange={(phone) =>
                      setFormData((prev) => ({ ...prev, phone }))
                    }
                    enableSearch
                    inputProps={{
                      name: 'phone',
                      required: true,
                      autoComplete: 'tel',
                    }}
                    containerStyle={{ width: '100%' }}
                    inputStyle={{
                      width: '100%',
                      height: '46px',
                      border: 'none',
                      borderBottom: '1px solid #DCD8CE',
                      borderRadius: 0,
                      background: 'transparent',
                      color: '#25241F',
                      fontSize: '14px',
                      paddingLeft: '52px',
                    }}
                    buttonStyle={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid #DCD8CE',
                      borderRadius: 0,
                    }}
                    dropdownStyle={{
                      color: '#25241F',
                    }}
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="description"
                    className="block text-[10px] uppercase tracking-[0.16em] text-[#77746D] mb-3"
                  >
                    Tell us about your project <span className="text-[#A88955]">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="What are you looking to create?"
                    rows={4}
                    required
                    className="w-full bg-transparent border-0 border-b border-[#DCD8CE] px-0 py-3 text-sm text-[#25241F] placeholder:text-[#B5B1A8] focus:border-[#A88955] focus:ring-0 outline-none resize-none transition-colors"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group w-full sm:w-auto inline-flex items-center justify-between gap-12 bg-[#25241F] text-white px-7 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-[#A88955] transition-colors duration-300"
                >
                  Send your enquiry

                  <FiArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <p className="text-[11px] text-[#A6A197] leading-5">
                  By submitting, WhatsApp will open with your enquiry ready to send.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* BOTTOM STATEMENT */}
        <section className="bg-[#25241F] text-white px-6 md:px-12 lg:px-20 py-16 md:py-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between md:items-end gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66D] mb-5">
                Al Saif Decor · Since 2006
              </p>

              <h2 className="font-[family-name:var(--font-display,Georgia,serif)] text-3xl md:text-5xl leading-tight max-w-2xl">
                Every great space
                <br />
                <span className="italic text-[#C6A66D]">
                  starts with a conversation.
                </span>
              </h2>
            </div>

            <a
              href="mailto:creative@alsaifdecor.com"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] border-b border-[#77746D] pb-3 hover:border-[#C6A66D] transition-colors"
            >
              Email our team
              <FiArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </div>
        </section>
      </main>

      <FooterStyle />
      <Footer />
    </>
  );
};

export default ContactPage;
