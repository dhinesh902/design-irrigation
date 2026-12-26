import { siteConfig } from "@/config/site";
import {
  getFeaturedProducts,
  products,
  productCategories,
} from "@/data/products";
import { solutions } from "@/data/solutions";
import { AnimatedCounter, Reveal } from "@/components/ui/MotionPrimitives";

interface StatCard {
  label: string;
  value: number;
  suffix: string;
  caption: string;
}

export function StatisticsSection() {
  const { customAchievements } = siteConfig;

  const stats: StatCard[] = [
    customAchievements.yearsOfExperience !== null
      ? {
          label: "Years of Experience",
          value: customAchievements.yearsOfExperience,
          suffix: "+",
          caption: "Industry engineering presence",
        }
      : {
          label: "Product Categories",
          value: productCategories.length,
          suffix: "",
          caption: "From pumps & filters to smart sensors",
        },
    customAchievements.projectsCompleted !== null
      ? {
          label: "Projects Completed",
          value: customAchievements.projectsCompleted,
          suffix: "+",
          caption: "Agricultural & landscape installations",
        }
      : {
          label: "Solution Systems",
          value: solutions.length,
          suffix: "",
          caption: "Integrated field & turf architectures",
        },
    {
      label: "Products Available",
      value: products.length,
      suffix: "+",
      caption: "Configurable core irrigation models",
    },
    customAchievements.customersServed !== null
      ? {
          label: "Customers Served",
          value: customAchievements.customersServed,
          suffix: "+",
          caption: "Farms, facilities & landscapes",
        }
      : {
          label: "Featured Series",
          value: getFeaturedProducts().length,
          suffix: "",
          caption: "Flagship lines across all categories",
        },
  ];

  return (
    <section className="bg-[#F2F7FA] py-16 lg:py-20 border-b border-[#CBE3F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06}>
              <div className="relative overflow-hidden rounded-lg border border-[#CBE3F2] border-t-[3px] border-t-[#0076B6] bg-white p-7 text-center shadow-[0_8px_24px_rgba(38,97,156,0.05)] transition-transform duration-200 hover:-translate-y-0.5">
                <p className="font-heading text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <h3 className="mt-2.5 font-heading text-base font-bold text-[#0F172A]">
                  {stat.label}
                </h3>
                <p className="mt-1 text-xs text-[#0F172A]">{stat.caption}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
