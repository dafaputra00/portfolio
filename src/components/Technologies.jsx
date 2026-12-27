import React from 'react'
import { FaDocker, FaLinux, FaReact, FaPython } from 'react-icons/fa'
import {
  SiAnsible, SiArgo, SiBamboo, SiCeph, SiF5, SiGitlab, SiGooglecloud, SiGrafana, SiJenkins,
  SiKong, SiKubernetes, SiNutanix, SiPrometheus, SiRancher, SiRedhatopenshift,
} from "react-icons/si"
import { motion } from 'framer-motion'

const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
        y: [10, -10],
        transition: {
            duration: duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse"
        }
    }
})

const TECHNOLOGIES = [
  { name: 'Linux', Icon: FaLinux, color: 'text-white-500', duration: 2 },
  { name: 'Kubernetes', Icon: SiKubernetes, color: 'text-blue-500', duration: 5 },
  { name: 'Google Cloud', Icon: SiGooglecloud, color: 'text-blue-400', duration: 3 },
  { name: 'Rancher', Icon: SiRancher, color: 'text-sky-500', duration: 7 },
  { name: 'Nutanix', Icon: SiNutanix, color: 'text-violet-400', duration: 4 },
  { name: 'Docker', Icon: FaDocker, color: 'text-blue-600', duration: 8 },
  { name: 'Red Hat OpenShift', Icon: SiRedhatopenshift, color: 'text-red-700', duration: 9 },
  { name: 'Argo CD', Icon: SiArgo, color: 'text-orange-500', duration: 3 },
  { name: 'GitLab CI', Icon: SiGitlab, color: 'text-orange-600', duration: 6 },
  { name: 'Jenkins', Icon: SiJenkins, color: 'text-red-400', duration: 4 },
  { name: 'Bamboo', Icon: SiBamboo, color: 'text-green-600', duration: 7 },
  { name: 'Ansible', Icon: SiAnsible, color: 'text-red-500', duration: 3 },
  { name: 'F5', Icon: SiF5, color: 'text-red-600', duration: 5 },
  { name: 'Kong', Icon: SiKong, color: 'text-teal-400', duration: 8 },
  { name: 'Ceph', Icon: SiCeph, color: 'text-rose-500', duration: 4 },
  { name: 'Prometheus', Icon: SiPrometheus, color: 'text-orange-500', duration: 6 },
  { name: 'Grafana', Icon: SiGrafana, color: 'text-amber-500', duration: 3 },
  { name: 'Python', Icon: FaPython, color: 'text-blue-500', duration: 7 },
  { name: 'React', Icon: FaReact, color: 'text-blue-400', duration: 2 },
]

export const Technologies = () => {
  return (
    <div className='boredr-b border-neutral-800 pb-24'>
        <motion.h1 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{duration: 1.5}}
            className='my-20 text-center text-4xl'>
                Technologies
        </motion.h1>
        <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -100 }}
            transition={{ duration: 1.5 }}
            className='flex flex-wrap items-center justify-center gap-4'>
                {TECHNOLOGIES.map(({ name, Icon, color, duration }) => (
                  <motion.div
                      key={name}
                      title={name}
                      variants={iconVariants(duration)}
                      initial='initial'
                      animate='animate'
                      className='rounded-2xl border-4 border-neutral-800 p-4'>
                          <Icon className={`text-7xl ${color}`} />
                  </motion.div>
                ))}
        </motion.div>
    </div>
  )
}
