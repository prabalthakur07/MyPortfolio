"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.8 },
  }),
};

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-[#070707] to-[#111] text-white min-h-screen overflow-x-hidden">

      {/* Glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-[140px] top-[-150px] left-[-150px]" />
        <div className="absolute w-[500px] h-[500px] bg-blue-400/20 blur-[140px] bottom-[-150px] right-[-150px]" />
      </div>

      {/* Navbar */}
      <div className="fixed w-full flex justify-between px-10 py-4 bg-black/30 backdrop-blur border-b border-white/10 z-50">
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
          Prabal.dev
        </h1>
        <div className="flex gap-6 text-sm">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      {/* HERO */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 pt-20">

        {/* LEFT */}
        <div className="max-w-xl">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-5xl font-bold leading-tight"
          >
            Hi, I'm <span className="text-purple-400">Prabal</span> 👋
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="mt-4 text-gray-300"
          >
            I build modern web apps, solve real-world problems and love creating smooth UI experiences.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 flex gap-4"
          >
            <a href="#projects" className="bg-white text-black px-6 py-2 rounded-lg hover:scale-105 transition">
              View Work
            </a>
            <a href="#contact" className="border px-6 py-2 rounded-lg hover:bg-white hover:text-black transition">
              Contact
            </a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE (better full dev illustration) */}
        <motion.img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          className="w-80 mt-10 md:mt-0 drop-shadow-2xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "TravelConnect",
              desc: "Tourists connect with local guides and book trips easily",
              img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
            },
            {
              title: "Smart Waste Tracker",
              desc: "Tracks waste collection efficiency with smart dashboards",
              img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952"
            },
            {
              title: "AI Study Planner",
              desc: "Auto generates study schedule based on syllabus & exams",
              img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            },
            {
              title: "Local Help Finder",
              desc: "Find nearby services like electricians instantly",
              img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            },
            {
              title: "Portfolio Pro",
              desc: "Animated personal portfolio with modern UI",
              img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            },
            {
              title: "Food Waste Reducer 🍱",
              desc: "Connects restaurants with NGOs to reduce food wastage",
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              whileHover={{ scale: 1.06 }}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur hover:shadow-xl transition"
            >
              <img src={p.img} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="text-gray-300 mt-2">{p.desc}</p>
              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 text-center px-6">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" className="text-3xl font-bold mb-6">
          About Me
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-gray-300 max-w-3xl mx-auto leading-7"
        >
          I'm a passionate CSE student who loves building scalable and real-world problem solving applications.
          Currently focusing on DSA, React and backend development.
        </motion.p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <div className="flex justify-center gap-6 text-2xl">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="mailto:singhprabal328@gmail.com"><FaEnvelope /></a>
        </div>

        <p className="mt-4 text-gray-300">singhprabal328@gmail.com</p>
      </section>

    </main>
  );
}