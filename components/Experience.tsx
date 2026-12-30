"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lavender-400" />
            Experience
          </span>
          <h2 className="section-title mt-4">Experience</h2>
        </div>

        <div className="relative mt-12">
          {/* Timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-cream-200 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {experience.map((item, index) => (
              <div
                key={item.position}
                className={`relative flex sm:items-center ${
                  index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 top-6 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-lavender-200 bg-white shadow-soft">
                    <Briefcase
                      className="h-4 w-4 text-lavender-500"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>

                <div
                  className={`ml-14 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                    index % 2 === 0 ? "sm:pr-8" : "sm:pl-8"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4 }}
                    className="card card-hover p-6 text-left"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-lavender-500">
                      {item.duration}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-charcoal-700">
                      {item.position}
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-500">
                      {item.company}
                    </p>

                    <h4 className="mt-4 text-sm font-semibold uppercase tracking-wider text-charcoal-600">
                      Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-charcoal-500">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-lavender-300" />
                          <span className="leading-relaxed">
                            {responsibility}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {item.credentialId && (
                      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-charcoal-400">
                        Certificate ID: {item.credentialId}
                      </p>
                    )}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
