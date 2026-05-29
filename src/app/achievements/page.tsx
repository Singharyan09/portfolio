'use client'

import { useState } from 'react'
import '../globals.css';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { FeaturesSectionDemo } from '@/components/achievementComp';

const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Resume', href: '/Aryan_resume.pdf' },
    { name: 'Projects', href: 'projects' },
    { name: 'Achievements', href: 'achievements' },
    { name: 'Contact', href: 'contact' },
]

export default function Achievements() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-slate-950">
            <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/60">
                <nav aria-label="Global" className="flex items-center justify-between px-6 py-3 lg:px-8">
                    <div className="flex lg:flex-1">
                        <a href="/" className="-m-1.5 p-1.5 group">
                            <img alt="Logo" src="https://jcboseust.ac.in/static/website/images/logo.png" className="h-[60px] w-auto transition-transform duration-300 group-hover:scale-105" />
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
                                className="relative text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors duration-300 group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </div>
                </nav>

                {mobileMenuOpen && (
                    <div className="lg:hidden">
                        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
                        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-slate-900 border-l border-slate-800 p-6 shadow-2xl">
                            <div className="flex items-center justify-between">
                                <img alt="Logo" src="https://jcboseust.ac.in/static/website/images/logo.png" className="h-12 w-auto" />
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
                                        className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-all duration-200"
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
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(6,182,212,0.08),transparent)]" />
                <div className="text-center mb-12 relative">
                    <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-cyan-400 uppercase border border-cyan-500/30 rounded-full bg-cyan-500/10 mb-4">
                        Highlights
                    </span>
                    <h1 className="text-4xl font-extrabold text-white mb-4">My Achievements</h1>
                    <p className="text-base text-slate-400 max-w-2xl mx-auto">
                        Competitions, hackathons, and milestones along the way.
                    </p>
                </div>
                <FeaturesSectionDemo />
            </div>
        </div>
    )
}
