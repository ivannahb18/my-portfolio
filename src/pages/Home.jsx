import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import profile from '../assets/images/profile.jpg'

function Home() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-6xl items-center justify-center px-6 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] px-8 py-14 text-center shadow-[0_18px_40px_rgba(26,26,26,0.08)] sm:px-12"
      >
        <h1 className="text-5xl font-light tracking-widest text-[#1a1a1a] sm:text-7xl">
          Ivanna Hidalgo
        </h1>
        <p className="mt-6 text-xl text-[#6b1f2a] sm:text-2xl">
          A Creative with lots of interests
        </p>
        <p className="mx-auto mt-6 max-w-4xl text-sm uppercase tracking-[0.14em] text-[#1a1a1a]/85 sm:text-base">
          UI/UX Design | Film & Editorial Makeup | Photo & Video Editing |
          Content Creation
        </p>

        <div className="mt-10 flex justify-center">
          <img
            src={profile}
            alt="Ivanna Hidalgo profile portrait"
            className="h-44 w-44 rounded-full border-4 border-[#87a878]/55 object-cover shadow-[0_10px_28px_rgba(107,31,42,0.2)] sm:h-52 sm:w-52"
          />
        </div>

        <div className="mx-auto mt-8 h-px w-28 bg-[#6b1f2a]/70" />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-full bg-[#6b1f2a] px-7 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[#f8f5f0] transition hover:bg-[#571922]"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-[#6b1f2a] bg-transparent px-7 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[#6b1f2a] transition hover:bg-[#6b1f2a] hover:text-[#f8f5f0]"
          >
            Contact Me
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default Home
