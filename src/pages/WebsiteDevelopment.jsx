import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaGlobe,
  FaCommentDots,
  FaQuoteLeft,
  FaCheckCircle,
} from "react-icons/fa";

export default function WebsiteDevelopment() {
  const [showPopup, setShowPopup] = useState(false);

  const testimonials = [
    {
      name: "A. Gupta",
      feedback:
        "The portfolio website perfectly captured the brand identity. Clean design, smooth animations, and a creative flow throughout.",
    },
    {
      name: "V. Kumar",
      feedback:
        "The e-commerce site exceeded expectations. Fast, responsive, and easy to manage — exactly what we needed.",
    },
    {
      name: "S. R. G & Sons",
      feedback:
        "Delivered a scalable and visually appealing website that boosted our sales and online presence significantly.",
    },
  ];

  const projects = [
    {
      title: "Portfolio Website",
      desc: "Modern, responsive personal/brand portfolio websites with integrated contact forms and project showcases.",
      link: "https://armaanshukla.vercel.app/",
    },
    {
      title: "E-commerce Platform",
      desc: "Scalable, fast, and elegant e-commerce sites with product management, cart, and secure checkout functionality.",
      link: "https://vk-jwellers.vercel.app/",
    },
  ];

  // ✅ Handle form submission manually to trigger popup
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    try {
        await fetch("https://formsubmit.co/ajax/el/duhiza", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          projectType: form.projectType.value,
          message: form.message.value,
        }),
      });

      form.reset();
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3500);
    } catch (err) {
      alert("❌ Failed to send request. Please try again later.");
    }
  };

  return (
    <div className="bg-[#662700] text-white w-full overflow-hidden oswald-body relative">
      {/* ✅ Popup Confirmation */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.4 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#3F0E00] border border-[#FFD5A0]/50 text-[#FFD5A0] px-8 py-4 rounded-2xl shadow-lg flex items-center gap-3"
          >
            <FaCheckCircle className="text-[#FFD5A0] text-2xl" />
            <span className="font-semibold text-lg">
              Request Submitted Successfully!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 1️⃣ Raise a Request --- */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-[#3F0E00] to-[#662700]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="bbh-sans-hegarty text-5xl md:text-6xl font-bold mb-6 text-[#FFD5A0]">
            Raise a Request
          </h2>
          <p className="text-[#f7e8dc] mb-12 text-lg">
            Have a brand, business, or personal project that needs a website?
            Let’s collaborate to bring your vision to life.
          </p>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-6 text-black"
          >
            {/* --- Inputs --- */}
            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-[#FFD5A0]/20">
              <FaUser className="text-[#FFD5A0]" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                autoComplete="off"
                className="w-full bg-transparent text-white outline-none placeholder-[#f7e8dc]"
              />
            </div>

            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-[#FFD5A0]/20">
              <FaEnvelope className="text-[#FFD5A0]" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                autoComplete="off"
                className="w-full bg-transparent text-white outline-none placeholder-[#f7e8dc]"
              />
            </div>

            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-[#FFD5A0]/20">
              <FaGlobe className="text-[#FFD5A0]" />
              <input
                type="text"
                name="projectType"
                placeholder="Project Type (e.g. E-commerce, Portfolio)"
                required
                autoComplete="off"
                className="w-full bg-transparent text-white outline-none placeholder-[#f7e8dc]"
              />
            </div>

            <div className="flex items-start gap-3 bg-white/10 p-3 rounded-xl border border-[#FFD5A0]/20">
              <FaCommentDots className="text-[#FFD5A0] mt-1" />
              <textarea
                name="message"
                placeholder="Tell me about your idea..."
                rows="4"
                required
                className="w-full bg-transparent text-white outline-none resize-none placeholder-[#f7e8dc]"
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#FFD5A0] text-[#3F0E00] font-semibold py-3 px-8 rounded-xl mt-4 hover:bg-[#ffb366] transition-all"
            >
              Submit Request
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* --- 2️⃣ Testimonials Section --- */}
      <section className="py-20 px-6 md:px-20 bg-[#3F0E00] text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bbh-sans-hegarty text-5xl md:text-6xl font-bold mb-12 text-[#FFD5A0]"
        >
          What Clients Say
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 p-8 rounded-2xl shadow-lg border border-[#FFD5A0]/20 hover:shadow-[0_0_30px_#8B4513] transition-all"
            >
              <FaQuoteLeft className="text-[#FFD5A0] text-2xl mb-4 mx-auto" />
              <p className="text-[#f7e8dc] mb-4 italic">“{t.feedback}”</p>
              <h4 className="text-[#FFD5A0] font-semibold">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 3️⃣ Visit Live Projects --- */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-[#662700] to-[#3F0E00] text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bbh-sans-hegarty text-5xl md:text-6xl font-bold mb-12 text-[#FFD5A0]"
        >
          Visit Live Projects
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-2 max-w-5xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 p-8 rounded-2xl text-left hover:bg-white/20 border border-[#FFD5A0]/20 transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3 text-[#FFD5A0] bbh-sans-hegarty">
                {p.title}
              </h3>
              <p className="text-[#f7e8dc] mb-6">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3F0E00] bg-[#FFD5A0] py-2 px-6 rounded-xl font-semibold hover:bg-[#ffb366] transition-all"
              >
                View Live
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
