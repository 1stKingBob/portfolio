import { GraduationCap, Calendar, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Helmet } from "react-helmet-async";

export function Education() {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Advanced Computing",
      major: "Double Major in Computational Data Science and Finance",
      institution: "University of Sydney",
      location: "Sydney, Australia",
      period: "2025 - 2029",
      image: "/Usyd.png",
      courseCategories: {
        Computing: [
          "Data Structures and Algorithms",
          "Computing 2 Usability and Security",
          "Object-Oriented Programming",
          "Computing 1B OS and Network Platforms",
          "Introduction to Computer Systems",
          "Discrete Mathematics for Computation",
          "Mathematics 1A",
          "Introduction to Programming (Advanced)",
          "Computing 1A Professionalism",
        ],
        "Data Science": [
          "Data Science, Big Data and Data Variety",
          "Foundations of Data Science (Advanced)",
        ],
        Finance: [
          "Economics for Business Decision Making",
        ],
      },
      achievements: [
        "Comm-stem Hackathon: First Place",
        "EWB Designathon: First Place",
      ],
    },
    {
      id: 2,
      degree: "High School IB Diploma",
      institution: "Stonehill International School",
      location: "Bangalore, India",
      period: "2020 - 2024",
      image: "/Stonehill.jpeg",
      courses: [
        "Maths AA HL",
        "Physics HL",
        "Chemistry HL",
        "Economics SL",
        "Hindi SL",
        "English SL",
      ],
      achievements: [
        "Graduated with Honors",
        "75% Merit Scholarship",
        "Infinity National Math Competition Runners Up",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Education | Nevann Tanwar</title>
        <meta name="description" content="Educational background including Advanced Computing and Finance at University of Sydney. First place winner at Comm-stem Hackathon and EWB Designathon." />
        <meta property="og:title" content="Education | Nevann Tanwar" />
        <meta property="og:description" content="Advanced Computing and Finance student at University of Sydney with achievements in hackathons and competitions." />
      </Helmet>

      <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white pt-32">
        <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl mb-4 flex items-center gap-3 text-white">
            <GraduationCap className="w-10 h-10 text-cyan-400" />
            Education
          </h1>
          <div className="h-1 w-20 bg-cyan-400"></div>
        </div>

        <div className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-l-4 border-cyan-400"
            >
              <div className="h-48 overflow-hidden bg-slate-800">
                <ImageWithFallback
                  src={edu.image}
                  alt={edu.institution}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                {/* Updated Degree & Major Styling */}
                <h2 className="text-2xl text-white font-bold leading-tight">
                  {edu.degree}
                  {edu.major && (
                    <span className="block text-lg font-normal text-gray-400 mt-1">
                      {edu.major}
                    </span>
                  )}
                </h2>
                
                <h3 className="text-xl text-cyan-400 mb-4 mt-2">{edu.institution}</h3>

                <div className="flex flex-wrap gap-6 mb-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>
                  <div>
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Dropdown for Courses */}
                  {edu.courseCategories ? (
                    <details className="group">
                      <summary className="flex items-center gap-2 font-semibold text-white cursor-pointer list-none">
                        <ChevronRight className="w-4 h-4 text-cyan-400 transition-transform group-open:rotate-90" />
                        Courses
                      </summary>
                      <div className="mt-2 ml-6 space-y-3">
                        {Object.entries(edu.courseCategories).map(([category, courses]) => (
                          <details key={category} className="group/nested">
                            <summary className="flex items-center gap-2 font-semibold text-gray-200 cursor-pointer list-none text-sm">
                              <ChevronRight className="w-3 h-3 text-cyan-400 transition-transform group-open/nested:rotate-90" />
                              {category}
                            </summary>
                            <ul className="list-disc list-inside mt-2 ml-6 space-y-1 text-gray-300 text-sm">
                              {(courses as string[]).map((course, idx) => (
                                <li key={idx}>{course}</li>
                              ))}
                            </ul>
                          </details>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <details className="group">
                      <summary className="flex items-center gap-2 font-semibold text-white cursor-pointer list-none">
                        <ChevronRight className="w-4 h-4 text-cyan-400 transition-transform group-open:rotate-90" />
                        Courses
                      </summary>
                      <ul className="list-disc list-inside mt-2 ml-6 space-y-1 text-gray-300">
                        {edu.courses?.map((course, idx) => (
                          <li key={idx}>{course}</li>
                        ))}
                      </ul>
                    </details>
                  )}

                  {/* Dropdown for Achievements */}
                  <details className="group">
                    <summary className="flex items-center gap-2 font-semibold text-white cursor-pointer list-none">
                      <ChevronRight className="w-4 h-4 text-cyan-400 transition-transform group-open:rotate-90" />
                      Key Achievements
                    </summary>
                    <ul className="list-disc list-inside mt-2 ml-6 space-y-1 text-gray-300">
                      {edu.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-8">
          <h2 className="text-2xl mb-6 text-white">Certifications & Courses</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-white">AP CS A (4)</h3>
              <p className="text-gray-300">CollegeBoard - 2023</p>
            </div>
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-white">SAT (1520)</h3>
              <p className="text-gray-300">CollegeBoard - 2023</p>
            </div>
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-white">IELTS (8.0)</h3>
              <p className="text-gray-300">IELTS - 2023</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}