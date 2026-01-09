import Image from "next/image";

const testimonials = [
    {
        id: 1,
        quote: "Working with this team was an absolute game-changer for our brand. The attention to detail and creative direction exceeded our expectations.",
        author: "Sarah Jenkins",
        role: "Marketing Director, TechFlow"
    },
    {
        id: 2,
        quote: "The visual language they developed for us perfectly captured our essence. It's rare to find such a perfect balance of aesthetics and functionality.",
        author: "David Chen",
        role: "Founder, Zenith"
    },
    {
        id: 3,
        quote: "Incredible workflow and communication. They transformed our vague ideas into a cohesive, stunning digital presence.",
        author: "Elena Rodriguez",
        role: "Product Lead, Aether"
    }
];

export default function Testimonials() {
    return (
        <section className="w-full bg-white px-6 py-24 lg:px-24">
            {/* Header */}
            <div className="flex flex-col items-center mb-16 lg:mb-24">
                <div className="bg-[#F9F9F9] px-4 py-1.5 rounded-full shadow-sm mb-6 flex items-center gap-2 border border-gray-100">
                    <div className="w-2 h-2 bg-[#E94E1B] rounded-full"></div>
                    <span className="text-sm font-medium text-[#1A1A1A]">Testimonials</span>
                </div>
                <h2 className="text-5xl lg:text-7xl text-[#1A1A1A] tracking-tight text-center max-w-4xl mx-auto">
                    Client Feedback
                </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="group p-8 rounded-2xl bg-[#F9F9F9] hover:bg-neutral-50 transition-colors duration-300 relative flex flex-col justify-between h-full">

                        {/* Quote Icon */}
                        <div className="mb-6 opacity-20">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-[#1A1A1A]">
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V3H19.017C20.6739 3 22.017 4.34315 22.017 6V15C22.017 16.6569 20.6739 18 19.017 18H16.017V21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 7.55228 5.0166 7V3H10.0166C11.6735 3 13.0166 4.34315 13.0166 6V15C13.0166 16.6569 11.6735 18 10.0166 18H7.0166V21H5.0166Z" />
                            </svg>
                        </div>

                        <p className="text-xl leading-relaxed text-[#1A1A1A] font-medium mb-8">
                            &quot;{testimonial.quote}&quot;
                        </p>

                        <div className="flex items-center gap-4 mt-auto">
                            <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0"></div>
                            <div>
                                <h4 className="text-[#1A1A1A] font-semibold">{testimonial.author}</h4>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
