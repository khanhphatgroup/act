type DestinationHeroProps = {
  title: string;
  description?: string;
  tourCount?: number;
  image?: string;
};

export function DestinationHero({
  title,
  description,
  tourCount,
  image,
}: DestinationHeroProps) {
  return (
    <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-brand-primary">
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        </>
      )}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
        <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
          {tourCount !== undefined ? `${tourCount} Tours Available` : "Explore Tours"}
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
