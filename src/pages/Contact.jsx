import { motion } from 'framer-motion'
import { useState } from 'react'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    const nextErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.firstName.trim()) {
      nextErrors.firstName = 'First name is required.'
    }
    if (!formData.lastName.trim()) {
      nextErrors.lastName = 'Last name is required.'
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitted(false)
      return
    }

    setIsSubmitted(true)
    setFormData(initialForm)
  }

  const inputBaseClass =
    'mt-2 w-full rounded-xl border border-[#87a878]/45 bg-[#f8f5f0] px-4 py-3 text-sm text-[#1a1a1a] outline-none transition focus:border-[#87a878] focus:ring-2 focus:ring-[#87a878]/30'

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="rounded-3xl border border-[#87a878]/45 bg-[#f8f5f0] px-6 py-10 shadow-[0_18px_40px_rgba(26,26,26,0.08)] sm:px-10"
      >
        <h1 className="text-4xl font-light tracking-widest text-[#1a1a1a] sm:text-5xl">
          Let&apos;s Connect
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1a1a1a]/85 sm:text-lg">
          Have a project in mind or just want to say hi? Fill out the form
          below!
        </p>
        <div className="mt-8 h-px w-24 bg-[#6b1f2a]/70" />

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid gap-5 sm:grid-cols-2"
        >
          <div>
            <label
              htmlFor="firstName"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6b1f2a]"
            >
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              className={`${inputBaseClass} ${
                errors.firstName ? 'border-red-700/60 focus:border-red-700' : ''
              }`}
            />
            {errors.firstName ? (
              <p className="mt-2 text-sm text-red-700">{errors.firstName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6b1f2a]"
            >
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              className={`${inputBaseClass} ${
                errors.lastName ? 'border-red-700/60 focus:border-red-700' : ''
              }`}
            />
            {errors.lastName ? (
              <p className="mt-2 text-sm text-red-700">{errors.lastName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="email"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6b1f2a]"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={`${inputBaseClass} ${
                errors.email ? 'border-red-700/60 focus:border-red-700' : ''
              }`}
            />
            {errors.email ? (
              <p className="mt-2 text-sm text-red-700">{errors.email}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6b1f2a]"
            >
              Phone Number (Optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className={inputBaseClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="message"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6b1f2a]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className={`${inputBaseClass} resize-y ${
                errors.message ? 'border-red-700/60 focus:border-red-700' : ''
              }`}
            />
            {errors.message ? (
              <p className="mt-2 text-sm text-red-700">{errors.message}</p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center rounded-full bg-[#6b1f2a] px-7 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[#f8f5f0] transition hover:bg-[#571922]"
            >
              Send Message
            </button>
          </div>

          {isSubmitted ? (
            <p className="sm:col-span-2 text-sm font-medium text-[#6b1f2a]">
              Thanks for reaching out! Your message was sent successfully.
            </p>
          ) : null}
        </motion.form>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-12 border-t border-[#87a878]/40 pt-8"
        >
          <h2 className="text-2xl font-light tracking-widest text-[#1a1a1a]">
            Social
          </h2>
          <div className="mt-4 space-y-2 text-sm sm:text-base">
            <p className="text-[#1a1a1a]">
              <span className="font-semibold text-[#6b1f2a]">Email - </span>
              ivannahb18@gmail.com
            </p>
            <p className="text-[#1a1a1a]">
              <span className="font-semibold text-[#6b1f2a]">Instagram - </span>
              @doradexplorawr
            </p>
          </div>
        </motion.section>
      </motion.div>
    </section>
  )
}

export default Contact
