"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { offices, contactEmail } from "../lib/utils";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "General Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const interests = [
    "General Inquiry",
    "Hotels & Hospitality",
    "Education Partnerships",
    "Healthcare Collaborations",
    "Investment Opportunities",
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill out name, email and message");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || "Unable to send enquiry. Please try again later.");
      }

      toast.success("Thank you. We've received your enquiry.", {
        description: "Our team will review it and respond shortly.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        interest: "General Inquiry",
        message: "",
      });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to send enquiry. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-9">
        <div className="max-w-2xl">
          <div className="uppercase tracking-[3px] text-sm text-[#C5A46E] font-semibold">
            LET'S TALK
          </div>
          <h1 className="section-heading text-6xl tracking-[-2px] font-semibold mt-2 leading-none">
            Get in touch
          </h1>
          <p className="mt-4 text-xl text-[#475569]">
            Whether you're exploring a home, a partnership, or investment — our
            team is ready to assist.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 grid lg:grid-cols-5 gap-x-12 gap-y-12">
        {/* FORM */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs tracking-widest text-[#64748B] mb-1.5">
                  YOUR NAME
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  required
                  className="form-input w-full px-6 py-[15px] rounded-2xl text-[15px]"
                  placeholder="Full Name"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-[#64748B] mb-1.5">
                  PHONE NUMBER
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  className="form-input w-full px-6 py-[15px] rounded-2xl text-[15px]"
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest text-[#64748B] mb-1.5">
                EMAIL ADDRESS
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                required
                className="form-input w-full px-6 py-[15px] rounded-2xl text-[15px]"
                placeholder="you@domain.com"
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest text-[#64748B] mb-1.5">
                I'M INTERESTED IN
              </label>
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="form-input w-full px-6 py-[17px] rounded-2xl text-[15px] bg-white"
              >
                {interests.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-widest text-[#64748B] mb-1.5">
                YOUR MESSAGE
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="form-input w-full px-6 py-5 rounded-3xl text-[15px] resize-y"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full sm:w-auto px-12 py-4 rounded-2xl font-semibold text-base disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </button>
            <p className="text-xs text-[#64748B]">
              We typically respond within one business day.
            </p>
          </form>
        </div>

        {/* CONTACT INFO + OFFICES */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="uppercase text-xs text-[#C5A46E] font-semibold tracking-widest mb-3">
              DIRECT CONTACT
            </div>
            <div className="space-y-4 text-[15px]">
              <a
                href={offices[1].phoneHref}
                className="flex items-start gap-4 group"
              >
                <Phone
                  className="text-[#C5A46E] mt-1 flex-shrink-0"
                  size={19}
                />
                <div>
                  <div className="font-medium group-hover:text-[#C5A46E]">
                    {offices[1].phone}
                  </div>
                  <div className="text-sm text-[#64748B]">{offices[1].label}</div>
                </div>
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="flex items-start gap-4 group"
              >
                <Mail className="text-[#C5A46E] mt-1 flex-shrink-0" size={19} />
                <div className="group-hover:text-[#C5A46E]">
                  {contactEmail}
                </div>
              </a>
            </div>
          </div>

          {/* Offices */}
          <div>
            <div className="uppercase text-xs text-[#C5A46E] font-semibold tracking-widest mb-4">
              VISIT OUR OFFICES
            </div>

            <div className="space-y-4">
              {offices.map((office) => (
                <div key={office.city} className="location-card bg-white border p-7 rounded-2xl">
                  <div className="flex gap-2 mb-1">
                    <MapPin size={18} className="text-[#C5A46E]" />{" "}
                    <span className="font-semibold">{office.label}</span>
                  </div>
                  <div className="pl-6 text-sm text-[#334155] leading-relaxed">
                    {office.lines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < office.lines.length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                  <div className="pl-6 mt-2 flex items-center gap-1.5 text-xs text-[#64748B]">
                    <Clock size={14} /> {office.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border">
            <iframe
              src="https://www.google.com/maps?q=Hotel+Pearl+Heritage,+Jaipur&output=embed"
              width="100%"
              height="230"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
