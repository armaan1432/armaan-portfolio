import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import VinylRecord from "../components/VinylRecord"; // 🎧 3D vinyl
import ReelGrid from "../components/Reel"; // 🎞 3D film reels
import Laptop from "../components/Laptop"; // 💻 3D laptop
import Pen from "../components/Pen"; // ✒️ 3D pen

// Hero videos
const heroVideos = ["/videos/h1.mp4", "/videos/h2.mp4", "/videos/h3.mp4"];

// Sections data
const sections = [
  {
    title: "About Me",
    text: `I am Armaan Shukla, a positive and adaptable professional with a strong foundation in Python programming, web development, and problem-solving. I specialize in full-stack development, object-oriented programming, and data manipulation using libraries such as Pandas and NumPy, delivering efficient and impactful solutions.

I hold a Bachelor's degree in Computer Science and Artificial Intelligence from Pranveer Singh Institute of Technology and have experience building responsive and scalable web applications. I am available for freelance website development and also offer freelance content writing services.

Beyond technology, I am passionate about creativity and self-expression, including producing hip-hop and rap music. My communication and leadership skills have been strengthened through roles such as the Spokesperson for the English Club at PSIT and volunteering for social media management at GDSC.    

I continuously explore emerging technologies and innovative solutions, blending creativity and technical expertise to deliver meaningful results.

Email: armaanshuklawork@gmail.com`,
    img: "/images/section1.jpg",
    link: "/aboutme",
  },
  {
    title: "Website Development",
    text: `I specialize in developing fully functional, responsive, and visually engaging portfolio and e-commerce websites, combining creativity with technical expertise to deliver seamless user experiences.

Portfolio Websites
My portfolio websites are designed to showcase brands, businesses, or personal projects with a focus on aesthetics, intuitive navigation, and responsiveness across all devices. Typical features include dynamic content sections for easy updates, visually appealing layouts, performance optimization, and scalability to support future growth. These websites effectively communicate the client's identity and story while providing a smooth and engaging user experience.

E-Commerce Websites
I develop robust and scalable e-commerce platforms that prioritize usability, security, and visual appeal. Core functionalities include product browsing and filtering, secure checkout systems, responsive layouts for mobile and desktop, catalog management, and performance optimization. These websites are crafted to provide a seamless shopping experience, enhance customer engagement, and support business growth.`,
    img: "/images/section2.jpg",
    link: "/website-development",
  },
  {
    title: "Content Writing",
    text: `I offer freelance content writing services with expertise in crafting technical, non-technical, and creative content that informs, engages, and inspires. My writing is guided by clarity, creativity, and purpose — tailored to meet the needs of diverse audiences and industries.

Technical & Non-Technical Writing
I produce well-researched and structured content across multiple domains, including technology, programming, artificial intelligence, and digital innovation. Alongside technical topics, I also create non-technical content for lifestyle, branding, marketing, and web platforms — ensuring each piece aligns with the client's tone, style, and objectives.

Creative Writing
With a deep passion for storytelling and expression, I specialize in creative writing such as poetry, narratives, and conceptual content for branding or campaigns. My creative flair was recognized when I secured 1st place in a Poetry Writing competition at IIT BHU, reflecting my ability to blend imagination, emotion, and language into meaningful and impactful work.`,
    img: "/images/section3.jpg",
    link: "/content-writing",
  },
  {
    title: "Hip Hop Tracks",
    text: `Alongside my work in technology and content creation, I am deeply passionate about hip-hop and rap music as a vocalist and lyricist. My music focuses on storytelling, rhythm, and emotion — expressing real experiences and perspectives through authentic lyrical delivery.

Independent Music Projects
I have a total of 10 tracks live across major streaming platforms including Spotify, YouTube Music, and Apple Music. These include:

5 tracks from my debut project "Gamcha Culture," which captures raw emotion, cultural identity, and creative independence.

2 tracks from "All You," exploring introspection and personal evolution through rhythmic flow and lyrical depth.

3 tracks from "Moksha," an EP by Aviral Dwivedi, where I am featured as a vocalist and collaborator, contributing verses centered on liberation, reflection, and artistic growth.

For Music related and Collaboration Queries Contact on Instagram @rampagemusic_ or you can send dm at my personal account as well @armaan_shukla1o1`,
    img: "/images/section4.jpg",
    link: "/music-and-rap",
  },
];

