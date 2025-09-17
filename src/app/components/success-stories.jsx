import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";

const successStories = [
  {
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    role: "CEO",
    story:
      "This solution transformed our business operations completely. We saw 300% growth in just 6 months.",
    img: "https://avatar.vercel.sh/sarah",
  },
  {
    name: "Michael Chen",
    company: "Digital Solutions",
    role: "CTO",
    story:
      "The implementation was seamless and the results exceeded our expectations. Highly recommended!",
    img: "https://avatar.vercel.sh/michael",
  },
  {
    name: "Emily Rodriguez",
    company: "Growth Labs",
    role: "Founder",
    story:
      "We couldn't have achieved this level of success without this incredible platform.",
    img: "https://avatar.vercel.sh/emily",
  },
  {
    name: "David Kim",
    company: "Innovation Hub",
    role: "Director",
    story:
      "The ROI was immediate and substantial. This is exactly what we needed to scale.",
    img: "https://avatar.vercel.sh/david",
  },
  {
    name: "Lisa Thompson",
    company: "Future Corp",
    role: "VP of Operations",
    story:
      "Outstanding support and even better results. Our team productivity increased by 250%.",
    img: "https://avatar.vercel.sh/lisa",
  },
  {
    name: "Alex Martinez",
    company: "NextGen Solutions",
    role: "Co-founder",
    story:
      "This platform gave us the competitive edge we needed. Absolutely game-changing!",
    img: "https://avatar.vercel.sh/alex",
  },
];

const firstRow = successStories.slice(0, successStories.length / 2);
const secondRow = successStories.slice(successStories.length / 2);

const SuccessCard = ({ img, name, company, role, story }) => {
  return (
    <figure
      className={cn(
        "relative h-full w-80 cursor-pointer overflow-hidden rounded-xl border p-6",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-3 mb-4">
        <img
          className="rounded-full"
          width="48"
          height="48"
          alt=""
          src={img || "/placeholder.svg"}
        />
        <div className="flex flex-col">
          <figcaption className="text-base font-semibold dark:text-white">
            {name}
          </figcaption>
          <p className="text-sm font-medium text-muted-foreground">{role}</p>
          <p className="text-xs font-medium text-muted-foreground">{company}</p>
        </div>
      </div>
      <blockquote className="text-sm leading-relaxed text-foreground">
        "{story}"
      </blockquote>
    </figure>
  );
};

function SuccessStories() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-12">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground mb-2">
          Success Stories
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover how our clients have transformed their businesses and
          achieved remarkable results
        </p>
      </div>

      <Marquee pauseOnHover className="[--duration:20s] mb-4">
        {firstRow.map((story) => (
          <SuccessCard key={story.name} {...story} />
        ))}
      </Marquee>

      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((story) => (
          <SuccessCard key={story.name} {...story} />
        ))}
      </Marquee>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}

export default SuccessStories;
