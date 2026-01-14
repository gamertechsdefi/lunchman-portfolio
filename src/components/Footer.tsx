import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#111111] text-white py-16 lg:py-24 relative overflow-hidden">
            {/* Subtle decorative background lines */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5"></div>
                <div className="absolute bottom-0 right-0 w-[1px] h-full bg-white/5 right-1/4 hidden lg:block"></div>
                <div className="absolute top-0 left-0 w-[1px] h-full bg-white/5 left-1/4 hidden lg:block"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-24 flex flex-col lg:flex-row justify-between items-center relative z-10 gap-12 lg:gap-0">

                {/* Navigation Pills */}
                <nav className="flex flex-wrap justify-center items-center gap-2">
                    <Link href="/" className="px-6 py-2.5 bg-[#1F1F1F] rounded-full text-sm font-medium text-white transition-colors border border-white/5">
                        Home
                    </Link>
                    {["About Me", "Portfolio", "Testimonials", "Experience"].map((item) => (
                        <Link
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            key={item}
                            className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                {/* Email */}
                <a href="mailto:hello@lunchman.com" className="text-3xl lg:text-5xl tracking-tight text-white hover:text-gray-300 transition-colors font-light">
                    lunchmancreates@gmail.com
                </a>

            </div>
        </footer>
    );
}
