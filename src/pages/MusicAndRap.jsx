import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    title: "About My Music",
    text: `I produce all types of rap — old school, new school, trap beats, drill beats, boom bap, introspective deep-thinking songs, divine Hindu god praising rap, street life stories, love songs, and pure gloomy emotional tracks. My music focuses on storytelling, rhythm, and genuine emotion to connect with listeners on all levels.`,
    img: "/images/aboutmymusic.jpg",
  },
  {
    title: "Tracks & Cover Art",
    text: `Here are some of my independent music projects. Click on each cover to listen to the track live on streaming platforms.`,
    tracks: [
      {
        title: "Gamcha Culture",
        desc: "5 tracks capturing raw emotion, cultural identity, and creative independence.",
        link: "https://open.spotify.com/artist/2qHtYwVy4S1nYJTrpINr4G",
        img: "/images/ca1.jpg",
      },
      {
        title: "All You",
        desc: "2 tracks exploring introspection and personal evolution through rhythmic flow.",
        link: "https://open.spotify.com/artist/2qHtYwVy4S1nYJTrpINr4G",
        img: "/images/ca2.jpg",
      },
      {
        title: "Moksha",
        desc: "3 tracks from Aviral Dwivedi EP, where I am featured as a vocalist and collaborator.",
        link: "https://open.spotify.com/artist/2qHtYwVy4S1nYJTrpINr4G",
        img: "/images/ca3.jpg",
      },
    ],
  },
];

export default function MusicAndRap() {
  return (
    <main className="w-full min-h-screen text-white oswald-body">
      {sections.map((sec, i) => (
        <section
          key={i}
          className={`h-screen flex flex-col md:flex-row items-center justify-center p-10 ${
            i % 2 === 0 ? "bg-[#662700]" : "bg-[#3F0E00] md:flex-row-reverse"
          }`}
        >
          {/* Text content */}
          <div className="flex-1 md:px-10 mb-8 md:mb-0">
            <h2 className="bbh-sans-hegarty text-5xl md:text-6xl font-bold mb-6">
              {sec.title}
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed text-[#f7e8dc] whitespace-pre-line">
              {sec.text}
            </p>
          </div>

          {/* Image or Tracks */}
          <div className="flex-1 flex justify-center items-center gap-6 flex-wrap">
            {sec.tracks
              ? sec.tracks.map((m, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className="bg-white/10 rounded-2xl overflow-hidden shadow-lg border border-[#FFD5A0]/20 hover:shadow-[0_0_40px_#8B4513] transition-all cursor-pointer w-[200px]"
                  >
                    <div className="relative w-full h-48">
                      <img
                        src={m.img}
                        alt={m.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="text-xl font-semibold mb-2 text-[#FFD5A0] bbh-sans-hegarty">
                        {m.title}
                      </h3>
                      <p className="text-[#f7e8dc] text-sm mb-2">{m.desc}</p>
                      <a
                        href={m.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#FFD5A0] text-[#3F0E00] py-1 px-4 rounded-xl font-semibold hover:bg-[#ffb366] transition-all text-sm"
                      >
                        Listen
                      </a>
                    </div>
                  </motion.div>
                ))
              : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="relative w-[300px] h-[300px] rounded-lg overflow-hidden shadow-lg"
                >
                  <img
                    src={sec.img}
                    alt={sec.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
          </div>
        </section>
      ))}
    </main>
  );
}
