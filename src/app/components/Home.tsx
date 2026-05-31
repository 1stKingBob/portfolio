import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Linkedin, Github, Leetcode, Instagram, ArrowRight } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Helmet } from "react-helmet-async";

const CODE_TOPICS = [
  { id: "algorithms", label: "Algorithms" },
  { id: "systems", label: "Systems" },
  { id: "datascience", label: "Data Science" },
  { id: "oop", label: "OOP" },
];

const FINANCE_TOPICS = [
  { id: "discrete", label: "Discrete Math" },
  { id: "statistics", label: "Statistics" },
  { id: "economics", label: "Economics" },
  { id: "optimization", label: "Optimization" },
];

const CODE_ITEMS = [
  // COMP2123 - Data Structures and Algorithms
  { text: "O(n log n)", topic: "algorithms" },
  { text: "T(n)=2T(n/2)+n", topic: "algorithms" },
  { text: "Dijkstra's SSSP", topic: "algorithms" },
  { text: "DP[i]=DP[i-1]+1", topic: "algorithms" },
  { text: "BFS / DFS", topic: "algorithms" },
  { text: "AVL: |h_L−h_R|≤1", topic: "algorithms" },
  { text: "Kruskal's MST", topic: "algorithms" },
  { text: "h(k) = k mod m", topic: "algorithms" },
  { text: "Amortised O(1)", topic: "algorithms" },

  // INFO1112 + ELEC1601 - OS, Networks, Computer Systems
  { text: "TCP: SYN→SYN-ACK", topic: "systems" },
  { text: "IP: 192.168.0.1/24", topic: "systems" },
  { text: "CPU: fetch-decode-exec", topic: "systems" },
  { text: "Two's complement", topic: "systems" },
  { text: "Binary: 1010 = 10", topic: "systems" },
  { text: "RAM vs Cache", topic: "systems" },
  { text: "DNS lookup chain", topic: "systems" },
  { text: "HTTP 200/404/500", topic: "systems" },
  { text: "AES / TLS 1.3", topic: "systems" },

  // INFO1113 + INFO1910 - OOP + Intro Programming
  { text: "class A extends B", topic: "oop" },
  { text: "@Override", topic: "oop" },
  { text: "List<T> generic", topic: "oop" },
  { text: "interface Iterable", topic: "oop" },
  { text: "try/catch/finally", topic: "oop" },
  { text: "Factory.create()", topic: "oop" },
  { text: "MVC pattern", topic: "oop" },
  { text: "instanceof check", topic: "oop" },

  // DATA2001 - Data Science, Big Data & Data Variety
  { text: "df.groupby().agg()", topic: "datascience" },
  { text: "sklearn.fit(X, y)", topic: "datascience" },
  { text: "MapReduce: map+reduce", topic: "datascience" },
  { text: "HDFS block = 128MB", topic: "datascience" },
  { text: "train_test_split(0.8)", topic: "datascience" },
  { text: "k-fold CV, k=10", topic: "datascience" },
  { text: "pd.read_csv(path)", topic: "datascience" },
  { text: "precision / recall / F1", topic: "datascience" },
  { text: "one-hot encoding", topic: "datascience" },
];

