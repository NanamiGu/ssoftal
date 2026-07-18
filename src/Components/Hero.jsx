import img from "../assets/Hero2.webp"
import CounterCard from "./CounterCard"
import { useTranslation } from "react-i18next"

function Hero() {
  const { t, i18n } = useTranslation("home")
  const isRTL = typeof i18n?.dir === "function" ? i18n.dir() === "rtl" : /^ar/.test(i18n?.language)

    const stats = [
      { label: t("hero.stats.years"), target: 16, suffix: "+" },
      { label: t("hero.stats.organizations"), target: 410, suffix: "+" },
      { label: t("hero.stats.gestcomClients"), target: 300, suffix: "+" },
      { label: t("hero.stats.educationalInstitutions"), target: 110, suffix: "+" },
    ]

    return (
        <>
        <section
        dir={isRTL ? "rtl" : "ltr"}
          id="home"
          className="relative h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat pt-7"
          style={{ backgroundImage: `url(${img})` }}
        >
  
          <div className="absolute inset-0 bg-slate-950/70" />

          <div className="relative z-10 flex items-center px-8 py-6 md:px-12 md:py-10 lg:px-16 lg:py-12">
            <div className={`max-w-2xl text-center ${isRTL ? 'sm:text-right' : 'sm:text-left'}`}>
              <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-5xl">
                {t("hero.title")}
              </h2>

              <p className="mt-5 text-gray-200 md:mt-6 md:text-lg">
                {t("hero.description")}
              </p>

              <div className="mt-4  md:mt-7">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-700 focus:ring-2 focus:ring-yellow-400 focus:outline-hidden sm:w-auto"
                >
                 {t("cta.bookDemo")}
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 mb-24 w-full px-4 pb-2 sm:mt-0 sm:px-8 lg: lg:bottom-6 lg:left-1/2 lg:max-w-6xl lg:-translate-x-1/2 lg:px-0 lg:pb-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {stats.map((stat) => (
                <CounterCard
                  key={stat.label}
                  label={stat.label}
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={2200}
                
                />
              ))}
            </div>
          </div>
        </section>
        </>
    )
    
}
export default Hero