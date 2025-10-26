import React, { useState } from "react";

export default function ContentWriting() {
  const [hoveredTitle, setHoveredTitle] = useState(null);
  const [hoveredText, setHoveredText] = useState(null);

  const sections = [
    {
      title: "Creative Writing",
      text: `Creative writing is where imagination meets expression. 
I craft poetry, prose, and conceptual brand stories that connect emotionally while maintaining linguistic elegance. 
Each piece blends rhythm, tone, and intent — transforming ideas into experiences.`,
      img: "/images/content_creative.jpg", // place in public/images/
      link: "https://en.wikipedia.org/wiki/Creative_writing",
    },
    {
      title: "Technical Writing",
      text: `Technical writing combines precision and clarity. 
I specialize in creating documentation, tutorials, and explanatory content 
for technologies, frameworks, and AI systems — making complex topics accessible and engaging.`,
      img: "/images/content_technical.jpg", // place in public/images/
      link: "https://en.wikipedia.org/wiki/Technical_writing",
    },
  ];

  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-[#662700]">
      {sections.map((sec, i) => (
        <section
          key={i}
          className={`min-h-screen flex flex-col md:flex-row items-center justify-center p-0 relative ${
            i % 2 === 0 ? "bg-[#662700]" : "bg-[#3F0E00] md:flex-row-reverse"
          }`}
        >
          {/* Text */}
          <div className="flex-1 p-10 flex flex-col justify-center relative">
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
              className="oswald-body text-lg sm:text-xl leading-relaxed mt-2 md:mt-4 whitespace-pre-line cursor-pointer"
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

          {/* Image */}
          <a
            href={sec.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex justify-center items-center group"
          >
            <div className="relative w-[25vw] max-w-[300px] aspect-[9/16] overflow-hidden rounded-lg flex items-center justify-center my-auto">
              <img
                src={sec.img}
                alt={sec.title}
                className="absolute inset-0 w-full h-full object-cover transform transition duration-500 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_40px_#8B4513] group-hover:brightness-110"
              />
            </div>
          </a>
        </section>
      ))}
    </main>
  );
}