const FINANCE_ITEMS = [
  // MATH1064 - Discrete Mathematics for Computation
  { text: "∀x∈ℤ: x²≥0", topic: "discrete" },
  { text: "P→Q ≡ ¬P∨Q", topic: "discrete" },
  { text: "G=(V,E), |E|≤n²", topic: "discrete" },
  { text: "n!/(k!(n−k)!)", topic: "discrete" },
  { text: "gcd(a,b)=gcd(b, a mod b)", topic: "discrete" },
  { text: "∑ᵢ₌₁ⁿ i = n(n+1)/2", topic: "discrete" },
  { text: "Strong Induction", topic: "discrete" },
  { text: "RSA: mᵉ mod n", topic: "discrete" },
  { text: "Pigeonhole Principle", topic: "discrete" },

  // DATA1901 - Foundations of Data Science (Advanced)
  { text: "P(A|B)=P(B|A)P(A)/P(B)", topic: "statistics" },
  { text: "E[X]=∑x·P(X=x)", topic: "statistics" },
  { text: "σ²=E[X²]−(E[X])²", topic: "statistics" },
  { text: "CLT: X̄~N(μ,σ²/n)", topic: "statistics" },
  { text: "H₀ rejected: p<0.05", topic: "statistics" },
  { text: "ŷ=β₀+β₁x+ε", topic: "statistics" },
  { text: "IQR = Q3−Q1", topic: "statistics" },
  { text: "χ²=∑(O−E)²/E", topic: "statistics" },

  // BUSS1040 - Economics for Business Decision Making
  { text: "MR=MC → profit max", topic: "economics" },
  { text: "Ed = %ΔQ/%ΔP", topic: "economics" },
  { text: "CS=∫(WTP−P)dQ", topic: "economics" },
  { text: "Nash: no deviation", topic: "economics" },
  { text: "GDP=C+I+G+(X−M)", topic: "economics" },
  { text: "Deadweight Loss", topic: "economics" },
  { text: "MPL=∂Y/∂L", topic: "economics" },

  // MATH1061 - Mathematics 1A (Calculus + Linear Algebra)
  { text: "∫ₐᵇ f(x)dx=F(b)−F(a)", topic: "optimization" },
  { text: "lim(h→0)[f(x+h)−f(x)]/h", topic: "optimization" },
  { text: "Taylor: ∑fⁿ(a)/n!(x−a)ⁿ", topic: "optimization" },
  { text: "det(A)=ad−bc", topic: "optimization" },
  { text: "Av=λv (eigenvector)", topic: "optimization" },
  { text: "∂²f/∂x²>0 → min", topic: "optimization" },
  { text: "e^(iθ)=cosθ+i·sinθ", topic: "optimization" },
  { text: "L(x,λ)=f−λg", topic: "optimization" },
];

