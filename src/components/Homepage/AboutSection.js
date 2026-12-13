import React, { useState, useRef } from 'react'
import Link from '@docusaurus/Link'
import {
  FiArrowDown,
  FiBookOpen,
  FiGlobe,
  FiSmartphone,
  FiServer,
  FiArrowRight,
  FiTerminal,
  FiGithub
} from 'react-icons/fi'
import ScrambleText from './ScrambleText'

const SNAPSHOT_TABS = [
  {
    id: 'web',
    label: 'Web',
    cmd: 'stack --focus web',
    rows: [
      { key: 'framework', val: 'Laravel · Filament v5' },
      { key: 'frontend', val: 'Livewire · Tailwind · Alpine' },
      { key: 'output', val: 'Dashboard, SaaS & REST API' }
    ]
  },
  {
    id: 'mobile',
    label: 'Mobile',
    cmd: 'stack --focus mobile',
    rows: [
      { key: 'framework', val: 'Flutter · Dart' },
      { key: 'pattern', val: 'Clean Architecture · BLoC' },
      { key: 'output', val: 'Android & iOS Native Apps' }
    ]
  },
  {
    id: 'infra',
    label: 'Infra',
    cmd: 'stack --focus infra',
    rows: [
      { key: 'system', val: 'Ubuntu Linux · Proxmox' },
      { key: 'container', val: 'Docker · Podman · Nginx' },
      { key: 'network', val: 'MikroTik · Routing · VPN' }
    ]
  }
]

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
}

