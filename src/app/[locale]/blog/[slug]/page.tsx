import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { Clock, User, Calendar, ArrowLeft } from "lucide-react";

// Placeholder — will be replaced by Sanity CMS data
const SAMPLE_POST = {
  title: "Best Time to Visit Vietnam: A Month-by-Month Guide",
  category: "Vietnam Guide",
  author: "Nancy Nguyen",
  date: "December 15, 2025",
  readTime: "8 min read",
  image:
    "https://images.unsplash.com/photo-1528127269322-539801943592?w=1600&q=80",
  content: [
    "Vietnam stretches over 1,600 kilometers from north to south, creating a remarkable diversity of climates and landscapes. Understanding the best time to visit each region is key to planning the perfect trip.",
    "The north of Vietnam, including Hanoi and Ha Long Bay, experiences four distinct seasons. The best time to visit is from October to December when the weather is cool and dry, with clear skies perfect for cruising Ha Long Bay or trekking in Sapa.",
    "Central Vietnam, home to Hue and Hoi An, is best visited from February to May. This period offers warm temperatures and minimal rainfall, ideal for exploring the imperial citadel and the ancient town's lantern-lit streets.",
    "Southern Vietnam, including Ho Chi Minh City and the Mekong Delta, has a tropical climate with two seasons. The dry season from December to April is the most pleasant time to visit, with sunshine and low humidity.",
    "For the adventurous, the shoulder months of September and October can be rewarding — fewer tourists, lush green landscapes, and the possibility of experiencing local festivals like the Mid-Autumn Festival.",
  ],
};

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${SAMPLE_POST.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-36 sm:px-6 lg:px-8">
          <span className="rounded-full bg-brand-amber px-3 py-1 font-ui text-xs font-bold text-brand-navy">
            {SAMPLE_POST.category}
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-white sm:text-4xl">
            {SAMPLE_POST.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-white/70">
            <span className="flex items-center gap-1 font-ui text-sm">
              <User className="h-4 w-4" />
              {SAMPLE_POST.author}
            </span>
            <span className="flex items-center gap-1 font-ui text-sm">
              <Calendar className="h-4 w-4" />
              {SAMPLE_POST.date}
            </span>
            <span className="flex items-center gap-1 font-ui text-sm">
              <Clock className="h-4 w-4" />
              {SAMPLE_POST.readTime}
            </span>
          </div>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Blog", href: "/blog" },
            { label: SAMPLE_POST.title, href: `/blog/${slug}` },
          ]}
        />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl">
          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            {SAMPLE_POST.content.map((paragraph, i) => (
              <p
                key={i}
                className="font-body text-body leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </article>

          {/* Note */}
          <div className="mt-12 rounded-xl bg-brand-mint p-6">
            <p className="font-body text-sm text-muted">
              <strong className="text-brand-primary">Note:</strong> This is
              sample content for development. Full blog posts will be managed
              through our Sanity CMS, allowing the team to publish rich,
              multimedia articles with ease.
            </p>
          </div>

          {/* Back to Blog */}
          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-ui text-sm font-semibold text-brand-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