function InteractivePanel() {
  const [hovered, setHovered] = useState(false);
  const [hoveredTopic, setHoveredTopic] = useState<string | null>(null);

  // Clear hovered topic when switching between code and finance views
  useEffect(() => {
    setHoveredTopic(null);
  }, [hovered]);

  const getPillarPosition = (topicId: string, isFinance: boolean) => {
    const topics = isFinance ? FINANCE_TOPICS : CODE_TOPICS;
    const index = topics.findIndex(t => t.id === topicId);
    // Each pillar is centered at: 12.5%, 37.5%, 62.5%, 87.5% (for 4 pillars)
    return 12.5 + (index * 25);
  };

  const codeItems = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => {
      const item = CODE_ITEMS[i % CODE_ITEMS.length];
      const startX = Math.random() * 90;
      const pillarX = getPillarPosition(item.topic, false);
      return {
        text: item.text,
        topic: item.topic,
        startX,
        pillarX,
        duration: 5 + Math.random() * 3,
        delay: -(Math.random() * 8),
        opacity: 0.25 + Math.random() * 0.45,
        size: Math.random() > 0.5 ? "text-xs" : "text-[10px]",
      };
    }), []);

  const financeItems = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => {
      const item = FINANCE_ITEMS[i % FINANCE_ITEMS.length];
      const startX = Math.random() * 85;
      const pillarX = getPillarPosition(item.topic, true);
      return {
        text: item.text,
        topic: item.topic,
        startX,
        pillarX,
        duration: 5 + Math.random() * 3,
        delay: -(Math.random() * 8),
        opacity: 0.3 + Math.random() * 0.5,
        size: Math.random() > 0.4 ? "text-xs" : "text-[11px]",
      };
    }), []);

  return (
    <div
      className="relative overflow-hidden h-full w-full cursor-crosshair select-none"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #0c1a2e 100%)" }}
      onMouseLeave={() => {
        setHovered(false);
        setHoveredTopic(null);
      }}
    >
      {/* Hover area - top 3/4 only for switching modes */}
      <div
        className="absolute inset-0 pointer-events-auto"
        style={{ height: "75%", zIndex: 5 }}
        onMouseEnter={() => setHovered(true)}
      />
      <style>{`
        @keyframes vacuumDrop {
          0%   {
            transform: translateY(-60px) translateX(0);
            opacity: 0;
          }
          5%   {
            opacity: 1;
          }
          48%  {
            transform: translateY(48vh) translateX(0);
            opacity: 1;
          }
          65%  {
            transform: translateY(75vh) translateX(calc(var(--pull-x) * 0.6));
            opacity: 0.9;
          }
          85%  {
            transform: translateY(95vh) translateX(var(--pull-x));
            opacity: 0.3;
          }
          100% {
            transform: translateY(105vh) translateX(var(--pull-x));
            opacity: 0;
          }
        }
        .float-item {
          position: absolute;
          top: 0;
          white-space: nowrap;
          font-family: 'Space Mono', monospace;
          animation: vacuumDrop linear infinite;
          pointer-events: none;
          will-change: transform, opacity;
        }
      `}</style>

      {/* Radial glow on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
        style={{
          opacity: hovered ? 1 : 0,
          background: "radial-gradient(ellipse at 50% 50%, rgba(6,182,212,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Code / binary layer */}
      <div
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
        style={{ opacity: hovered ? 0 : 1 }}
      >
        {codeItems.map((item, i) => {
          const isTopicHovered = hoveredTopic === item.topic;
          const finalOpacity = hoveredTopic ? (isTopicHovered ? item.opacity * 1.8 : item.opacity * 0.3) : item.opacity;
          const pullDistance = item.pillarX - item.startX;
          return (
            <span
              key={i}
              className={`float-item ${item.size} font-mono`}
              style={{
                left: `${item.startX}%`,
                opacity: finalOpacity,
                animationDuration: `${item.duration}s`,
                animationDelay: `${item.delay}s`,
                transition: "all 0.4s ease",
                color: isTopicHovered ? "#67e8f9" : "#22d3ee",
                textShadow: isTopicHovered ? "0 0 12px rgba(34,211,238,0.8), 0 0 24px rgba(34,211,238,0.4)" : "none",
                fontWeight: isTopicHovered ? 600 : 400,
                // @ts-ignore
                "--pull-x": `${pullDistance}%`,
              }}
            >
              {item.text}
            </span>
          );
        })}
      </div>

      {/* Finance / math layer */}
      <div
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        {financeItems.map((item, i) => {
          const isTopicHovered = hoveredTopic === item.topic;
          const finalOpacity = hoveredTopic ? (isTopicHovered ? item.opacity * 1.8 : item.opacity * 0.3) : item.opacity;
          const pullDistance = item.pillarX - item.startX;
          return (
            <span
              key={i}
              className={`float-item ${item.size} font-mono`}
              style={{
                left: `${item.startX}%`,
                opacity: finalOpacity,
                animationDuration: `${item.duration}s`,
                animationDelay: `${item.delay}s`,
                transition: "all 0.4s ease",
                color: isTopicHovered ? "#93c5fd" : "#60a5fa",
                textShadow: isTopicHovered ? "0 0 12px rgba(96,165,250,0.8), 0 0 24px rgba(96,165,250,0.4)" : "none",
                fontWeight: isTopicHovered ? 600 : 400,
                // @ts-ignore
                "--pull-x": `${pullDistance}%`,
              }}
            >
              {item.text}
            </span>
          );
        })}
      </div>

      {/* Centre label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none z-10">
        <div
          className="px-4 py-1.5 rounded-full border text-xs uppercase tracking-widest transition-all duration-500 font-mono backdrop-blur-sm"
          style={{
            borderColor: hovered ? "rgba(96,165,250,0.6)" : "rgba(34,211,238,0.4)",
            color: hovered ? "#93c5fd" : "#22d3ee",
            background: hovered ? "rgba(30,58,138,0.3)" : "rgba(8,145,178,0.1)",
          }}
        >
          {hovered ? "∑ Finance & Math" : "{ Code & Computing }"}
        </div>
        <p
          className="text-[10px] uppercase tracking-widest transition-colors duration-500"
          style={{ color: hovered ? "rgba(147,197,253,0.4)" : "rgba(34,211,238,0.3)" }}
        >
          {hovered ? "hover to switch" : "hover to switch"}
        </p>
      </div>

      {/* Subtle fade at bottom for smooth transition */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
        style={{
          height: "70px",
          background: "linear-gradient(to bottom, transparent 0%, #0c1a2e 95%)",
        }}
      />

      {/* Topic Pillars */}
      <div className="absolute bottom-0 left-0 right-0 flex gap-2 p-3 pointer-events-auto z-20">
        {(hovered ? FINANCE_TOPICS : CODE_TOPICS).map((topic) => {
          const isActive = hoveredTopic === topic.id;
          const glowColor = hovered ? "rgba(96,165,250,0.2)" : "rgba(34,211,238,0.2)";
          const borderColor = hovered
            ? (isActive ? "rgba(96,165,250,0.7)" : "rgba(255,255,255,0.1)")
            : (isActive ? "rgba(34,211,238,0.7)" : "rgba(255,255,255,0.1)");
          const bgColor = hovered
            ? (isActive ? "rgba(96,165,250,0.08)" : "rgba(255,255,255,0.02)")
            : (isActive ? "rgba(34,211,238,0.08)" : "rgba(255,255,255,0.02)");
          const shadowColor = hovered
            ? "rgba(96,165,250,0.15)"
            : "rgba(34,211,238,0.15)";
          const textColor = hovered
            ? (isActive ? "#60a5fa" : "rgba(255,255,255,0.28)")
            : (isActive ? "#22d3ee" : "rgba(255,255,255,0.28)");

          return (
            <div key={topic.id} className="relative flex-1">
              {/* Radial glow above pillar */}
              {isActive && (
                <div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 w-full pointer-events-none transition-all duration-300"
                  style={{
                    height: "120px",
                    background: `radial-gradient(ellipse at 50% 100%, ${glowColor} 0%, transparent 70%)`,
                  }}
                />
              )}

              {/* Pillar */}
              <div
                className="cursor-pointer transition-all duration-300 flex items-center justify-center"
                style={{
                  height: "48px",
                  border: `1px solid ${borderColor}`,
                  background: bgColor,
                  boxShadow: isActive
                    ? `0 0 20px ${shadowColor}, inset 0 0 16px ${shadowColor}`
                    : "none",
                  borderRadius: "3px",
                }}
                onMouseEnter={() => setHoveredTopic(topic.id)}
                onMouseLeave={() => setHoveredTopic(null)}
              >
                <span
                  className="text-[10px] uppercase tracking-widest font-mono transition-colors duration-300"
                  style={{ color: textColor }}
                >
                  {topic.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Home() {
  return (
    <>
      <Helmet>
        <title>Nevann Tanwar | Advanced Computing & Finance Student</title>
        <meta name="description" content="2nd year student at University of Sydney studying Computational Data Science and Finance. Winner of Comm-stem Hackathon and EWB Designathon." />

        {/* OpenGraph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Nevann Tanwar | Advanced Computing & Finance Student" />
        <meta property="og:description" content="Portfolio showcasing projects in data science, algorithms, and finance from University of Sydney. First place winner at Comm-stem Hackathon and EWB Designathon." />
        <meta property="og:image" content="/web.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nevann Tanwar | Advanced Computing & Finance Student" />
        <meta name="twitter:description" content="Portfolio showcasing projects in data science, algorithms, and finance from University of Sydney." />
        <meta name="twitter:image" content="/web.jpg" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent"></div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            filter: blur(60px);
            opacity: 0.4;
          }
          50% {
            filter: blur(80px);
            opacity: 0.6;
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 0.8s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fadeInRight 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 1s ease-out forwards;
        }

        .animate-glow-pulse {
          animation: glowPulse 3s ease-in-out infinite;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }

        .social-btn {
          position: relative;
          overflow: hidden;
        }

        .social-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0%;
          height: 100%;
          background: linear-gradient(to right, #22d3ee, #06b6d4);
          transition: width 0.4s ease;
          z-index: -1;
        }

        .social-btn:hover::before {
          width: 100%;
        }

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

      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-8 py-16 sm:py-20">
        <div className="max-w-7xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-start-1 text-left text-center lg:text-left">
              <p className="text-gray-400 text-sm mb-2 tracking-wide uppercase opacity-0 animate-fade-in-left delay-100">Hello I'm</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-2 opacity-0 animate-fade-in-left delay-200">
                Nevann
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl opacity-0 animate-fade-in-left delay-300">
                Tanwar
              </h1>
            </div>

            <div className="lg:col-start-2 flex justify-center relative">
              <div className="relative z-10 opacity-0 animate-scale-in delay-400">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/40 to-blue-500/40 rounded-full blur-3xl scale-110 animate-glow-pulse"></div>
                <div className="relative w-80 h-96 lg:w-96 lg:h-[500px]">
                  <ImageWithFallback
                    src="/web.jpg"
                    alt="Nevann Tanwar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-start-3 text-left text-center lg:text-right">
              <p className="text-gray-400 text-sm mb-2 tracking-wide uppercase opacity-0 animate-fade-in-right delay-100">Student of</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl opacity-0 animate-fade-in-right delay-200">
                Computing
              </h2>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl opacity-0 animate-fade-in-right delay-300">
                & Finance
              </h2>
            </div>
          </div>

          <div className="absolute bottom-8 sm:bottom-12 left-4 sm:left-8 flex gap-3 sm:gap-4 opacity-0 animate-fade-in-up delay-500">
            <a
              href="https://www.linkedin.com/in/nevann-tanwar-b34061271"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn w-10 h-10 rounded-sm bg-white/10 backdrop-blur-sm flex items-center justify-center transition-colors border border-white/20 relative z-10"
            >
              <Linkedin className="w-4 h-4 relative z-10" />
            </a>
            <a
              href="https://github.com/1stKingBob"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn w-10 h-10 rounded-sm bg-white/10 backdrop-blur-sm flex items-center justify-center transition-colors border border-white/20 relative z-10"
            >
              <Github className="w-4 h-4 relative z-10" />
            </a>
          </div>

          <div className="absolute bottom-8 sm:bottom-12 right-4 sm:right-8 opacity-0 animate-fade-in-up delay-600">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-cyan-400 transition-colors"
            >
              RESUME
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden" style={{backgroundColor: '#FFFAFA'}}>
        {/* Interactive panel: full right half, full section height */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block">
          <InteractivePanel />
        </div>

        {/* Text content: left half with padding */}
        <div className="relative py-12 sm:py-20 px-6 sm:px-8 md:w-1/2">
          <div className="max-w-xl md:ml-auto md:mr-8">
            <div className="mb-12">
              <h2 className="text-4xl mb-4 text-gray-900">About Me</h2>
              <div className="h-1 w-20 bg-blue-600"></div>
            </div>

            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                Hi! I'm Nevann Tanwar, a 2nd year undergraduate Student at the University of Sydney. I am pursuing a degree in Advanced Computing and Double Majoring in Computational Data Science and Finance.
              </p>
              <p>
                I like to code, and have several projects culminated through hackathons which I would love to share. I also have a passion for Maths and Finance, and am looking forward to including them in my future work.
              </p>
              <p>
                When I'm not coding, I enjoy exploring music, running, training calisthenics, or playing football or basketball with my mates.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile fallback: show panel below text at fixed height */}
        <div className="md:hidden h-96 w-full">
          <InteractivePanel />
        </div>
      </section>
      </div>
    </>
  );
}
