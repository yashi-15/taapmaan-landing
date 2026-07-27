import React, { useState } from 'react'
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className='py-20 bg-[#eaf2ff]'>
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl sm:text-4xl lg:text-5xl text-center text-primary font-extrabold uppercase tracking-tight mb-14'>
          Contact Us
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto items-start">
          <form
            onSubmit={handleSubmit}
            className="w-full lg:flex-1 bg-white rounded-2xl shadow-xl p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full rounded-md border-0 bg-slate-200 px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full rounded-md border-0 bg-slate-200 px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full rounded-md border-0 bg-slate-200 px-4 py-3 mb-4 text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Message"
              required
              rows={6}
              className="w-full rounded-md border-0 bg-slate-200 px-4 py-3 mb-6 text-slate-800 placeholder:text-slate-400 shadow-sm resize-y focus:outline-none focus:ring-2 focus:ring-secondary"
            ></textarea>

            <button
              type="submit"
              className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-secondary"
            >
              Send Message
            </button>

            {sent && (
              <p className="mt-4 text-sm font-semibold text-white">
                Thanks — your message has been sent.
              </p>
            )}
          </form>

          <div className="w-full lg:w-80 flex flex-col gap-8 pt-2">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-secondary text-white rounded-lg p-3 shrink-0">
                <FaMapMarkerAlt size={20} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary mb-1">Address</h4>
                <p className="text-slate-600">Sector 16A, SEO 59 lower ground floor</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-secondary text-white rounded-lg p-3 shrink-0">
                <FaEnvelope size={20} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary mb-1">Email</h4>
                <p className="text-slate-600">taapmaanlive@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs