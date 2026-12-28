import { FileText, MessageCircle, PenTool, PhoneCall, Rocket } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { PROCESS } from "@/config/home";
import { iconTone } from "@/config/tones";

// Section 6 — "How we work": five real steps in order (config/home.ts). Two
// cards, then three; the launch step is the solid orange one. Numbered because
// the order matters to the client.
const ICONS = [PhoneCall, FileText, PenTool, Rocket, MessageCircle];
const LAUNCH = 3;

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="process-title"
          title="From first call to launch"
          intro="Five clear steps, one fixed price, and you always know what happens next."
        />
        <ol className="grid gap-3 md:grid-cols-6 lg:gap-4">
          {PROCESS.map((step, i) => {
            const Icon = ICONS[i];
            const launch = i === LAUNCH;
            return (
              <Reveal as="li" key={step.title} index={i % 3} className={`flex ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <div className={`step-card ${launch ? "bg-primary text-white" : "bg-surface"}`} style={iconTone(i + 1)}>
                  <span aria-hidden="true" className="flex items-start justify-between">
                    <span className={`icon-tile h-14 w-14 rounded-[18px] ${launch ? "is-solid" : ""}`}>
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <span className="step-num">{i + 1}</span>
                  </span>
                  <div className="mt-auto pt-12">
                    <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
                    <p className={`mt-2 max-w-md leading-relaxed ${launch ? "text-white/85" : "text-white/70"}`}>{step.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
