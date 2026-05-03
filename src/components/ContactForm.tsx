"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    organisation: "",
    email: "",
    phone: "",
    service: "",
    brief: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Enquiry submitted successfully! We will get back to you within 2 working days.");
    setFormData({
      fullName: "",
      organisation: "",
      email: "",
      phone: "",
      service: "",
      brief: "",
    });
  };

  return (
    <section id="contact" className="w-full bg-white py-20 md:py-28 border-t border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ── 2-Column Responsive Form Grid ── */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* ════ LEFT COLUMN: Text & Info ════ */}
          <div className="w-full lg:w-[45%] flex flex-col justify-between">
            <div>
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-dashed border-black/30 mb-5">
                <span className="text-[13px] font-normal text-black tracking-wide">
                  Get in Touch
                </span>
              </div>

              {/* Header Title & Desc */}
              <h2 className="text-[36px] md:text-[48px] font-medium text-black leading-[1.12] tracking-[-0.03em] mb-4">
                Start your engineering<br />consultation today
              </h2>
              <p className="text-[15px] text-gray-500 leading-relaxed max-w-md mb-10">
                Tell us about your project. Our team will review your requirements and respond within 2 working days with a detailed proposal.
              </p>

              {/* Detailed Contact List */}
              <div className="flex flex-col gap-6">
                {/* Map Pin */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 shrink-0">
                    <MapPin className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-black mb-0.5">Address</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed max-w-xs">
                      MITECONS, MITE Campus, Badaga Mijar, Moodbidri – 574225, Karnataka
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 shrink-0">
                    <Phone className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-black mb-0.5">Phone</h4>
                    <p className="text-[14px] text-gray-600">
                      +91 94492 07661
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 shrink-0">
                    <Mail className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-black mb-0.5">Email</h4>
                    <p className="text-[14px] text-gray-600">
                      mitecons@mite.ac.in
                    </p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 shrink-0">
                    <Clock className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-black mb-0.5">Office Hours</h4>
                    <p className="text-[14px] text-gray-600">
                      Monday – Saturday, 9:00 AM – 5:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ════ RIGHT COLUMN: Enquiry Form ════ */}
          <div className="w-full lg:w-[55%] bg-gray-50/50 border border-gray-100/80 rounded-[28px] p-8 md:p-11 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <div className="mb-8">
              <h3 className="text-[20px] md:text-[24px] font-semibold text-black mb-1.5">
                Send an Enquiry
              </h3>
              <p className="text-[13.5px] text-gray-500">
                Fill in your details and we'll get back to you promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-medium text-black">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full h-11 px-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200 select-all"
                  />
                </div>

                {/* Organisation */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-medium text-black">
                    Organisation <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="organisation"
                    value={formData.organisation}
                    onChange={handleChange}
                    placeholder="Company / Dept. / Institution"
                    className="w-full h-11 px-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200 select-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-medium text-black">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full h-11 px-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200 select-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-medium text-black">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full h-11 px-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200 select-all"
                  />
                </div>
              </div>

              {/* Service Required */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-black">
                  Service Required <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full h-11 px-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200"
                >
                  <option value="">Select a service</option>
                  <option value="Civil & Structural">Civil & Structural Engineering</option>
                  <option value="MEP">MEP Engineering</option>
                  <option value="HVAC">HVAC Systems Design</option>
                  <option value="Institutional Consultancy">Institutional Consultancy</option>
                  <option value="Other">Other Engineering Support</option>
                </select>
              </div>

              {/* Project Brief */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-black">
                  Project Brief
                </label>
                <textarea
                  name="brief"
                  value={formData.brief}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Briefly describe your project, location, timeline, and any specific requirements..."
                  className="w-full p-4 text-[14px] bg-white border border-gray-200 rounded-xl focus:border-black focus:outline-none transition-all duration-200"
                />
              </div>

              {/* Submission CTA */}
              <button
                type="submit"
                className="w-full md:w-fit px-6 h-12 bg-black text-white text-[14px] font-medium rounded-xl hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2 select-none"
              >
                Submit Enquiry
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
