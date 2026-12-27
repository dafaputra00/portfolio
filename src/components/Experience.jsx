import React from 'react'
import { EXPERIENCES } from '../constants'
import { motion } from 'framer-motion'

export const Experience = () => {
  return (
    <div className='border-b border-neutral-900 pb-4'>
        <motion.h1 
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{duration: 1}}
        className='my-20 text-center text-4xl'>
            Experience
        </motion.h1>
        <div>
            {EXPERIENCES.map((experience, index) => (
                <div key={index} className='mb-8 flex flex-wrap lg justify-center'>
                    <motion.div 
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -100 }}
                    transition={{ duration: 1 }}
                    className='w-full lg:w-1/4'>
                        <p className='mb-2 text-sm text-neutral-400'>{experience.year}</p>
                    </motion.div>
                    <motion.div 
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: 100 }}
                    transition={{ duration: 1 }}
                    className='w-full max-w-xl lg:w-3/4'>
                        <h6 className='mb-2 font-semibold'>{experience.role} -{" "}
                            <span className='text-sm text-purple-100'>{experience.company}</span>
                        </h6>
                        <p className='mb-4 text-neutral-300'>{experience.description}</p>
                        {experience.highlights && (
                          <ul className='mb-4 list-disc space-y-2 pl-5 text-neutral-300'>
                            {experience.highlights.map((highlight, index) => (
                              <li key={index}>{highlight}</li>
                            ))}
                          </ul>
                        )}
                        <div className='flex flex-wrap gap-2'>
                          {experience.technologies.map((technology, index) => (
                              <span key={index} className='rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-800'>{technology}</span>
                          ))}
                        </div>
                    </motion.div>
                </div>
            ))}
        </div>
    </div>
  )
}
