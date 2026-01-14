"use client";

import Link from "next/link";
import { useRef } from "react";

const works = [
    {
        id: 1,
        title: "Highway Run ",
        client: "Morph L2",
        image: "/videos/work1.MOV",
        tags: ["videos", "contents"],
        link: "#"
    },
    {
        id: 2,
        title: "PeniWallet Review",
        client: "SMCDAO",
        image: "/videos/work2.MP4",
        tags: ["peniwallet", "smcdao", "wikicat"],
        link: "#"
    },
    {
        id: 3,
        title: "SONIC Blockchain Review",
        client: "Sonic",
        image: "/videos/work3.MP4",
        tags: ["sonic", "blockchain"],
        link: "#"
    },
    {
        id: 4,
        title: "How to donate on SMCDAO",
        client: "SMCDAO",
        image: "/videos/work4.MOV",
        tags: ["review", "smcdao", "wikicat"],
        link: "#"
    },

];

const WorkCard = ({ work }: { work: typeof works[0] }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.play().catch(e => console.log('Video play failed:', e));
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <div
            className="group cursor-pointer min-w-[85vw] md:min-w-[400px] snap-center"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Image Container */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl mb-6 bg-gray-200">
                {/* Video Element */}
                <video
                    ref={videoRef}
                    src={work.image}
                    className="absolute inset-0 w-full h-full object-cover"
                    loop
                    playsInline
                />

                {/* Overlay with Arrow (Hidden by default, shown on hover/group-hover) */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20 pointer-events-none">
                    <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </div>
                </div>

                {/* Tags inside image - Bottom Left/Right */}
                <div className="absolute bottom-6 left-6 z-10 flex gap-2 pointer-events-none">
                    {work.tags.map(tag => (
                        <span key={tag} className="text-white/90 text-sm font-medium">{tag}</span>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="flex items-center gap-3">
                <h3 className="text-xl text-[#1A1A1A]">{work.title}</h3>
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-1">For <span className="text-black font-bold text-sm tracking-tight">■ {work.client}</span></span>
            </div>
        </div>
    );
};

export default function LatestWorks() {
    return (
        <section className="w-full bg-[#F9F9F9] px-6 py-24 lg:px-24">
            {/* Header */}
            <div className="flex flex-col items-center mb-16 lg:mb-24">
                <div className="bg-white px-4 py-1.5 rounded-full shadow-sm mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1A1A1A] rounded-full"></div>
                    <span className="text-sm font-medium text-[#1A1A1A]">Portfolio</span>
                </div>
                <h2 className="text-5xl lg:text-7xl text-[#1A1A1A] tracking-tight text-center">
                    Featured Works
                </h2>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory px-6 lg:px-24 -mx-6 lg:-mx-24 scrollbar-hide">
                {works.map((work) => (
                    <WorkCard key={work.id} work={work} />
                ))}
            </div>

            {/* Footer Link */}
            <div className="flex justify-center mt-24">
                <Link href="/works" className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors group">
                    <span>Check out More</span>
                    <span className="text-black font-medium group-hover:underline flex items-center gap-1">
                        View More
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </span>
                </Link>
            </div>
        </section>
    );
}
