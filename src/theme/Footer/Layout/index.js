import React from 'react'

export default function FooterLayout({ style, links, logo, copyright }) {
  return (
    <footer className='border-t border-slate-200/80 bg-slate-50/80 dark:border-slate-800/80 dark:bg-[#060911]'>
      <div className='mx-auto max-w-6xl px-4 py-10 sm:px-6'>
        {links}
        {(logo || copyright) && (
          <div className='footer__bottom text--center mt-8 border-t border-slate-200/60 pt-6 text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-400'>
            {logo && <div className='margin-bottom--sm'>{logo}</div>}
            {copyright}
          </div>
        )}
      </div>
    </footer>
  )
}
