
import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";

const contactDetails = [
  {
    icon: MdOutlineMail,
    label: "Email",
    value: "deepbindal36@gmail.com",
    href: "mailto:deepbindal36@gmail.com",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Delhi NCR, India",
    href: null,
  },
];

const socials = [
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/DeepBindal",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deep-bindal/",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/deepbindal._/",
  },
];

const ContactMe = () => {
  return (
    <section
      id="contact"
      className="text-white montserrat-font py-20 px-4"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-500/50" />
          <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
            Get In Touch
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-500/50" />
        </div>

        {/* Introduction */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            I'm always open to discussing new opportunities,
            interesting projects, and collaborations.
            Feel free to reach out!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            const content = (
              <div className="flex items-center gap-5">
                <div className="p-4 rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon className="text-2xl" />
                </div>

                <div className="text-left min-w-0">
                  <p className="text-sm text-gray-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-base md:text-lg font-semibold break-all">
                    {item.value}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-blue-950/40 border border-blue-900/60
                  hover:border-blue-500/50 rounded-2xl p-6
                  transition-colors duration-300"
              >
                {item.href ? (
                  <a href={item.href}>{content}</a>
                ) : (
                  content
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Social Links */}
        <div className="mt-14 text-center">
          <p className="text-gray-400 text-sm mb-6">
            You can also find me here
          </p>

          <div className="flex justify-center gap-5">
            {socials.map((social, index) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 flex items-center justify-center
                    rounded-xl bg-blue-950/50 border border-blue-900/60
                    text-gray-300 hover:text-blue-400
                    hover:border-blue-500/60 transition-colors"
                >
                  <Icon className="text-xl" />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-6 border-t border-blue-950/80 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Deep Bindal. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ContactMe;
