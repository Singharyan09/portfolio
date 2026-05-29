import {
  IconCloud,
  IconTerminal2,
} from "@tabler/icons-react";

export function FeaturesSectionDemo() {
  const features = [
    {
      title: "Competitive Programming",
      description: "Solved 500+ DSA problems on LeetCode, sharpening problem-solving skills across arrays, trees, graphs, and dynamic programming.",
      icon: <IconTerminal2 className="w-5 h-5" />,
      link: "https://leetcode.com/u/aryanlallar/",
      badge: "500+ LeetCode",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Hackathon – Zenith",
      description: "Finished among Top 20 teams at Zenith, organized by Manan – A Techno Surge, at J.C. Bose University of Science and Technology (JCBUST).",
      icon: <IconCloud className="w-5 h-5" />,
      link: "#",
      badge: "Top 20",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
      {features.map((feature) => (
        <a
          key={feature.title}
          href={feature.link}
          className="group relative flex flex-col gap-5 p-6 rounded-2xl bg-slate-900 border border-slate-700 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
        >
          <div className="flex items-start justify-between">
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}>
              {feature.icon}
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-cyan-400 border border-cyan-500/20">
              {feature.badge}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">
              {feature.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
          <div className="text-cyan-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            View details →
          </div>
        </a>
      ))}
    </div>
  );
}
