import Container from "@/components/ui/Container";
import ExperienceCategoryNav from "@/components/experiences/ExperienceCategoryNav";
import PaginatedExperienceGrid from "@/components/experiences/PaginatedExperienceGrid";
import PageHero from "@/components/ui/PageHero";
import { getExperiencesByCategory } from "@/lib/experiences";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata({
  title: "Multi-Day Trips",
  description: "Discover immersive multi-day journeys across Southern Africa.",
  canonical: "/experiences/multi-day-trips",
  image: "/images/experiences/experience-multi-day-trips-hero.webp",
});

type MultiDayTripsPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function MultiDayTripsPage({
  searchParams,
}: MultiDayTripsPageProps) {
  const experiences = getExperiencesByCategory("multi-day-trip");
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
