import img from "../assets/Hero2.webp"
import CounterCard from "./CounterCard"

const stats = [
  { label: "Years", target: 16, suffix: "+" },
  { label: "Organizations", target: 410, suffix: "+" },
  { label: "GestCom Clients", target: 300, suffix: "+" },
  { label: "Educational Institutions", target: 110, suffix: "+" },
]

function Hero() {
    return (
        <>
        <section
          id="home"
          className="relative min-h-[88vh] overflow-hidden bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${img})`, backgroundPosition: "72% center" }}
        >
          <div className="absolute inset-0 bg-slate-950/70" />

          <div className="relative z-10 flex min-h-[82vh] items-center px-8 py-6 md:px-12 md:py-10 lg:px-16 lg:py-12">
            <div className="max-w-2xl px-8 py-3 text-center sm:text-left md:px-10 md:py-5">
              <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-5xl">
                Reliable Software Solutions for Smarter Business Management
              </h2>

              <p className="mt-5 text-gray-200 md:mt-6 md:text-lg">
                SOFTEL helps businesses and educational institutions automate operations, improve visibility, and make faster decisions through reliable management software.
              </p>

              <div className="mt-6 md:mt-7">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-700 focus:ring-2 focus:ring-yellow-400 focus:outline-hidden sm:w-auto"
                >
                 Book a Demo
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-0 w-full px-4 pb-2 sm:px-8 lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:max-w-6xl lg:-translate-x-1/2 lg:px-0 lg:pb-0">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
              {stats.map((stat) => (
                <CounterCard
                  key={stat.label}
                  label={stat.label}
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={2200}
                  className="bg-slate-950/65"
                />
              ))}
            </div>
          </div>
        </section>
        </>
    )
    
}
export default Hero