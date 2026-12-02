import Container from "@/components/ui/Container";
import ExperienceCategoryNav from "@/components/experiences/ExperienceCategoryNav";
import PaginatedExperienceGrid from "@/components/experiences/PaginatedExperienceGrid";
import PageHero from "@/components/ui/PageHero";
import { getExperiencesByCategory } from "@/lib/experiences";
import { getPageMetadata } from "@/lib/seo";
import type { Experience } from "@/types";

export const metadata = getPageMetadata({
  title: "Multi-Day Trips",
  description: "Discover immersive multi-day journeys across Southern Africa.",
  canonical: "/experiences/multi-day-trips",
  image: "/images/experiences/experience-multi-day-trips-hero.webp",
});

type MultiDayTripsPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function includesVictoriaFalls(experience: Experience): boolean {
  const itineraryDetails = experience.itinerary.flatMap((day) => [
    day.title,
    day.location ?? "",
    ...day.activities.map((activity) => activity.description),
  ]);
  const searchableText = [
    experience.title,
    experience.destination,
    experience.destinationSlug,
    ...itineraryDetails,
  ]
    .join(" ")
    .toLowerCase()
    .replace(/[-/]/g, " ");

  return searchableText.includes("victoria falls");
}

export default async function MultiDayTripsPage({
  searchParams,
}: MultiDayTripsPageProps) {
  const experiences = getExperiencesByCategory("multi-day-trip").sort(
    (first, second) => {
      const fallsPriority =
        Number(includesVictoriaFalls(second)) -
        Number(includesVictoriaFalls(first));

      if (fallsPriority !== 0) {
        return fallsPriority;
      }

      return Number(Boolean(second.featured)) - Number(Boolean(first.featured));
    },
  );
  const { page } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Multi-Day Trips"
        description="Discover immersive multi-day journeys across Southern Africa."
        image="/images/experiences/experience-multi-day-trips-hero.webp"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <ExperienceCategoryNav activeHref="/experiences/multi-day-trips" />
          <div className="mt-12">
            <PaginatedExperienceGrid
              experiences={experiences}
              page={page}
              basePath="/experiences/multi-day-trips"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