export default function AboutSection() {
  const [activeSnapshot, setActiveSnapshot] = useState('web')
  const [isHeroHovered, setIsHeroHovered] = useState(false)
  const glowRef = useRef(null)
  const currentTab = SNAPSHOT_TABS.find((t) => t.id === activeSnapshot) || SNAPSHOT_TABS[0]

  const handleHeroMouseMove = (e) => {
    if (!glowRef.current) return
    const rect = glowRef.current.getBoundingClientRect()
    glowRef.current.style.setProperty('--bg-mouse-x', `${e.clientX - rect.left}px`)
    glowRef.current.style.setProperty('--bg-mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      onMouseMove={handleHeroMouseMove}
      onMouseEnter={() => setIsHeroHovered(true)}
      onMouseLeave={() => setIsHeroHovered(false)}
      className='relative mb-24 pt-4 md:pt-8'
    >
      {/* Full-bleed architectural dot-grid backdrop with smooth bottom fade */}
      <div
        aria-hidden='true'
        className='bg-architectural-grid pointer-events-none absolute -top-8 bottom-0 left-1/2 -z-20 w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,#000_65%,transparent_100%)] sm:-top-12'
      />
      {/* Full-bleed cursor-illuminated dot-grid spotlight layer */}
      <div
        ref={glowRef}
        aria-hidden='true'
        className={`bg-architectural-grid-glow pointer-events-none absolute -top-8 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 transition-opacity duration-300 sm:-top-12 ${
          isHeroHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Asymmetric 12-column Hero */}
      <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'>
        {/* Left Column: Editorial Intro */}
        <div className='lg:col-span-7'>
          <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300'>
            <span className='h-2 w-2 rounded-full bg-emerald-500' />
            <ScrambleText
              text='Full-Stack Developer & Network Engineer'
              className='font-mono tracking-tight'
              triggerOnMount
            />
          </div>

          <h1 className='mb-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white'>
            <ScrambleText
              text='Kaesa Lyrih'
              renderText={(t) => (
                <>
                  {t.slice(0, 6)}
                  <span className='text-indigo-600 dark:text-indigo-400'>{t.slice(6)}</span>
                </>
              )}
            />
          </h1>

          <p className='mb-8 max-w-[56ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300'>
            Memberikan informasi yang manusiawi. Fokus membangun aplikasi web dan mobile yang
            bersih, terstruktur, serta infrastruktur jaringan yang tangguh.
          </p>

          {/* Call to Actions */}
          <div className='flex flex-wrap items-center gap-3'>
            <a
              href='#projects'
              className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-indigo-700 hover:text-white hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-slate-950'
            >
              <span>Jelajahi Projek</span>
              <FiArrowDown className='h-4 w-4' />
            </a>

            <Link
              to='/learning'
              className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white'
            >
              <FiBookOpen className='h-4 w-4 text-indigo-600 dark:text-indigo-400' />
              <span>Catatan &amp; Belajar</span>
            </Link>

            <a
              href='#contact'
              className='inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 hover:no-underline dark:text-slate-400 dark:hover:text-indigo-400'
            >
              <span>Hubungi Saya</span>
              <FiArrowRight className='h-4 w-4' />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Terminal Snapshot (non-redundant) */}
        <div className='lg:col-span-5'>
          <div
            onMouseMove={handleSpotlightMove}
            className='spotlight-card rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/85'
          >
            {/* Top Bar: Identity & Tab Switcher */}
            <div className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800/80'>
              <div className='flex items-center gap-2.5'>
                <img
                  src='/img/ksa-logo-gradient-blue.png'
                  alt='Avatar Kaesa'
                  className='h-8 w-8 rounded-lg border border-slate-200 bg-white object-cover dark:border-slate-700 dark:bg-slate-950'
                />
                <div className='font-mono text-xs'>
                  <span className='font-semibold text-slate-800 dark:text-slate-200'>
                    ~/workspace
                  </span>
                  <span className='ml-1.5 text-slate-400 dark:text-slate-500'>
                    kaesa.charapon.my.id
                  </span>
                </div>
              </div>

              <a
                href='https://github.com/lyrihkaesa'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 hover:no-underline dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400'
              >
                <FiGithub className='h-3 w-3' />
                <span>@lyrihkaesa</span>
              </a>
            </div>

            {/* Interactive Mode Tabs */}
            <div className='mt-3.5 flex items-center justify-between gap-2'>
              <div className='inline-flex gap-1 rounded-lg border border-slate-200/80 bg-slate-100/90 p-0.5 dark:border-slate-800 dark:bg-slate-950/80'>
                {SNAPSHOT_TABS.map((tab) => {
                  const isActive = tab.id === activeSnapshot
                  return (
                    <button
                      key={tab.id}
                      type='button'
                      onClick={() => setActiveSnapshot(tab.id)}
                      className={`cursor-pointer appearance-none rounded-md border-0 px-2.5 py-1 font-mono text-[11px] font-semibold transition-all duration-150 active:scale-[0.97] ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-2xs dark:bg-indigo-500 dark:text-white'
                          : 'bg-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
              <span className='font-mono text-[11px] text-emerald-600 dark:text-emerald-400'>
                ● active
              </span>
            </div>

            {/* Animated Terminal Output */}
            <div className='mt-3.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 font-mono text-xs dark:border-slate-800/90 dark:bg-slate-950/80'>
              <div className='mb-2.5 flex items-center gap-1.5 text-slate-500 dark:text-slate-400'>
                <span className='text-indigo-600 dark:text-indigo-400'>$</span>
                <ScrambleText
                  key={currentTab.cmd}
                  text={currentTab.cmd}
                  triggerOnMount
                  className='font-medium text-slate-800 dark:text-slate-200'
                />
                <span className='inline-block h-3.5 w-1.5 animate-pulse bg-indigo-500' />
              </div>

              <div className='space-y-2 border-t border-slate-200/70 pt-2.5 dark:border-slate-800/80'>
                {currentTab.rows.map((row) => (
                  <div key={row.key} className='flex items-center justify-between gap-3'>
                    <span className='text-slate-400 dark:text-slate-500'>{row.key}</span>
                    <ScrambleText
                      key={`${currentTab.id}-${row.val}`}
                      text={row.val}
                      triggerOnMount
                      className='text-right font-medium text-slate-700 dark:text-slate-200'
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className='mt-4 flex items-center justify-between pt-0.5 text-xs text-slate-500 dark:text-slate-400'>
              <span className='inline-flex items-center gap-1.5'>
                <FiTerminal className='h-3.5 w-3.5 text-indigo-500' />
                <span>Catatan teknis &amp; starter kit</span>
              </span>
              <Link
                to='/filament-starter-kit'
                className='font-semibold text-indigo-600 hover:text-indigo-700 hover:no-underline dark:text-indigo-400 dark:hover:text-indigo-300'
              >
                Docs →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Capabilities Bento Grid */}
      <div className='mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12'>
        {/* Web Engineering - 5 cols */}
        <Link
          to='/laravel'
          onMouseMove={handleSpotlightMove}
          className='spotlight-card group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md hover:no-underline lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-red-500/40'
        >
          <div>
            <div className='mb-4 flex items-center justify-between'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400'>
                <FiGlobe className='h-5 w-5' />
              </div>
              <span className='font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500'>
                01 / WEB
              </span>
            </div>
            <h3 className='mb-2 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400'>
              Fullstack Web
            </h3>
            <p className='text-sm leading-relaxed text-slate-600 dark:text-slate-400'>
              Membangun dashboard, SaaS, dan API modern dengan Laravel, Filament v5, Livewire,
              Tailwind CSS, dan AlpineJS.
            </p>
          </div>
          <div className='mt-6 flex items-center text-xs font-semibold text-red-600 dark:text-red-400'>
            <span>Jelajahi Laravel &amp; Filament</span>
            <FiArrowRight className='ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1' />
          </div>
        </Link>

        {/* Mobile Apps - 4 cols */}
        <Link
          to='/flutter'
          onMouseMove={handleSpotlightMove}
          className='spotlight-card group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md hover:no-underline lg:col-span-4 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-500/40'
        >
          <div>
            <div className='mb-4 flex items-center justify-between'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400'>
                <FiSmartphone className='h-5 w-5' />
              </div>
              <span className='font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500'>
                02 / MOBILE
              </span>
            </div>
            <h3 className='mb-2 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400'>
              Mobile Flutter
            </h3>
            <p className='text-sm leading-relaxed text-slate-600 dark:text-slate-400'>
              Pengembangan aplikasi Android dan iOS multiplatform dengan Flutter &amp; Dart,
              arsitektur rapi, dan integrasi API native.
            </p>
          </div>
          <div className='mt-6 flex items-center text-xs font-semibold text-sky-600 dark:text-sky-400'>
            <span>Lihat Catatan Flutter</span>
            <FiArrowRight className='ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1' />
          </div>
        </Link>

        {/* DevOps & Networking - 3 cols */}
        <Link
          to='/learning'
          onMouseMove={handleSpotlightMove}
          className='spotlight-card group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md hover:no-underline lg:col-span-3 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40'
        >
          <div>
            <div className='mb-4 flex items-center justify-between'>
              <div className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'>
                <FiServer className='h-5 w-5' />
              </div>
              <span className='font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500'>
                03 / INFRA
              </span>
            </div>
            <h3 className='mb-2 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
              DevOps &amp; Network
            </h3>
            <p className='text-sm leading-relaxed text-slate-600 dark:text-slate-400'>
              Server Linux Ubuntu, virtualisasi Proxmox, Docker, serta routing MikroTik.
            </p>
          </div>
          <div className='mt-6 flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400'>
            <span>Buka Dokumentasi</span>
            <FiArrowRight className='ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1' />
          </div>
        </Link>
      </div>
    </section>
  )
}
