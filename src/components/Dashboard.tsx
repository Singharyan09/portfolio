import TextType from "@/TextAnimations/TextType/TextType";

export default function Dashboard() {
    return (
        <div className="relative min-h-screen bg-slate-950 selection:bg-cyan-500 selection:text-slate-950 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.12),transparent)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />

            <div className="relative isolate px-6 pt-28 pb-32 lg:px-8 lg:pt-36">
                <div className="mx-auto max-w-7xl flex flex-col-reverse lg:flex-row items-center justify-between gap-16 px-4 lg:px-0">
                    {/* Content */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left space-y-8">
                        <div className="space-y-4">
                            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-cyan-400 uppercase border border-cyan-500/30 rounded-full bg-cyan-500/10">
                                Portfolio
                            </span>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
                                <TextType
                                    text={["Hello, I'm Aryan", "Software Developer", "BTech Student"]}
                                    typingSpeed={75}
                                    pauseDuration={1500}
                                    showCursor={true}
                                    cursorCharacter="|"
                                />
                            </h1>
                        </div>

                        <div className="space-y-4 text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            <p>
                                Prefinal-year B.Tech student with strong fundamentals in{" "}
                                <span className="font-semibold text-cyan-400">Data Structures & Algorithms</span>,
                                full-stack web development, and scalable system design.
                            </p>
                            <p>
                                Proficient in Python, C++, Java, TypeScript, and experienced with RESTful APIs,
                                backend architecture, and AI-driven technologies.
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
                                <span className="px-3 py-1 text-xs font-medium bg-slate-800/80 text-slate-300 rounded-full border border-slate-700">DSA Enthusiast</span>
                                <span className="px-3 py-1 text-xs font-medium bg-slate-800/80 text-slate-300 rounded-full border border-slate-700">AI & ML Explorer</span>
                                <span className="px-3 py-1 text-xs font-medium bg-slate-800/80 text-slate-300 rounded-full border border-slate-700">Full-Stack Dev</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
                            <a
                                href="projects"
                                className="px-6 py-3 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-lg hover:opacity-90 transition-opacity duration-200 shadow-lg shadow-cyan-500/20"
                            >
                                View Projects
                            </a>
                            <a
                                href="contact"
                                className="px-6 py-3 text-sm font-semibold text-white bg-slate-800 border border-slate-700 rounded-lg hover:border-cyan-500/50 hover:bg-slate-700 transition-all duration-200"
                            >
                                Contact Me
                            </a>
                            <a
                                href="/Aryan_resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors"
                            >
                                Resume
                                <span className="block transition-transform group-hover:translate-x-1">→</span>
                            </a>
                        </div>
                    </div>

                    {/* Profile Image */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 blur-3xl opacity-20 scale-110" />
                            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 opacity-60 blur-sm" />
                            <img
                                src="/aryan-pfp.jpeg"
                                alt="Aryan Profile"
                                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-2 border-slate-800"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
