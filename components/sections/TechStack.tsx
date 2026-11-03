import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { sections, techStack } from "@/config/site";

export function TechStack({ className = "" }: { className?: string }) {
  return (
    <section className={`panel flex flex-col p-5 sm:p-6 ${className}`}>
      <SectionTitle className="mb-4">{sections.techStack}</SectionTitle>
      <div className="grid flex-1 grid-cols-3 content-center gap-3 sm:grid-cols-6">
        {techStack.map((tech) => (
          <div
            key={tech.name}
            title={tech.name}
            className="glass group flex flex-col items-center gap-2 rounded-2xl p-3 transition hover:bg-white/20"
          >
            <span className="text-purple-100 transition group-hover:scale-110">
              <Icon name={tech.icon} className="h-8 w-8" />
            </span>
            <span className="text-center text-[10px] font-semibold leading-tight text-purple-200/80">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
