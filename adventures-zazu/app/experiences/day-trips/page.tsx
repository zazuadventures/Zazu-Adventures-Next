import Container from "@/components/ui/Container";
import ExperienceCategoryNav from "@/components/experiences/ExperienceCategoryNav";
import PageHero from "@/components/ui/PageHero";
import PaginatedExperienceGrid from "@/components/experiences/PaginatedExperienceGrid";
import { getExperiencesByCategory } from "@/lib/experiences";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata({
  title: "Day Trips",
  description:
    "Explore full-day safaris, Chobe excursions and cross-border day trips from Victoria Falls.",
  canonical: "/experiences/day-trips",
  image: "/images/experiences/experience-day-trips-hero.webp",
});

type DayTripsPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function DayTripsPage({
  searchParams,
}: DayTripsPageProps) {
  const experiences = getExperiencesByCategory("day-trip");
  const { page } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Day Trips"
        description="Explore full-day safari and cross-border experiences from Victoria Falls."
        image="/images/experiences/experience-day-trips-hero.webp"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <ExperienceCategoryNav activeHref="/experiences/day-trips" />
          <div className="mt-12">
            <PaginatedExperienceGrid
              experiences={experiences}
              page={page}
              basePath="/experiences/day-trips"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
