import React, { useState } from "react";
import { Link } from "react-router-dom";

// Sections data (existing)
const sections = [
  {
    title: "Professional Summary",
    text: `I am Armaan Shukla, a positive and adaptable professional with a strong foundation in Python programming, web development, and problem-solving. I specialize in full-stack development, object-oriented programming, and data manipulation using libraries such as Pandas and NumPy, delivering efficient and impactful solutions.`,
    img: "/images/aboutsection1.jpg",
    link: "/aboutme/professional",
  },
  {
    title: "Education",
    text: `I hold a Bachelor's degree in Computer Science and Artificial Intelligence from Pranveer Singh Institute of Technology, gaining a strong foundation in computer science fundamentals, AI, and software development.`,
    img: "/images/aboutsection2.jpg",
    link: "/aboutme/education",
  },
  {
    title: "Skills & Experience",
    text: `I have experience building responsive and scalable web applications. My skills include full-stack development, object-oriented programming, and data manipulation with Python (Pandas, NumPy), along with web technologies such as React, Tailwind CSS, and Node.js. I am available for freelance website development and content writing services.`,
    img: "/images/aboutsection3.jpg",
    link: "/aboutme/skills",
  },
  {
    title: "Hobbies & Interests",
    text: `Beyond technology, I am passionate about creativity and self-expression, including producing hip-hop and rap music. I continuously explore emerging technologies and innovative solutions, blending creativity and technical expertise to deliver meaningful results. My communication and leadership skills have been strengthened through roles such as the Spokesperson for the English Club at PSIT and volunteering for social media management at GDSC.`,
    img: "/images/aboutsection4.jpg",
    link: "/aboutme/hobbies",
  },
];

export default function AboutMe() {
  const [hoveredTitle, setHoveredTitle] = useState(null);
  const [hoveredText, setHoveredText] = useState(null);
  const [hoveredLinkedInTitle, setHoveredLinkedInTitle] = useState(false);
  const [hoveredLinkedInText, setHoveredLinkedInText] = useState(false);
  const [hoveredGitHubTitle, setHoveredGitHubTitle] = useState(false);
  const [hoveredGitHubText, setHoveredGitHubText] = useState(false);

  return (
    <main className="w-full h-full overflow-x-hidden bg-[#662700]">
      {/* REGULAR SECTIONS */}
      {sections.map((sec, i) => (
        <section
          key={i}
          className={`min-h-[50vh] flex flex-col md:flex-row items-center justify-center p-0 ${
            i % 2 === 0 ? "bg-[#662700]" : "bg-[#3F0E00] md:flex-row-reverse"
          }`}
        >
          {/* Text content */}
          <div className="flex-1 p-10 text-left flex flex-col justify-start">
            <h2
              className="bbh-sans-hegarty text-6xl sm:text-8xl font-bold mb-6 cursor-pointer"
              style={{
                color: hoveredTitle === i ? "#ffb366" : "#ffffff",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={() => setHoveredTitle(i)}
              onMouseLeave={() => setHoveredTitle(null)}
            >
              {sec.title}
            </h2>
            <p
              className="oswald-body text-lg sm:text-xl leading-relaxed whitespace-pre-line cursor-pointer"
              style={{
                color: hoveredText === i ? "#ffb366" : "#ffffff",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={() => setHoveredText(i)}
              onMouseLeave={() => setHoveredText(null)}
            >
              {sec.text}
            </p>
          </div>

          {/* Image side */}
          <Link
            to={sec.link}
            className="flex-1 flex justify-center items-center group"
          >
            <div className="relative w-[25vw] max-w-[300px] aspect-[9/16] overflow-hidden rounded-lg flex items-center justify-center my-auto">
              <img
                src={sec.img}
                alt={sec.title}
                className="absolute inset-0 w-full h-full object-cover transform transition duration-500 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_40px_#8B4513] group-hover:brightness-110"
              />
            </div>
          </Link>
        </section>
      ))}

      {/* LINKEDIN SECTION */}
      <section className="min-h-[50vh] flex flex-col md:flex-row items-center justify-center bg-[#662700]">
        {/* Text */}
        <div className="flex-1 p-10 text-left flex flex-col justify-start">
          <h2
            className="bbh-sans-hegarty text-6xl sm:text-8xl font-bold mb-6 cursor-pointer"
            style={{
              color: hoveredLinkedInTitle ? "#ffb366" : "#ffffff",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={() => setHoveredLinkedInTitle(true)}
            onMouseLeave={() => setHoveredLinkedInTitle(false)}
          >
            LinkedIn
          </h2>
          <p
            className="oswald-body text-lg sm:text-xl leading-relaxed whitespace-pre-line cursor-pointer"
            style={{
              color: hoveredLinkedInText ? "#ffb366" : "#ffffff",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={() => setHoveredLinkedInText(true)}
            onMouseLeave={() => setHoveredLinkedInText(false)}
          >
            Connect with me professionally on LinkedIn. I frequently share posts about my work, technical progress, and projects that reflect my growth as a developer and creator.
          </p>
        </div>

        {/* Grid of LinkedIn posts */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4 p-10 justify-items-center">
          {Array.from({ length: 6 }).map((_, idx) => (
            <a
              key={idx}
              href="https://www.linkedin.com/in/armaan1000/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-[120px] sm:w-[150px] aspect-square overflow-hidden rounded-lg group"
            >
              <img
                src={`/images/linkedin${idx + 1}.jpg`}
                alt={`LinkedIn post ${idx + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:shadow-[0_0_25px_#8B4513] group-hover:brightness-110"
              />
            </a>
          ))}
        </div>
      </section>

      {/* GITHUB SECTION */}
      <section className="min-h-[50vh] flex flex-col md:flex-row items-center justify-center bg-[#3F0E00] md:flex-row-reverse">
        {/* Text */}
        <div className="flex-1 p-10 text-left flex flex-col justify-start">
          <h2
            className="bbh-sans-hegarty text-6xl sm:text-8xl font-bold mb-6 cursor-pointer"
            style={{
              color: hoveredGitHubTitle ? "#ffb366" : "#ffffff",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={() => setHoveredGitHubTitle(true)}
            onMouseLeave={() => setHoveredGitHubTitle(false)}
          >
            GitHub
          </h2>
          <p
            className="oswald-body text-lg sm:text-xl leading-relaxed whitespace-pre-line cursor-pointer"
            style={{
              color: hoveredGitHubText ? "#ffb366" : "#ffffff",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={() => setHoveredGitHubText(true)}
            onMouseLeave={() => setHoveredGitHubText(false)}
          >
            Explore my open-source projects, collaborations, and ongoing experiments in web development and AI on GitHub. It's where I build, learn, and share code that matters.
          </p>
          <a
            href="https://github.com/armaan1432"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 text-[#FFD5A0] text-2xl font-semibold underline hover:text-[#ffb366] transition"
          >
            Visit my GitHub →
          </a>
        </div>

        {/* GitHub image */}
        <div className="flex-1 flex justify-center items-center group">
          <div className="relative w-[25vw] max-w-[300px] aspect-[9/16] overflow-hidden rounded-lg flex items-center justify-center my-auto">
            <img
              src="/images/aboutsection5.jpg"
              alt="GitHub"
              className="absolute inset-0 w-full h-full object-cover transform transition duration-500 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_40px_#8B4513] group-hover:brightness-110"
            />
          </div>
        </div>
      </section>
    </main>
  );
}