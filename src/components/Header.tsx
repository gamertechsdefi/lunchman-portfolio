import Link from "next/link";

export default function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-4 md:px-12 bg-black text-white">
            {/* Logo Placeholder */}
            <div className="flex items-center">
               <h1 className="font-bold text-md md:text-xl">LunchmanCreates</h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                <Link href="#about" className="hover:text-white transition-colors">
                    About Me
                </Link>
                <Link href="#portfolio" className="hover:text-white transition-colors">
                    Portfolio
                </Link>
                <Link href="#testimonials" className="hover:text-white transition-colors">
                    Testimonials
                </Link>
                <Link href="#experience" className="hover:text-white transition-colors">
                    Experience
                </Link>
            </nav>

            {/* CTA Button */}
            <Link
                href="#contact"
                className="flex items-center gap-1 text-sm font-medium text-white border-b border-gray-300 pb-0.5 hover:border-black transition-colors"
            >
                Book A Call
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M7 17L17 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M7 7H17V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </Link>
        </header>
    );
}
