import React, { useState } from 'react'
import { FiGithub, FiMail, FiCheck, FiCopy, FiExternalLink, FiArrowRight } from 'react-icons/fi'
import { FaDiscord } from 'react-icons/fa6'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const emailAddress = 'kaesalyrih@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id='contact' className='scroll-mt-20'>
      <div className='rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/50'>
        <div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-12'>
          {/* Left Column: Direct Intro & Email Copy */}
          <div className='lg:col-span-6'>
            <span className='font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400'>
              Kontak &amp; Kolaborasi
            </span>
            <h2 className='mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white'>
              Mari Terhubung
            </h2>
            <p className='mt-2.5 max-w-[48ch] text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400'>
              Terbuka untuk kolaborasi proyek, konsultasi pengembangan aplikasi web &amp; mobile,
              integrasi jaringan, atau sekadar bertukar wawasan teknis.
            </p>

            <div className='mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pl-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-950'>
              <span className='font-mono text-xs text-slate-700 dark:text-slate-300'>
                {emailAddress}
              </span>
              <button
                type='button'
                onClick={handleCopyEmail}
                className='inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 active:scale-[0.98] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                title='Salin alamat email'
              >
                {copied ? (
                  <>
                    <FiCheck className='h-3.5 w-3.5 text-emerald-500' />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <FiCopy className='h-3.5 w-3.5' />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Action Rows */}
          <div className='flex flex-col gap-3 lg:col-span-6'>
            <a
              href={`mailto:${emailAddress}`}
              className='group flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-all duration-150 hover:border-indigo-300 hover:shadow-xs hover:no-underline dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-indigo-500/40'
            >
              <div className='flex items-center gap-3.5'>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400'>
                  <FiMail className='h-5 w-5' />
                </div>
                <div>
                  <div className='text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
                    Kirim Surel Langsung
                  </div>
                  <div className='text-xs text-slate-500 dark:text-slate-400'>
                    Respon cepat untuk diskusi proyek &amp; konsultasi
                  </div>
                </div>
              </div>
              <FiArrowRight className='h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400' />
            </a>

            <a
              href='https://discord.gg/z5GUceqyhB'
              target='_blank'
              rel='noopener noreferrer'
              className='group flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-all duration-150 hover:border-indigo-300 hover:shadow-xs hover:no-underline dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-indigo-500/40'
            >
              <div className='flex items-center gap-3.5'>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-[#5865F2]/10 text-[#5865F2]'>
                  <FaDiscord className='h-5 w-5' />
                </div>
                <div>
                  <div className='text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
                    Komunitas Discord
                  </div>
                  <div className='text-xs text-slate-500 dark:text-slate-400'>
                    Diskusi teknis &amp; ngobrol santai bersama komunitas
                  </div>
                </div>
              </div>
              <FiExternalLink className='h-4 w-4 text-slate-400 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400' />
            </a>

            <a
              href='https://github.com/lyrihkaesa'
              target='_blank'
              rel='noopener noreferrer'
              className='group flex items-center justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-all duration-150 hover:border-indigo-300 hover:shadow-xs hover:no-underline dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-indigo-500/40'
            >
              <div className='flex items-center gap-3.5'>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-slate-800 dark:text-white'>
                  <FiGithub className='h-5 w-5' />
                </div>
                <div>
                  <div className='text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
                    GitHub (@lyrihkaesa)
                  </div>
                  <div className='text-xs text-slate-500 dark:text-slate-400'>
                    Lihat repositori, starter kit, dan kontribusi kode
                  </div>
                </div>
              </div>
              <FiExternalLink className='h-4 w-4 text-slate-400 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400' />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
