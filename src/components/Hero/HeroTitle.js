import Image from "next/image";

export default function HeroTitle() {
  return (
    <div className="text-center pt-6 sm:pt-0">
      <h1
        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-1 sm:mb-2 font-sans animate__animated animate__fadeInLeftSoft"
        style={{
          animationDelay: "0s",
          animationDuration: "1s",
          animationTimingFunction: "ease",
        }}
      >
        Événements sur-mesure
      </h1>
      <div className="inline-block max-w-full">
        <h2
          className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#df986c] font-sans animate__animated animate__fadeInRightSoft text-center"
          style={{
            animationDelay: "0.35s",
            animationDuration: "1s",
            animationTimingFunction: "ease",
          }}
        >
          Séminaire · Convention · Voyage
        </h2>
        <div
          className="mt-4 mb-8 sm:mb-12 flex items-center justify-end gap-2 sm:gap-4 animate__animated animate__fadeInUp text-right"
          style={{
            animationDelay: "0.7s",
            animationDuration: "1s",
            animationTimingFunction: "ease",
          }}
        >
          <p className="text-sm sm:text-base lg:text-xl text-white">
            votre expérience{" "}
            <span className="font-display italic">inoubliable</span>
            <br />
            commence ici
          </p>
          <Image
            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 shrink-0"
            src="/images/arrow-right.png"
            alt="arrow-right"
            width={24}
            height={24}
          />
        </div>
      </div>
    </div>
  );
}
