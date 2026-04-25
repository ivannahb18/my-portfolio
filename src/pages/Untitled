import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import beautyTech from '../assets/images/beauty-tech.png'
import danceBaby from '../assets/images/dance-baby.jpg'
import redLight from '../assets/images/redlight.jpg'

const projects = [
  {
    title: 'Beauty Tech',
    category: 'UI / UX Design',
    description:
      "A booking-style app with a social media twist, made for beauty lovers and professionals alike. Served as UX research lead, guiding the team's research and contributing heavily to the app's design.",
    tags: ['Product Design', 'User Research', 'Prototyping', 'Figma'],
    image: beautyTech,
    imageAlt: 'Beauty Tech project preview',
    link: 'https://www.figma.com/proto/Ctc4rN6ovDPvAmJ51WoZpY/BeautyTech-High-Fidelity-Design?node-id=176-327&page-id=0%3A1&starting-point-node-id=29%3A228&t=RTonSEUlswJ0DZHV-1',
    linkLabel: 'View Prototype →',
  },
  {
    title: 'Dance Baby Music Video',
    category: 'Film & Editorial',
    description:
      'Used makeup artistry and content creation knowledge to create bold, alien-inspired looks. Considered costume, lighting, and color grading to ensure everything translated well on camera.',
    tags: ['Makeup Design', 'Film Makeup', 'Editorial Makeup'],
    image: danceBaby,
    imageAlt: 'Dance Baby music video preview',
    link: 'https://www.youtube.com/watch?v=mi1bti-opgY&t=1s',
    linkLabel: 'Watch Video →',
  },
  {
    title: 'Red Light Short Film',
    category: 'Film & Editorial',
    description:
      "Co-wrote and co-directed a student short film, while leading the art direction to shape the film's visual style and creative concept.",
    tags: [
      'Art Direction',
      'Creative Writing',
      'Costume & Makeup Design',
      'Media Management',
    ],
    image: redLight,
    imageAlt: 'Red Light short film preview',
    link: null,
    linkLabel: null,
  },
]

const beautyTechCaseStudy = {
  title: 'Beauty Tech',
  overview:
    "A booking-style app with a social media twist, made for beauty lovers and professionals alike. I served as the UX research lead, guiding our team's research and contributing heavily to the app's design.",
  problem:
    'The beauty industry lacks a centralized platform where beauty service providers and customers can connect both socially and professionally. This app bridges that gap by combining social platform features like interactive posts, explore feeds, likes and comments with practical tools like appointment booking and service reviews.',
  role: 'UX Research Lead, Product Design, Prototyping in Figma',
  solution:
    'The platform functions on two ends - Customer Side: browse beauty content, interact with posts, and book services. Beauty Technician Side: manage appointments, showcase work, list services, and build reputation with ratings and reviews.',
}

function Projects() {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false)

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] px-6 py-10 shadow-[0_18px_40px_rgba(26,26,26,0.08)] sm:px-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6b1f2a]">
            Featured Work
          </p>
          <h1 className="mt-4 text-4xl font-light tracking-widest text-[#1a1a1a] sm:text-5xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#1a1a1a]/85">
            Selected work rooted in usability and modern aesthetics.
          </p>
          <div className="mt-8 h-px w-24 bg-[#6b1f2a]/70" />

          <div className="mt-10 grid gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                viewport={{ once: true, amount: 0.25 }}
                className="overflow-hidden rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] shadow-[0_14px_30px_rgba(26,26,26,0.08)]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-[300px] w-full border-b border-[#87a878]/40 object-cover"
                />

                <div className="px-6 py-7 sm:px-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#6b1f2a]">
                    {project.category}
                  </p>
                  <h2 className="mt-3 text-3xl font-light tracking-widest text-[#1a1a1a] sm:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#1a1a1a]/90">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#6b1f2a] px-3 py-1 text-xs font-medium tracking-wide text-[#f8f5f0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {project.title === 'Beauty Tech' && (
                      <button
                        type="button"
                        onClick={() => setIsCaseStudyOpen(true)}
                        className="inline-flex items-center rounded-full bg-[#6b1f2a] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#f8f5f0] transition hover:bg-[#571922]"
                      >
                        View Case Study
                      </button>
                    )}

                    {project.link ? (
                      
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-full border border-[#6b1f2a] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#6b1f2a] transition hover:bg-[#6b1f2a] hover:text-[#f8f5f0]"
                      >
                        {project.linkLabel}
                      </a>
                    ) : (
                      <span className="text-sm italic text-[#1a1a1a]/40">
                        No link available
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {isCaseStudyOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1a1a]/45 px-4"
            onClick={() => setIsCaseStudyOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] p-7 shadow-[0_20px_50px_rgba(26,26,26,0.25)] sm:p-9"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-3xl font-light tracking-widest text-[#6b1f2a] sm:text-4xl">
                  {beautyTechCaseStudy.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsCaseStudyOpen(false)}
                  className="rounded-full border border-[#6b1f2a]/45 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#6b1f2a] transition hover:bg-[#6b1f2a] hover:text-[#f8f5f0]"
                >
                  Close
                </button>
              </div>

              <div className="mt-4 h-px w-24 bg-[#6b1f2a]/70" />

              <div className="mt-7 space-y-6 text-[#1a1a1a]/90">
                <section>
                  <h3 className="text-xl font-light tracking-widest text-[#6b1f2a]">
                    Overview
                  </h3>
                  <p className="mt-2 text-base leading-relaxed">
                    {beautyTechCaseStudy.overview}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-light tracking-widest text-[#6b1f2a]">
                    The Problem
                  </h3>
                  <p className="mt-2 text-base leading-relaxed">
                    {beautyTechCaseStudy.problem}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-light tracking-widest text-[#6b1f2a]">
                    My Role
                  </h3>
                  <p className="mt-2 text-base leading-relaxed">
                    {beautyTechCaseStudy.role}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-light tracking-widest text-[#6b1f2a]">
                    The Solution
                  </h3>
                  <p className="mt-2 text-base leading-relaxed">
                    {beautyTechCaseStudy.solution}
                  </p>
                </section>

                
                  href="https://www.figma.com/proto/Ctc4rN6ovDPvAmJ51WoZpY/BeautyTech-High-Fidelity-Design?node-id=176-327&page-id=0%3A1&starting-point-node-id=29%3A228&t=RTonSEUlswJ0DZHV-1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-[#6b1f2a] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#f8f5f0] transition hover:bg-[#571922]"
                >
                  View Figma Prototype →
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

export default Projects