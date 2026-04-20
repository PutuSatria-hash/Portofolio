'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useSpring, Variants } from 'framer-motion'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-black z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 bg-white/90 backdrop-blur-md border-b border-zinc-100' : 'py-8 bg-transparent'
      }`}>
        <nav className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="font-outfit text-xl font-bold tracking-tighter uppercase">
            Minimalist<span className="text-zinc-400">.</span>
          </Link>
          <ul className="hidden md:flex gap-12 list-none">
            {['Home', 'About', 'Work', 'Contact'].map((item) => (
              <li key={item}>
                <Link 
                  href={`#${item.toLowerCase()}`}
                  className="text-[0.85rem] font-medium uppercase tracking-widest text-zinc-500 hover:text-black transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="h-screen flex items-center px-6 md:px-12 bg-white">
          <div className="max-w-[1000px] mx-auto w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.span variants={itemVariants} className="block text-zinc-400 text-sm font-medium tracking-[0.2em] uppercase mb-6">
                Based in the intersection of clarity and impact
              </motion.span>
              <motion.h1 variants={itemVariants} className="font-outfit text-5xl md:text-8xl font-semibold leading-[0.95] mb-10 uppercase tracking-tighter">
                Precision in <br /> 
                <span className="text-zinc-300">every pixel.</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-500 max-w-[550px] mb-12 leading-relaxed">
                A designer focused on creating timeless digital experiences through extreme minimalism and functional clarity.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Link 
                  href="#work"
                  className="inline-flex items-center gap-4 text-[0.9rem] font-semibold uppercase tracking-widest group"
                >
                  <span className="pb-1 border-b-2 border-black group-hover:text-zinc-400 group-hover:border-zinc-400 transition-all">
                    Selected Works
                  </span>
                  <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-white text-black py-40 border-t border-zinc-100">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <span className="block text-[0.75rem] font-bold text-zinc-400 mb-12 tracking-[0.3em] uppercase">
                  01 / Philosophy
                </span>
                <h2 className="font-outfit text-4xl md:text-6xl font-semibold leading-[1.1] mb-10 uppercase">
                  Less but <br /> 
                  <span className="text-zinc-300">better.</span>
                </h2>
              </div>
              <div className="flex flex-col justify-end">
                <p className="text-xl md:text-2xl text-zinc-500 leading-relaxed mb-12 max-w-[600px]">
                  I believe that great design doesn't need to be loud. It needs to be clear. By focusing on typography, whitespace, and a refined grayscale palette, I create interfaces that feel premium and effortless.
                </p>
                <div className="flex gap-16 border-t border-zinc-100 pt-10">
                  <div>
                    <span className="block text-4xl font-bold mb-1 text-black">05+</span>
                    <span className="text-[0.7rem] text-zinc-400 uppercase tracking-widest font-bold">Years</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-bold mb-1 text-black">40+</span>
                    <span className="text-[0.7rem] text-zinc-400 uppercase tracking-widest font-bold">Clients</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-40 bg-white">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <span className="block text-[0.75rem] font-bold text-zinc-400 mb-20 tracking-[0.3em] uppercase">
              02 / Portfolio
            </span>
            <div className="flex flex-col">
              {[
                { title: 'Lumina Digital', category: 'Identity & Web', year: '2024' },
                { title: 'Nexus System', category: 'Platform Design', year: '2023' },
                { title: 'Aether Studio', category: 'Visual Language', year: '2023' },
                { title: 'Mono Archive', category: 'Typography', year: '2022' },
              ].map((project, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 20 }}
                  className="group flex flex-col md:flex-row justify-between items-start md:items-center py-16 border-b border-zinc-100 cursor-pointer transition-colors hover:bg-zinc-50/50 px-4"
                >
                  <div className="mb-4 md:mb-0">
                    <span className="block text-xs text-zinc-400 mb-2 font-medium tracking-tighter">0{index + 1}</span>
                    <h3 className="font-outfit text-4xl md:text-7xl font-semibold uppercase tracking-tighter group-hover:text-zinc-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-10">
                    <span className="text-[0.8rem] text-zinc-400 uppercase tracking-widest font-medium">{project.category}</span>
                    <span className="hidden md:block text-[0.8rem] text-zinc-300 font-mono italic">{project.year}</span>
                    <div className="text-4xl font-light opacity-0 group-hover:opacity-100 transition-all">→</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-40 bg-white border-t border-zinc-100">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
            <span className="block text-[0.75rem] font-bold text-zinc-400 mb-16 tracking-[0.3em] uppercase">
              03 / Interaction
            </span>
            <h2 className="font-outfit text-5xl md:text-9xl font-semibold mb-20 uppercase tracking-tighter">
              Let's <span className="text-zinc-300">talk.</span>
            </h2>
            <Link 
              href="mailto:hello@example.com"
              className="text-2xl md:text-5xl font-light border-b-2 border-black pb-4 hover:text-zinc-400 hover:border-zinc-400 transition-all inline-block uppercase tracking-tighter"
            >
              hello@minimalist.com
            </Link>
            <div className="mt-32 flex justify-center gap-12">
              {['LinkedIn', 'Twitter', 'Dribbble'].map((social) => (
                <Link key={social} href="#" className="text-[0.75rem] font-bold text-zinc-400 hover:text-black transition-colors uppercase tracking-[0.2em]">
                  {social}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-zinc-100 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center text-[0.7rem] text-zinc-400 font-medium uppercase tracking-widest">
          <p>&copy; 2024 / Designed with Clarity</p>
          <p>Local Time / {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </footer>
    </div>
  )
}
