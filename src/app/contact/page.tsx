'use client'

import { useState } from 'react'
import '../globals.css';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { FloatingDockDemo } from '@/components/contactFloat';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Resume', href: '/Aryan_resume.pdf' },
  { name: 'Projects', href: 'projects' },
  { name: 'Achievements', href: 'achievements' },
  { name: 'Contact', href: 'contact' },
]

export default function Contact() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/60">
        <nav aria-label="Global" className="flex items-center justify-between px-6 py-3 lg:px-8">
          <div className="flex lg:flex-1">
            <a href="/" className="-m-1.5 p-1.5 group">
              <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
                Aryan
              </span>
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-lg p-2.5 text-slate-400 hover:text-white transition-colors"
            >
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-sm font-semibold text-slate-400 hover:text-violet-400 transition-colors duration-300 group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-400 to-fuchsia-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-slate-900 border-l border-slate-800 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Aryan</span>
                <button type="button" onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-lg p-2.5 text-slate-400 hover:text-white transition-colors">
                  <XMarkIcon aria-hidden="true" className="size-6" />
                </button>
              </div>
              <div className="mt-8 space-y-2">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-300 hover:text-violet-400 hover:bg-slate-800 transition-all duration-200"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="relative pt-24 pb-16 px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(139,92,246,0.10),transparent)]" />
        <div className="text-center mb-12 relative">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-violet-400 uppercase border border-violet-500/30 rounded-full bg-violet-500/10 mb-4">
            Connect
          </span>
          <h1 className="text-4xl font-extrabold text-white mb-4">Get In Touch</h1>
          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Find me on the web — I&apos;m always open to collaborating on interesting projects.
          </p>
        </div>
        <FloatingDockDemo />
      </div>
    </div>
  );
}
