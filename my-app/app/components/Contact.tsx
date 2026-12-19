"use client"

import { motion } from "framer-motion"
import { FileText, Mail } from "lucide-react"
import { CONTACT } from "@/lib/site"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

// The CV is sent on request only — it is not hosted on the site
const cvRequestHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("CV request")}&body=${encodeURIComponent(
  "Hi Mathews,\r\n\r\nCould you send me your CV?\r\n\r\nName:\r\nCompany:\r\nWhat it's for:\r\n",
)}`

const contacts = [
  {
    Icon: WhatsAppIcon,
    title: "WhatsApp",
    value: "Let's link quicker",
    href: CONTACT.whatsapp,
  },
  {
    Icon: Mail,
    title: "Email",
    value: "Send me a mail",
    href: `mailto:${CONTACT.email}`,
  },
  {
    Icon: FileText,
    title: "Request my CV",
    value: "Tell me who you are and I'll send it",
    href: cvRequestHref,
  },
  {
    Icon: LinkedInIcon,
    title: "LinkedIn",
    value: "Connect with me",
    href: CONTACT.linkedin,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto">
            Based in Dubai, UAE and Nairobi, Kenya. Whether you need a Go backend, an end-to-end product, or just want to talk tech — feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Get In Touch Section */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Get In Touch</h3>
            <p className="text-gray-200 text-sm sm:text-lg leading-relaxed">
              I'm always open to discussing new opportunities and interesting projects. Whether you need a Go backend, an end-to-end web product, or you're building something AI-powered — or just want to link and talk tech — don't hesitate to get in touch.
            </p>
            <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
              I work with startups and businesses across Dubai, Abu Dhabi and the wider UAE, in Nairobi and across Kenya, and remotely with teams worldwide.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-8 min-w-0"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {contacts.map(({ Icon, title, value, href }, index) => (
                <motion.a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-black border border-gray-800 rounded-2xl transition-colors duration-200 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  viewport={{ once: true }}
                >
                  <div className="p-3 bg-black border border-gray-800 rounded-xl group-hover:bg-gray-100 transition-colors">
                    <Icon className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{title}</h4>
                    <p className="text-gray-400">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
