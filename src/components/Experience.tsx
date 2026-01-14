import Image from "next/image";

const experiences = [
    {
        role: "Video Creator / Space Host / Content Creator",
        period: "2022 - Present",
        company: "SMCDAO"
    },
    {
        role: "Ambassador & Commubity Lead",
        period: "Q3 2024 - Dec. 9, 2025",
        company: "Morph Network"
    },
    {
        role: "Video Creator & KOL",
        period: "Q4 2024 - March 2025",
        company: "Mint Blockchain"
    },
    {
        role: "Content Creator & KOL",
        period: "August 2024 - August 2025",
        company: "PuffVerse"
    },
    {
        role: "Space Host & Video Content Creator",
        period: "August 2024 - January 2025",
        company: "WolfSwap"
    }
];

export default function Experience() {
    return (
        <section className="w-full bg-gray-300 min-h-screen">
            <div className="flex flex-col lg:flex-row h-full">
                {/* Left Side - Image Placeholder */}
                <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-auto bg-gray-200 relative overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium z-10">
                       <Image src="/images/lunchy-image.jpg" alt="luncy image" width={50} height={50} className="w-full h-auto object-contain"/>
                    </div>
                    {/* Decorative pattern or overlay to match the "raw" feel if needed, but keeping it simple as requested */}
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>

                {/* Right Side - Content */}
                <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
                    <h2 className="text-5xl lg:text-7xl font-serif text-[#1A1A1A] mb-16 tracking-tight">
                        Experience
                    </h2>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className="flex flex-col gap-2">
                                <h3 className="text-sm font-bold tracking-widest text-[#1A1A1A] uppercase">
                                    {exp.role}
                                </h3>
                                <p className="text-[#1A1A1A] text-lg font-light leading-relaxed">
                                    {exp.period}
                                    {exp.company && (
                                        <span className="block mt-1 opacity-90">{exp.company}</span>
                                    )}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
