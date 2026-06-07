"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { Code, Terminal, Cpu, Globe } from "lucide-react";
import { getProjects } from "@/lib/project";

export default function Home() {
  useEffect(() => {
    // Parallax mouse movements for tilted cards
    const cards = document.querySelectorAll(".sticker-card");
    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX / window.innerWidth - 0.5;
      const mouseY = e.clientY / window.innerHeight - 0.5;

      cards.forEach((card, index) => {
        const depth = (index + 1) * 10;
        let rotateBase = -1;
        if (card.classList.contains("rotate-[-2deg]")) {
          rotateBase = -2;
        } else if (card.classList.contains("rotate-[1deg]")) {
          rotateBase = 1;
        }

        (card as HTMLElement).style.transform = `translate(${
          mouseX * depth
        }px, ${mouseY * depth}px) rotate(${rotateBase + mouseX * 5}deg)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-on-background">
      {/* Top Navigation Bar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl rounded-full border-2 border-outline-variant bg-background/80 backdrop-blur-md z-50 flex justify-between items-center px-6 sm:px-8 py-3 shadow-[6px_6px_0px_0px_#004e5c]">
        <Link
          href="/"
          className="text-xl sm:text-headline-md font-headline-md text-primary border-2 border-white px-2.5 py-0.5 rounded-xl rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-background select-none cursor-pointer"
        >
          LEVI
        </Link>
        <div className="hidden md:flex gap-8">
          <a
            className="text-secondary font-bold underline decoration-4 underline-offset-4 text-label-mono hover:scale-105 hover:rotate-1 transition-transform duration-200"
            href="#"
            onClick={(e) => handleScroll(e, "home")}
          >
            Home
          </a>
          <Link
            className="text-on-surface-variant font-medium text-label-mono hover:scale-105 hover:rotate-1 transition-transform duration-200"
            href="/projects"
          >
            Projects
          </Link>
        </div>
        <a
          className="bg-secondary-container text-on-secondary-container px-5 sm:px-6 py-2 rounded-full font-label-mono text-label-mono border-2 border-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform text-center text-xs sm:text-sm"
          href="mailto:levifrancis15@gmail.com"
        >
          Work with me
        </a>
      </nav>

      {/* Main Container */}
      <main className="relative custom-gradient min-h-screen pt-40 pb-24 px-6 md:px-margin-safe max-w-7xl mx-auto bg-surface-container-lowest border-outline-variant">
        
        {/* Hero Section */}
        <section className="relative py-24 flex flex-col items-center md:items-start text-center md:text-left">
          {/* Floating Lucide Code Icon */}
          <Code
            className="absolute -top-10 right-0 md:right-20 w-72 h-72 float-animation z-10 hidden lg:block text-secondary opacity-90 select-none pointer-events-none"
            style={{ "--rot-start": "-5deg", "--rot-end": "5deg" } as React.CSSProperties}
          />
          {/* Additional background floating icons for razzle dazzle */}
          <Terminal
            className="absolute top-12 right-[45%] w-16 h-16 text-primary/10 float-animation hidden lg:block select-none pointer-events-none"
            style={{ "--rot-start": "-10deg", "--rot-end": "10deg", "animationDelay": "1.5s" } as React.CSSProperties}
          />
          <Cpu
            className="absolute top-48 right-[15%] w-14 h-14 text-tertiary/20 float-animation hidden lg:block select-none pointer-events-none"
            style={{ "--rot-start": "5deg", "--rot-end": "-15deg", "animationDelay": "2.5s" } as React.CSSProperties}
          />
          <Globe
            className="absolute -top-16 right-[28%] w-16 h-16 text-secondary/15 float-animation hidden lg:block select-none pointer-events-none"
            style={{ "--rot-start": "-15deg", "--rot-end": "5deg", "animationDelay": "0.8s" } as React.CSSProperties}
          />

          <div className="z-20 max-w-5xl">
            {/* Display Headline */}
            <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-primary leading-tight md:leading-[110px] mb-12">
              Performance-Driven <br />
              <span className="text-secondary italic">Frontend Engineer</span>
            </h1>

            {/* Subtext */}
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mb-12 leading-relaxed">
              Building high-performance UI architecture and scalable digital infrastructure with modern performant technology
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-6 justify-center md:justify-start items-center">
              <Link
                className="px-12 py-5 rounded-full font-headline-md text-headline-md border-2 border-white shadow-[8px_8px_0px_0px_#000] hover:scale-105 active:scale-95 transition-all bg-secondary-container text-on-secondary-container block text-center"
                href="/projects"
              >
                View Projects
              </Link>
              <div className="group bg-surface-container border-2 border-outline-variant px-6 py-5 rounded-full font-label-mono text-label-mono flex items-center gap-3 rotate-[2deg] select-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] transition-all cursor-default">
                <span className="material-symbols-outlined text-tertiary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">rocket_launch</span>
                Available for Collaboration
              </div>
            </div>
          </div>
        </section>

        {/* Notable Projects Section */}
        <section className="mt-32" id="projects">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Notable Projects</h2>
            <div className="h-1 flex-grow bg-primary/20 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {getProjects().slice(0, 3).map((project, index) => {
              const styleConfigs = [
                {
                  rotate: "rotate-[-2deg]",
                  shadow: "shadow-[12px_12px_0px_0px_#bec6e0]",
                  border: "border-primary",
                  labelBg: "bg-primary text-on-primary rotate-6",
                  exploreText: "text-primary",
                },
                {
                  rotate: "rotate-[1deg]",
                  shadow: "shadow-[12px_12px_0px_0px_#004e5c]",
                  border: "border-secondary",
                  labelBg: "bg-secondary text-on-secondary -rotate-3",
                  exploreText: "text-secondary",
                },
                {
                  rotate: "rotate-[-1deg]",
                  shadow: "shadow-[12px_12px_0px_0px_#001a42]",
                  border: "border-tertiary",
                  labelBg: "bg-tertiary text-on-tertiary rotate-2",
                  exploreText: "text-tertiary",
                },
              ];

              const config = styleConfigs[index % 3];

              // Offset layouts
              let offsetClass = "";
              if (index === 1) {
                offsetClass = "mt-6 md:mt-overlap-md";
              } else if (index === 2) {
                offsetClass = "md:mt-12";
              }

              return (
                <div
                  key={project.title}
                  className={`sticker-card bg-surface-container border-4 ${config.border} p-6 rounded-[2rem] ${config.rotate} ${config.shadow} flex flex-col gap-5 relative overflow-hidden ${offsetClass}`}
                >
                  <div className={`absolute top-4 right-4 ${config.labelBg} px-3 py-1 rounded-full text-label-mono text-xs font-bold`}>
                    {project.category.toUpperCase()}
                  </div>


                  <div className="flex flex-col gap-2 mt-2">
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {project.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 my-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-surface-container-high border border-outline-variant px-3 py-1 rounded-full font-label-mono text-[11px] text-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.liveDemoUrl && (
                    <a
                      className={`mt-auto self-start ${config.exploreText} font-bold flex items-center gap-2 group cursor-pointer`}
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Explore{" "}
                      <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                        arrow_forward
                      </span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-16">
            <Link
              href="/projects"
              className="px-12 py-5 rounded-full font-headline-md text-headline-md border-2 border-white shadow-[8px_8px_0px_0px_#000] hover:scale-105 active:scale-95 transition-all bg-secondary-container text-on-secondary-container block text-center"
            >
              See All Projects
            </Link>
          </div>
        </section>



      </main>

      {/* Footer */}
      <footer
        className="w-full min-h-[400px] mt-overlap-md rounded-t-[4rem] bg-secondary-container text-on-secondary-container border-t-4 border-primary flex flex-col justify-center items-center gap-12 p-margin-safe text-center overflow-hidden relative z-30 shadow-[0_-8px_30px_rgb(0,0,0,0.12)]"
        id="footer"
      >
        <div className="text-display-xl font-display-xl text-primary select-none leading-none">
          LEVI
        </div>
        <div className="flex flex-wrap justify-center gap-10 z-10">
          <a
            className="text-xl sm:text-headline-md font-headline-md hover:rotate-[-3deg] hover:scale-110 transition-all duration-300 block"
            href="https://github.com/leevigh"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-xl sm:text-headline-md font-headline-md hover:rotate-[-3deg] hover:scale-110 transition-all duration-300 block"
            href="https://x.com/Leevigh_"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitter
          </a>
        </div>
        <div className="max-w-2xl text-body-lg font-body-lg opacity-85 z-10">
          © 2026 LEVI • BUILT WITH 💙
        </div>

        {/* Floating background icons */}
        <div className="absolute bottom-0 right-10 opacity-15 pointer-events-none select-none text-primary hidden md:block">
          <span className="material-symbols-outlined text-[10rem] rotate-12">terminal</span>
        </div>
        <div className="absolute top-10 left-10 opacity-15 pointer-events-none select-none text-primary hidden md:block">
          <span className="material-symbols-outlined text-[10rem] -rotate-12">palette</span>
        </div>
      </footer>
    </div>
  );
}
