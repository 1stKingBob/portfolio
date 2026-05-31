import { Link } from "react-router";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Helmet } from "react-helmet-async";

export function Projects() {
  const projects = [
    {
      id: "SporeScout",
      title: "SporeScout",
      description: "A mobile app that lets users snap or upload a photo of a plant leaf. Using an on-device AI model, the app classifies the leaf as healthy or having multiple diseases.",
      technologies: ["Flutter", "Python", "Java", "Resnet", "Supabase", "Dart"],
      image: "/Spores.png",
    },
    {
      id: "ScoutHub",
      title: "ScoutHub",
      description: "A sports talent discovery platform that enables athletes to create professional profiles, while allowing clubs and scouts to search and directly connect with players.",
      technologies: ["Java", "JavaScript", "Kotlin", "Next.js", "Node.js", "React", "Supabase", "Tailwind"],
      image: "/ScoutHub.jpg",
    },
    {
      id: "RouteScout",
      title: "RouteScout",
      description: "Transport intelligence platform and decision engine designed to modernize the NSW bus network.",
      technologies: ["React", "Python", "Typescript", "FastAPI", "OSRM API", "Next.js"],
      image: "/gallery.jpg",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Projects | Nevann Tanwar</title>
        <meta name="description" content="Hackathon-winning projects including SporeScout (AI plant disease classifier), ScoutHub (sports talent platform), and RouteScout (transport intelligence)." />
        <meta property="og:title" content="Projects | Nevann Tanwar" />
        <meta property="og:description" content="Portfolio of hackathon projects in AI, mobile development, and transport intelligence." />
      </Helmet>

      <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white pt-32">
        <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl mb-4 text-white">Projects</h1>
          <div className="h-1 w-20 bg-cyan-400 mb-6"></div>
          <p className="text-xl text-gray-300">
            Here are some of the projects I've worked on. Click on any project to learn more about it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 duration-200 border border-white/20"
            >
              <div className="h-48 overflow-hidden bg-slate-800">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="h-48"
                  skeletonClassName="bg-slate-800"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl mb-2 flex items-center gap-2 text-white">
                  {project.title}
                  <ExternalLink className="w-4 h-4 text-cyan-400" />
                </h2>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-400/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      </div>
    </>
  );
}
