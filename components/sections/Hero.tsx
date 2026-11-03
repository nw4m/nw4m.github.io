import Image from "next/image";
import { assets, profile, sections, stats } from "@/config/site";

export function Hero({ className = "" }: { className?: string }) {
  return (
    <section className={`panel relative flex flex-col overflow-hidden p-5 sm:p-7 ${className}`}>
      <div className="pointer-events-none absolute -right-6 bottom-0 hidden h-[95%] w-[46%] sm:block">
        <div className="relative h-full w-full animate-floaty">
          <Image
            src={assets.avatar}
            alt={profile.name}
            fill
            priority
            className="object-contain object-bottom drop-shadow-[0_10px_40px_rgba(120,40,180,0.55)]"
          />
        </div>
      </div>

      <div className="relative z-10 sm:max-w-[58%]">
        <div className="flex items-start gap-3">
          <div>
            <h2 className="font-garesin text-4xl font-normal tracking-wide text-white drop-shadow-[0_2px_10px_rgba(140,40,200,0.7)] sm:text-5xl">
              {profile.name.toUpperCase()}
            </h2>
            <p className="font-garesin text-xl font-normal tracking-wide text-purple-200/80 sm:text-2xl">
              {profile.title}
            </p>
          </div>
        </div>

        <div className="relative mx-auto my-4 h-56 w-full sm:hidden">
          <Image src={assets.avatar} alt={profile.name} fill className="object-contain" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="grid w-full grid-cols-4 gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-xl px-1.5 py-2 text-center overflow-hidden">
                <p className="text-[7px] uppercase tracking-wider text-purple-200/70 truncate">{stat.label}</p>
                <p className="text-[11px] font-bold text-white leading-tight sm:text-xs">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mt-6 text-lg font-bold text-white sm:text-xl">{sections.about}</h3>
        <p className="mt-2 pb-2 text-[12px] leading-relaxed text-purple-50/85 sm:text-[13px]">
          {profile.about}
        </p>
      </div>
    </section>
  );
}
