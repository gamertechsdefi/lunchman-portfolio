import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import LatestWorks from "@/components/LatestWorks";
import Testimonials from "@/components/Testimonials";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <section className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F9F9F9] overflow-hidden font-geist-sans text-[#1A1A1A]">
          {/* Left Section */}
          <div className="w-full lg:w-1/2 h-full min-h-[50vh] flex flex-col justify-center px-6 lg:px-24 relative z-10 py-12 lg:py-0">
            {/* Stats */}
            {/* <div className="flex gap-12 mb-12 lg:mb-32 -ml-2">
            <div>
              <div className="text-xl lg:text-2xl font-light text-[#1A1A1A]">+200</div>
              <div className="text-xs text-gray-500 mt-1">Project completed</div>
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-light text-[#1A1A1A]">+50</div>
              <div className="text-xs text-gray-500 mt-1">Startup raised</div>
            </div>
          </div> */}

            {/* Main Title */}
            <div className="relative">
              <h1 className="text-[6rem] text-green-600 lg:text-[12rem] leading-none font-normal tracking-tighter -ml-2">
                Hello
              </h1>
              <p className="text- text-gray-600 mt-4 tracking-wide">
                — It's LunchmanCreates
              </p>
            </div>

            {/* Scroll Indicator */}
            <div className="hidden lg:flex absolute bottom-12 left-24 text-sm text-gray-500 items-center gap-2 cursor-pointer hover:text-black transition-colors">
              Scroll down <span className="text-lg">↓</span>
            </div>
          </div>

          {/* Right Section - Image */}
          <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative">
            <Image
              src="/images/pfp.jpg"
              alt="Portrait of D.Nova"
              fill
              className="object-cover object-center grayscale hover:grayscale-0 "
              priority
            />
          </div>
        </section>

        <section className="min-h-screen w-full bg-[#F9F9F9] px-6 py-12 lg:px-24 lg:py-24 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column - Text & Arrow */}
            <div className="col-span-1 lg:col-span-4 flex flex-col justify-between relative">
              <div>
                <h2 className="text-4xl lg:text-6xl font-medium tracking-tight text-[#1A1A1A] mb-8">About Me</h2>
                <p className="text-gray-500 leading-relaxed text-base lg:text-lg max-w-md">
                  I'm Esiobu David (Lunchman), avideo creator who evolved frommaking skits on Instagram (2018) to
                  exploring web3 and tech (2020). Now, with over 5.7korganic followers on X I craftengaging web3
                  video content,merging creativity andinnovation. Let's explore theintersection of tech, art,
                  andimagination together!
                </p>
              </div>

              {/* Decorative Arrow */}
              <div className="hidden lg:block mt-24 ml-12 opacity-10">
                <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 180 C 50 100, 100 50, 180 20 M 180 20 L 140 20 M 180 20 L 180 60" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Center Column - Card */}
            <div className="col-span-1 lg:col-span-4">
              <div className="bg-white p-6 lg:p-8 pb-0 rounded-3xl h-full flex flex-col shadow-sm">
                {/* Globe Icon */}
                <div className="mb-8 lg:mb-12">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                  </div>
                </div>

                <div className="flex flex-col mb-8">
                  <div className="text-5xl lg:text-7xl font-medium text-[#1A1A1A] mb-4">120%</div>
                  <p className="text-gray-500 leading-relaxed">
                    Maximizing reaches for projects through story telling
                  </p>
                  <div className="flex gap-8 mt-4">
                    <h1 className="flex flex-col">
                      <span>260k+</span>
                      <span>Views</span>
                    </h1>
                    <h1 className="flex flex-col">
                      <span>1k+</span>
                      <span>likes</span>
                    </h1>
                    <h1 className="flex flex-col">
                      <span>102</span>
                      <span>Reposts</span>
                    </h1>
                  </div>
                  <Link href="/about" className="mt-4 text-white font-bold bg-green-600 px-8 py-4 rounded-xl hover:underline">See full details</Link>
                </div>

                {/* Placeholder Image in Card */}
                <div className="mt-auto h-64 w-full bg-gray-200 rounded-t-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                    Image Holder
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Small Image & List */}
            <div className="col-span-1 lg:col-span-4 flex flex-col gap-12 lg:gap-16 pt-0 lg:pt-8">
              {/* Top Image Placeholder */}
              <div className="hidden lg:block w-full aspect-[4/3] bg-gray-200 rounded-2xl relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                  Headshot Holder
                </div>
                {/* Arrow Button Overlay */}
                <div className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2">
                  <div className="bg-white hover:bg-black hover:text-white transition-colors cursor-pointer w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Bullet Points */}
              <div className="space-y-8">
                {[
                  "With 4+ years of experience, I specialize in creating intuitive, user-focused designs that solve real-world problems and deliver seamless digital experiences.",
                  "I thrive on working closely with clients, blending creativity with strategy to bring their vision to life through thoughtful, impactful design solutions."
                ].map((text, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 min-w-[32px] h-[32px] bg-[#2A2A2A] rounded-full flex items-center justify-center text-white">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 leading-relaxed text-sm">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <LatestWorks />
        </section>

        <Testimonials />
        <Experience />
        <Footer />
      </main>
    </div>
  );
}
