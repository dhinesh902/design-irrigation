import {
  Cpu,
  Droplets,
  ShieldCheck,
  Award,
  Headphones,
  Leaf,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const advantages = [
  {
    title: "Innovative Irrigation Technology",
    description:
      "Weather-adaptive controllers, pressure-compensating emitters, and wireless field telemetry built for precision water scheduling.",
    icon: Cpu,
  },
  {
    title: "Efficient Water Management",
    description:
      "Hydraulic zoning and low-precipitation nozzles minimize runoff, evaporation, and pumping energy across every zone.",
    icon: Droplets,
  },
  {
    title: "Reliable Products",
    description:
      "Engineered components from intake filtration and booster pumps to valves and sprinklers built for steady field performance.",
    icon: ShieldCheck,
  },
  {
    title: "Quality and Durability",
    description:
      "UV-stabilized polymers, stainless risers, and corrosion-resistant internal trims withstand demanding outdoor climates.",
    icon: Award,
  },
  {
    title: "Expert Technical Support",
    description:
      "Dedicated hydraulic sizing assistance, product selection guidance, and responsive after-sales engineering consultation.",
    icon: Headphones,
  },
  {
    title: "Sustainable Solutions",
    description:
      "Every system is designed around long-term water conservation, protecting aquifers and maximizing moisture productivity.",
    icon: Leaf,
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Design Irrigation"
          title="Engineering Dependability Meets Water Stewardship"
          description="We design cohesive irrigation ecosystems that help growers, landscape architects, and facility operators achieve consistent performance with responsible water use."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-[#E2EBE2] bg-[#F5F8F5]/60 p-7 transition-colors hover:border-[#22A447]/50 hover:bg-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#14532D] text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#14532D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
