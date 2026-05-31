import { useParams, Link } from "react-router";
import { ArrowLeft, Github, ExternalLink, Calendar, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ProjectDetail() {
  const { projectId } = useParams();

  const projectsData: Record<string, any> = {
    "SporeScout": {
      title: "SporeScout",
      description: "A mobile app that lets users snap or upload a photo of a plant leaf. Using an on-device AI model, the app classifies the leaf as healthy or having multiple diseases.",
      longDescription: "Spore Scout is a mobile app that lets users snap or upload a photo of a plant leaf. Using an on-device AI model, the app classifies the leaf as healthy or having multiple diseases. The output includes the detected condition, a confidence score, and suggestions for the next steps.",
      image: "/Spores.png",
      technologies: ["Flutter", "Python", "Java", "Resnet", "Supabase", "Dart"],
      features: [
        "User authentication and authorization",
        "In-built camera to capture plant images",
        "AI model to detect plant type and health",
        "Community page to exchange tips and warnings",
        "Search and filtering functions",
        "Scan history retention",
        "Responsive design for mobile",
      ],
      challenges: [
        "Implementing in-app camera feature",
        "Integrating the captured image with the ML pipeline",
        "Ensuring consistent image quality",
      ],
      outcomes: [
        "Integrated the in-built camera",
        "Successfully identifies over 10 leaf types and 20 diseases",
      ],
      demoUrl: "https://www.youtube.com/watch?v=Z26XrKtx2xM",
      githubUrl: "https://github.com/Rohan-Ramkumar/commstem-project",
      startDate: "September 6 2026",
      endDate: "September 7 2026",
      team: "Team Project",
    },
    "ScoutHub": {
      title: "ScoutHub",
      description: "A sports talent discovery platform that enables athletes to create professional profiles, while allowing clubs and scouts to search and directly connect with players.",
      longDescription: "A sports talent discovery platform that enables athletes to create professional profiles with stats, achievements, and highlight videos, while allowing clubs and scouts to search, evaluate, and directly connect with players. It streamlines the scouting process by bringing discovery, communication, and opportunities into one centralised platform.",
      image: "/ScoutHub.jpg",
      technologies: ["Java", "JavaScript", "Kotlin", "Next.js", "Node.js", "React", "Supabase", "Tailwind"],
      features: [
        "Exists as a website and a mobile app",
        "Athlete and Club accounts",
        "Create posts regarding game/training/personal updates",
        "Create reels (App only)",
        "Discover and connect with athletes",
        "Schedule events",
        "Persistent messaging",
        "Create and maintain a professional profile",
        "Profile analytics (Website only)",
      ],
      challenges: [
        "Keeping our messages persistent",
        "Build issues with the mobile app",
      ],
      outcomes: [
        "A fully functioning social platform for athletes and clubs",
        "Athletes can post achievements or skills to attract Scouts",
        "Scouts have a larger pool to choose from, and get a better picture of the athlete than from a couple of games",
      ],
      demoUrl: "https://www.youtube.com/watch?v=vLqtu7vynsQ",
      githubUrl: "https://github.com/IshaanG165/ScoutHub",
      startDate: "March 20 2026",
      endDate: "March 23 2026",
      team: "Team Project",
    },
    "RouteScout": {
      title: "RouteScout",
      description: "Transport intelligence platform and decision engine designed to modernize the NSW bus network.",
      longDescription: "Transport intelligence platform and decision engine designed to modernize the NSW bus network. It functions as an 'intelligence layer' for planners, allowing them to: See the network live, Identify problem areas, Simulate before commitment, and Optimise outcomes.",
      image: "/gallery.jpg",
      technologies: ["React", "Python", "Typescript", "FastAPI", "OSRM API", "Next.js"],
      features: [
        "View routes, stops, and vehicles updating in real-time",
        "Automatically surface overloaded stops, underused routes, and peak congestion patterns",
        "Test route changes (like adding/removing stops) and predict the impact on travel time and passenger flow in minutes rather than weeks",
        "Provide data-backed recommendations to close service gaps and reduce cost-per-rider",
      ],
      challenges: [
        "Cleaning Data",
        "Route updation after deleting/adding stop ",
      ],
      outcomes: [
        "Over 500 daily active users",
        "Featured on ProductHunt",
        "Integrated into local community website",
      ],
      demoUrl: "https://www.youtube.com/watch?v=06VmS-aCqFg",
      githubUrl: "https://github.com/1stKingBob/RouteSc",
      startDate: "April 18 2026",
      endDate: "April 20 2026",
      team: "Team Project",
    },
  };

  const project = projectId ? projectsData[projectId] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-blue-600 hover:underline">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white pt-32">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden border border-white/20">
          <div className="relative h-96 overflow-hidden">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="h-96"
              skeletonClassName="bg-slate-800"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
              <h1 className="text-5xl text-white p-8 pb-12">{project.title}</h1>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-wrap gap-4 mb-8 text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{project.startDate} - {project.endDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{project.team}</span>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fill-btn inline-flex items-center gap-2 px-6 py-3 border-2 border-cyan-400 text-cyan-400 rounded-lg transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Code</span>
              </a>

              <style>{`
                .fill-btn {
                  position: relative;
                  overflow: hidden;
                }

                .fill-btn::before {
                  content: '';
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 0%;
                  height: 100%;
                  background: linear-gradient(to right, #22d3ee, #06b6d4);
                  transition: width 0.4s ease;
                  z-index: 0;
                }

                .fill-btn:hover::before {
                  width: 100%;
                }

                .fill-btn:hover {
                  color: white;
                  border-color: #22d3ee;
                }

                .fill-btn > * {
                  position: relative;
                  z-index: 1;
                }
              `}</style>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-white">Overview</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-white">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-lg border border-cyan-400/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-white">Key Features</h2>
              <ul className="space-y-2">
                {project.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl mb-4 text-white">Challenges & Solutions</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                {project.challenges.map((challenge: string, idx: number) => (
                  <li key={idx}>{challenge}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl mb-4 text-white">Outcomes & Impact</h2>
              <ul className="space-y-2">
                {project.outcomes.map((outcome: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">★</span>
                    <span className="text-gray-300">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
