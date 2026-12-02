import Container from "./Container";

type ListingKind =
  | "experience"
  | "article"
  | "destination"
  | "testimonial"
  | "service";

type DetailKind = "article" | "experience" | "service";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`rounded bg-surface-soft ${className}`} />;
}

function ListingCardSkeleton({ kind }: { kind: ListingKind }) {
  if (kind === "testimonial") {
    return (
      <div className="min-h-64 rounded-[1.25rem] border border-primary/10 p-5">
        <div className="flex items-center gap-4 border-b border-primary/10 pb-4">
          <SkeletonBar className="size-14 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <SkeletonBar className="h-4 w-2/3" />
            <SkeletonBar className="h-3 w-1/3" />
          </div>
        </div>
        <div className="mt-5 space-y-3">
          <SkeletonBar className="h-3 w-full" />
          <SkeletonBar className="h-3 w-full" />
          <SkeletonBar className="h-3 w-5/6" />
          <SkeletonBar className="h-3 w-4/6" />
        </div>
      </div>
    );
  }

  if (kind === "service") {
    return (
      <div className="min-h-56 rounded-xs bg-primary/5 p-6 sm:p-8">
        <SkeletonBar className="size-12 rounded-full" />
        <SkeletonBar className="mt-6 h-5 w-3/5" />
        <div className="mt-4 space-y-3">
          <SkeletonBar className="h-3 w-full" />
          <SkeletonBar className="h-3 w-5/6" />
          <SkeletonBar className="h-3 w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-xs border border-border ${
        kind === "article" ? "bg-primary/5" : "bg-surface"
      }`}
    >
      <SkeletonBar
        className={`w-full ${
          kind === "article" ? "aspect-video" : "aspect-4/3"
        }`}
      />
      <div className="space-y-4 p-6 sm:p-8">
        {kind === "article" ? <SkeletonBar className="h-4 w-1/3" /> : null}
        {kind === "destination" ? <SkeletonBar className="h-3 w-1/3" /> : null}
        <SkeletonBar className="h-5 w-4/5" />
        <SkeletonBar className="h-3 w-full" />
        <SkeletonBar className="h-3 w-5/6" />
        {kind === "experience" ? (
          <div className="border-t border-border pt-4">
            <SkeletonBar className="h-4 w-2/5" />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ListingSkeleton({
  kind,
  label,
  count = 6,
}: {
  kind: ListingKind;
  label: string;
  count?: number;
}) {
  return (
    <div role="status" aria-label={`Loading ${label}`} aria-busy="true">
      <div aria-hidden="true" className="motion-safe:animate-pulse motion-reduce:animate-none">
        <div className="bg-primary/5">
          <Container className="flex min-h-105 flex-col justify-end py-16 pt-32 sm:min-h-115 sm:py-20 sm:pt-36">
            <SkeletonBar className="mb-4 h-4 w-28 bg-white/20" />
            <SkeletonBar className="h-10 w-full max-w-xl bg-white/20" />
            <SkeletonBar className="mt-5 h-4 w-full max-w-2xl bg-white/20" />
          </Container>
        </div>

        <section className="py-16 sm:py-20">
          <Container>
            {kind === "experience" ? (
              <div className="mb-12 flex flex-wrap gap-3">
                <SkeletonBar className="h-10 w-32 rounded-full" />
                <SkeletonBar className="h-10 w-24 rounded-full" />
                <SkeletonBar className="h-10 w-28 rounded-full" />
                <SkeletonBar className="h-10 w-36 rounded-full" />
              </div>
            ) : null}
            {kind === "destination" ? (
              <div className="mb-10 max-w-2xl space-y-4">
                <SkeletonBar className="h-4 w-28" />
                <SkeletonBar className="h-8 w-4/5" />
              </div>
            ) : null}
            <div
              className={`grid ${
                kind === "experience" ? "gap-4" : "gap-6"
              } md:grid-cols-2 lg:grid-cols-3`}
            >
              {Array.from({ length: count }, (_, index) => (
                <ListingCardSkeleton key={index} kind={kind} />
              ))}
            </div>
          </Container>
        </section>
      </div>
    </div>
  );
}

export function DetailSkeleton({
  kind,
  label,
}: {
  kind: DetailKind;
  label: string;
}) {
  return (
    <div role="status" aria-label={`Loading ${label}`} aria-busy="true">
      <div aria-hidden="true" className="motion-safe:animate-pulse motion-reduce:animate-none">
        <div
          className={`relative ${
            kind === "experience" ? "min-h-130" : "min-h-105"
          } bg-primary/5`}
        >
          <Container className="flex min-h-[inherit] flex-col justify-end py-16 pt-32 sm:py-20">
            <SkeletonBar className="mb-4 h-4 w-28 bg-white/20" />
            <SkeletonBar className="h-10 w-full max-w-2xl bg-white/20" />
            {kind !== "article" ? (
              <SkeletonBar className="mt-5 h-4 w-full max-w-2xl bg-white/20" />
            ) : null}
          </Container>
        </div>

        <section className="py-16 sm:py-20">
          <Container>
            <div
              className={
                kind === "service"
                  ? "grid gap-12 lg:grid-cols-[1fr_360px]"
                  : "max-w-3xl"
              }
            >
              <div className="space-y-7">
                <SkeletonBar className="h-6 w-2/3" />
                <SkeletonBar className="h-4 w-full" />
                <SkeletonBar className="h-4 w-full" />
                <SkeletonBar className="h-4 w-5/6" />
                {kind === "experience" ? (
                  <SkeletonBar className="mt-10 aspect-video w-full" />
                ) : null}
              </div>
              {kind === "service" ? (
                <div className="h-fit space-y-5 border border-border bg-surface-soft p-6 sm:p-8">
                  <SkeletonBar className="h-6 w-3/4" />
                  <SkeletonBar className="h-4 w-full" />
                  <SkeletonBar className="h-4 w-5/6" />
                  <SkeletonBar className="h-12 w-full rounded-full" />
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      </div>
    </div>
  );
}
