"use client";
import { FaGithubSquare } from "react-icons/fa";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const projects = [
  {
    title: "Nexus",
    description:
      "AI-powered cloud storage platform with LLM-based file summarization and semantic search using AutoRAG. Built with scalable client-server architecture and Cloudflare S3 for distributed object storage.",
    image: "/nexus.png",
    tags: ["TypeScript", "LLM", "AutoRAG", "Cloudflare"],
    github: "https://github.com/Singharyan09/dampe",
  },
  {
    title: "PrepWise",
    description:
      "Full-stack AI mock interview platform with real-time voice interaction powered by Google Gemini AI and Vapi Voice SDK. Features personalized feedback, Firebase auth, and ShadCN UI components.",
    image: "/nexus.png",
    tags: ["Next.js", "TypeScript", "Gemini AI", "Firebase"],
    github: "https://github.com/Singharyan09/Prep_Wise",
    live: "https://mock-interview-eight-gamma.vercel.app/",
  },
  {
    title: "Horizon",
    description:
      "Financial SaaS platform built with Next.js and TypeScript that connects to multiple bank accounts, displays real-time transactions, and enables fund transfers via Plaid and Dwolla.",
    image: "https://img.youtube.com/vi/PuOVqP_cjkE/maxresdefault.jpg",
    tags: ["Next.js", "Plaid", "Dwolla", "Appwrite"],
    github: "https://github.com/SinghAryan09/banking",
    live: "https://banking-sem-3.vercel.app/",
  },
  {
    title: "Medicine Recommendation System",
    description:
      "Healthcare web app that predicts diseases using ML models (SVC, Random Forest, Gradient Boosting) with 85% accuracy, then recommends medicines, workouts, and diets.",
    image: "/healthify.png",
    tags: ["Python", "Flask", "Sklearn", "ML"],
    github: "https://github.com/Singharyan09/Medical-recommendation",
    live: "https://healthify-9cw5.onrender.com/",
  },
]

export function ThreeDCardDemo() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-6">
        {projects.map((project, index) => (
          <CardContainer key={index} className="inter-var w-full">
            <CardBody className="h-full flex flex-col bg-slate-900 border border-slate-700 hover:border-cyan-500/40 rounded-2xl p-6 group/card transition-colors duration-300 w-full">
              <CardItem
                translateZ="50"
                className="text-xl font-bold text-white"
              >
                {project.title}
              </CardItem>

              <CardItem
                as="p"
                translateZ="60"
                className="text-slate-400 text-sm mt-2 leading-relaxed"
              >
                {project.description}
              </CardItem>

              <CardItem translateZ="80" className="flex flex-wrap gap-2 mt-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 text-xs font-medium bg-slate-800 text-cyan-400 rounded-full border border-slate-700">
                    {tag}
                  </span>
                ))}
              </CardItem>

              <CardItem translateZ="100" className="w-full mt-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-44 object-cover rounded-xl border border-slate-700"
                />
              </CardItem>

              <div className="flex justify-between items-center mt-5">
                <CardItem
                  translateZ={20}
                  as="a"
                  href={project.github}
                  target="_blank"
                  className="text-slate-500 hover:text-cyan-400 transition-colors duration-200"
                >
                  <FaGithubSquare className="text-3xl" />
                </CardItem>
                {project.live && (
                  <CardItem
                    translateZ={20}
                    as="button"
                    onClick={() => window.open(project.live, "_blank")}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity shadow-md shadow-cyan-500/20"
                  >
                    Live Demo →
                  </CardItem>
                )}
              </div>
            </CardBody>
          </CardContainer>
        ))}
      </div>
    </div>
  );
}
