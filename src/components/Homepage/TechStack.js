import React, { useState } from 'react'
import {
  SiLaravel,
  SiFlutter,
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiLivewire,
  SiAlpinedotjs,
  SiFilament,
  SiDocker,
  SiUbuntu,
  SiDart
} from 'react-icons/si'
import { FiExternalLink } from 'react-icons/fi'
import ScrambleText from './ScrambleText'

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
}

const STACK_DATA = [
  {
    name: 'Laravel',
    category: 'Backend & Web',
    role: 'PHP Web Framework',
    icon: <SiLaravel className='h-6 w-6 text-red-500' />,
    href: '/laravel',
    isInternal: true,
    accent: 'hover:border-red-500/40'
  },
  {
    name: 'Filament PHP',
    category: 'Backend & Web',
    role: 'Admin Panel & Form Builder',
    icon: <SiFilament className='h-6 w-6 text-amber-500' />,
    href: '/filament-starter-kit',
    isInternal: true,
    accent: 'hover:border-amber-500/40'
  },
  {
    name: 'Livewire',
    category: 'Backend & Web',
    role: 'Full-Stack Reactive UI',
    icon: <SiLivewire className='h-6 w-6 text-pink-500' />,
    href: 'https://livewire.laravel.com/',
    isInternal: false,
    accent: 'hover:border-pink-500/40'
  },
  {
    name: 'Alpine.js',
    category: 'Backend & Web',
    role: 'Lightweight JS Engine',
    icon: <SiAlpinedotjs className='h-6 w-6 text-cyan-500' />,
    href: 'https://alpinejs.dev/',
    isInternal: false,
    accent: 'hover:border-cyan-500/40'
  },
  {
    name: 'Tailwind CSS',
    category: 'Backend & Web',
    role: 'Utility-First Modern CSS',
    icon: <SiTailwindcss className='h-6 w-6 text-sky-400' />,
    href: 'https://tailwindcss.com/',
    isInternal: false,
    accent: 'hover:border-sky-500/40'
  },
  {
    name: 'Flutter',
    category: 'Mobile & UI',
    role: 'Multiplatform App Framework',
    icon: <SiFlutter className='h-6 w-6 text-sky-400' />,
    href: '/flutter',
    isInternal: true,
    accent: 'hover:border-sky-500/40'
  },
  {
    name: 'Dart',
    category: 'Mobile & UI',
    role: 'Client-Optimized Language',
    icon: <SiDart className='h-6 w-6 text-blue-500' />,
    href: 'https://dart.dev/',
    isInternal: false,
    accent: 'hover:border-blue-500/40'
  },
  {
    name: 'React',
    category: 'Mobile & UI',
    role: 'Component-Based UI',
    icon: <SiReact className='h-6 w-6 text-blue-400' />,
    href: 'https://react.dev/',
    isInternal: false,
    accent: 'hover:border-blue-400/40'
  },
  {
    name: 'Docker',
    category: 'DevOps & Data',
    role: 'Containerization & Ops',
    icon: <SiDocker className='h-6 w-6 text-blue-500' />,
    href: '/learning',
    isInternal: true,
    accent: 'hover:border-blue-500/40'
  },
  {
    name: 'Ubuntu Linux',
    category: 'DevOps & Data',
    role: 'Server Environment',
    icon: <SiUbuntu className='h-6 w-6 text-orange-500' />,
    href: '/learning',
    isInternal: true,
    accent: 'hover:border-orange-500/40'
  },
  {
    name: 'PostgreSQL',
    category: 'DevOps & Data',
    role: 'Relational Database',
    icon: <SiPostgresql className='h-6 w-6 text-indigo-400' />,
    href: 'https://www.postgresql.org/',
    isInternal: false,
    accent: 'hover:border-indigo-500/40'
  },
  {
    name: 'MySQL',
    category: 'DevOps & Data',
    role: 'Relational Database',
    icon: <SiMysql className='h-6 w-6 text-amber-600' />,
    href: 'https://www.mysql.com/',
    isInternal: false,
    accent: 'hover:border-amber-600/40'
  }
]

const CATEGORIES = ['Semua', 'Backend & Web', 'Mobile & UI', 'DevOps & Data']

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('Semua')

  const filteredItems =
    activeTab === 'Semua' ? STACK_DATA : STACK_DATA.filter((item) => item.category === activeTab)

  return (
    <section className='mb-24 scroll-mt-20'>
      <div className='mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
        <div>
          <h2 className='text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white'>
            <ScrambleText text='Teknologi Pilihan' />
          </h2>
          <p className='mt-1.5 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400'>
            Alat, bahasa, dan ekosistem utama yang saya gunakan untuk membangun aplikasi siap rilis.
          </p>
        </div>

        {/* Segmented Category Filter */}
        <div className='inline-flex flex-wrap gap-1 rounded-xl border border-slate-200/90 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-900/90'>
          {CATEGORIES.map((cat) => {
            const isSelected = activeTab === cat
            return (
              <button
                key={cat}
                type='button'
                onClick={() => setActiveTab(cat)}
                className={`cursor-pointer appearance-none rounded-lg border-0 px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 active:scale-[0.98] ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-indigo-500 dark:text-white'
                    : 'bg-transparent text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Compact Horizontal Tech Tiles */}
      <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {filteredItems.map((tech) => (
          <a
            key={tech.name}
            href={tech.href}
            target={tech.isInternal ? undefined : '_blank'}
            rel={tech.isInternal ? undefined : 'noopener noreferrer'}
            onMouseMove={handleSpotlightMove}
            className={`spotlight-card group flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm hover:no-underline dark:border-slate-800 dark:bg-slate-900/60 ${tech.accent}`}
          >
            <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-50 transition-transform duration-150 group-hover:scale-105 dark:bg-slate-800/80'>
              {tech.icon}
            </div>
            <div className='min-w-0 flex-1'>
              <h3 className='truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
                {tech.name}
              </h3>
              <p className='truncate text-xs text-slate-500 dark:text-slate-400'>
                {tech.role}
              </p>
            </div>
            {!tech.isInternal && (
              <FiExternalLink className='h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 dark:text-slate-500' />
            )}
          </a>
        ))}
      </div>
    </section>
  )
}
