import { motion } from 'framer-motion'

const skills = [
  'Adobe Photoshop',
  'Adobe Lightroom',
  'Adobe Illustrator',
  'Adobe After Effects',
  'Adobe InDesign',
  'Adobe XD',
  'Adobe Premiere Pro',
  'ProCreate',
  'Figma',
  'Visual Studio Code',
  'HTML/CSS/JS',
]

const education = [
  {
    school: 'Osceola County School for the Arts',
    credential: 'High School Diploma',
    years: '2018-2022',
  },
  {
    school: 'Valencia College',
    credential: 'Associates Degree',
    years: '2022-2024',
  },
  {
    school: 'University of Central Florida',
    credential: 'Digital Media Bachelors',
    years: '2024-2026',
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
  viewport: { once: true, amount: 0.25 },
}

function About() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] px-6 py-10 shadow-[0_18px_40px_rgba(26,26,26,0.08)] sm:px-10"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6b1f2a]">
          About
        </p>
        <h1 className="mt-4 text-4xl font-light tracking-widest text-[#1a1a1a] sm:text-5xl">
          About Me
        </h1>
        <div className="mt-8 h-px w-24 bg-[#6b1f2a]/70" />

        <motion.section {...fadeInUp} className="mt-10">
          <h2 className="text-2xl font-light tracking-widest text-[#6b1f2a] sm:text-3xl">
            Bio
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-[#1a1a1a]/90 sm:text-lg">
            I&apos;m a Digital Media student at UCF with a lifelong love for
            creativity in all its forms. Since I was young, I&apos;ve been
            drawn to storytelling through visuals - whether it&apos;s designing
            user-friendly digital experiences, creating content, or working
            behind the scenes on film sets with makeup and costume. I&apos;m
            passionate about content creation, UX/UI design, photography, and
            video editing. My goal is to create work that&apos;s not only
            well-produced, but also imaginative, intentional, and inspiring.
          </p>
        </motion.section>

        <motion.section {...fadeInUp} className="mt-12">
          <h2 className="text-2xl font-light tracking-widest text-[#6b1f2a] sm:text-3xl">
            Skills
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#87a878]/55 bg-[#87a878]/15 px-4 py-2 text-xs font-medium tracking-wide text-[#1a1a1a] sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

        <motion.section {...fadeInUp} className="mt-12">
          <h2 className="text-2xl font-light tracking-widest text-[#6b1f2a] sm:text-3xl">
            Education
          </h2>
          <ol className="mt-6 border-l border-[#87a878]/65 pl-6">
            {education.map((item) => (
              <li key={item.school} className="relative mb-8 last:mb-0">
                <span className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full bg-[#6b1f2a]" />
                <h3 className="text-xl font-light tracking-widest text-[#1a1a1a]">
                  {item.school}
                </h3>
                <p className="mt-2 text-sm text-[#1a1a1a]/85 sm:text-base">
                  {item.credential}
                </p>
                <p className="text-sm font-medium uppercase tracking-[0.1em] text-[#6b1f2a]">
                  {item.years}
                </p>
              </li>
            ))}
          </ol>
        </motion.section>
      </motion.div>
    </section>
  )
}

export default About
