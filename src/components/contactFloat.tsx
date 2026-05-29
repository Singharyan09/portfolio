import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
    IconBrandGithub,
    IconBrandLinkedin,
    IconFileCv,
    IconHome,
} from "@tabler/icons-react";

export function FloatingDockDemo() {
    const links = [
        {
            title: "Portfolio",
            icon: <IconHome className="h-full w-full text-slate-300" />,
            href: "/",
        },
        {
            title: "Resume",
            icon: <IconFileCv className="h-full w-full text-slate-300" />,
            href: "/Aryan_resume.pdf",
        },
        {
            title: "LinkedIn",
            icon: <IconBrandLinkedin className="h-full w-full text-slate-300" />,
            href: "https://www.linkedin.com/in/aryanlallar/",
        },
        {
            title: "Github",
            icon: <IconBrandGithub className="h-full w-full text-slate-300" />,
            href: "https://github.com/SinghAryan09",
        },
    ];

    return (
        <div className="relative flex items-center justify-center min-h-[20rem]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(139,92,246,0.10),transparent)]" />
            <FloatingDock
                mobileClassName=""
                items={links}
            />
        </div>
    );
}