export default function LandingPage() {
  const [idx, setIdx] = useState(0);
  const [hoveredTitle, setHoveredTitle] = useState(null);
  const [hoveredText, setHoveredText] = useState(null);
  const videoRef = useRef(null);

  const goNext = () => setIdx((i) => (i + 1) % heroVideos.length);
  const goPrev = () => setIdx((i) => (i - 1 + heroVideos.length) % heroVideos.length);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [idx]);

  return (
    <main className="w-full h-full overflow-x-hidden bg-[#662700]">
      {/* HERO SECTION */}
      <section id="hero" className="relative w-full min-h-screen overflow-hidden">
        <video
          ref={videoRef}
          src={heroVideos[idx]}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          onEnded={goNext}
        />

        {/* Overlay navigation */}
        <div className="absolute inset-0 flex items-center justify-between px-6 sm:px-8 bg-black/20">
          <button
            onClick={goPrev}
            className="text-white text-4xl sm:text-6xl font-bold hover:scale-110 transition-transform duration-200"
            aria-label="Previous video"
          >
            ←
          </button>
          <button
            onClick={goNext}
            className="text-white text-4xl sm:text-6xl font-bold hover:scale-110 transition-transform duration-200"
            aria-label="Next video"
          >
            →
          </button>
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 sm:bottom-8 w-full flex justify-center gap-2">
          {heroVideos.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                i === idx ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* SECTIONS */}
      {sections.map((sec, i) => (
        <section
          key={i}
          className={`min-h-screen flex flex-col-reverse md:flex-row items-center justify-center p-6 sm:p-10 relative ${
            i % 2 === 0 ? "bg-[#662700]" : "bg-[#3F0E00] md:flex-row-reverse"
          }`}
        >
          {/* Text Content */}
          <div className="flex-1 w-full flex flex-col justify-center text-center md:text-left relative md:p-6 lg:p-10">
            <h2
              className="bbh-sans-hegarty text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 flex justify-center md:justify-start items-center gap-4 cursor-pointer flex-wrap"
              style={{
                color: hoveredTitle === i ? "#ffb366" : "#ffffff",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={() => setHoveredTitle(i)}
              onMouseLeave={() => setHoveredTitle(null)}
            >
              {sec.title}

              {sec.title === "Website Development" && (
                <Laptop width={120} height={120} />
              )}
              {sec.title === "Hip Hop Tracks" && <VinylRecord />}
              {sec.title === "Content Writing" && <Pen />}
            </h2>

            <p
              className="oswald-body text-base sm:text-lg lg:text-xl leading-relaxed mt-2 md:mt-4 whitespace-pre-line cursor-pointer"
              style={{
                color: hoveredText === i ? "#ffb366" : "#ffffff",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={() => setHoveredText(i)}
              onMouseLeave={() => setHoveredText(null)}
            >
              {sec.text}
            </p>

            {sec.title === "About Me" && (
              <div className="absolute top-0 right-2 md:-right-[220px] w-[120px] h-[80px] sm:w-[160px] sm:h-[100px] md:w-[200px] md:h-[120px] hidden md:block">
                <ReelGrid />
              </div>
            )}
          </div>

          {/* Image */}
          <Link
            to={sec.link}
            className="flex-1 w-full flex justify-center items-center group my-6 md:my-0"
          >
            <div className="relative w-[70vw] sm:w-[50vw] md:w-[25vw] max-w-[320px] aspect-[9/16] overflow-hidden rounded-lg flex items-center justify-center">
              <img
                src={sec.img}
                alt={sec.title}
                className="absolute inset-0 w-full h-full object-cover transform transition duration-500 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_40px_#8B4513] group-hover:brightness-110"
              />
            </div>
          </Link>
        </section>
      ))}
    </main>
  );
}
