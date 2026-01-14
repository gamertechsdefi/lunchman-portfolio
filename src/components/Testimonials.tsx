import Image from "next/image";

const testimonials = [
    {
        id: 1,
        quote: "@lunchman pulls up to The Deep Dive to talk storytelling, creativity, and how he's made a name for himself as one of the Morph's standout Creators.",
        author: "Kyle",
        role: "Marketing Director, Morph Network"
    },
    {
        id: 2,
        quote: "Hey Lunchman, sorry to see you go, seriously. I really appreciate everything you did for the community and really felt you were a core contributor during our community marketing era. While we have tried to really focus on the positives of the deal with the BGB ecosystem, it has certainly been a challenge in many ways for our team and has led to a lot of change in terms of what we're focused on, how we work, who our audience is, etc.  I know that the creator program was affected by this in a big way and I'm sorry you and some of the other members of your squad were downstream of that, please don't consider it a reflection on your work or our level of appreciation of it, it's just the way things fall sometimes. Best of luck out there in the crypto-verse and I'm sure we'll cross paths and collaborate again soon, take it easy man",
        author: "Goltra",
        role: "CEO, Morph Network"
    },
    {
        id: 3,
        quote: "Lunchman is one of the best Creators the web3 space have seen. He supports, pushed and built with us from the beginning till where we are, and he's still supporting. Big ups to him",
        author: "Dpatient Bull",
        role: "Founder, Phoenix Token"
    },
    {
        id: 3,
        quote: "He's a very great, smart and hard working man. He's been a constant support to me and the team. He's been a constant support to me and the team. He's been a constant support to me and the team. He has always under promised and over mightly delivered",
        author: "Gamer",
        role: "Co Founder, Phoenix Token & Founder of GenioBud"
    },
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
