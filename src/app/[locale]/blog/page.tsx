import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { Clock, User, ArrowRight } from "lucide-react";

const SAMPLE_POSTS = [
  {
    slug: "best-time-to-visit-vietnam",
    title: "Best Time to Visit Vietnam: A Month-by-Month Guide",
    excerpt:
      "Vietnam's climate varies dramatically from north to south. Discover the ideal time to visit each region for the best weather, festivals, and travel experiences.",
    category: "Vietnam Guide",
    author: "Nancy Nguyen",
    date: "2025-12-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&q=80",
  },
  {
    slug: "top-10-vietnamese-dishes",
    title: "Top 10 Vietnamese Dishes Every Traveler Must Try",
    excerpt:
      "From pho and banh mi to hidden street food gems — a culinary journey through Vietnam's most iconic flavors, curated by our local food experts.",
    category: "Food",
    author: "Vivian Bui",
    date: "2025-11-28",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80",
  },
  {
    slug: "angkor-wat-sunrise-guide",
    title: "Angkor Wat Sunrise: The Complete Planning Guide",
    excerpt:
      "Everything you need to know about experiencing the legendary sunrise at Angkor Wat — from the best spots to timing, tickets, and photography tips.",
    category: "Destinations",
    author: "David Truong",
    date: "2025-11-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=600&q=80",
  },
  {
    slug: "responsible-travel-tips-southeast-asia",
    title: "How to Be a Responsible Traveler in Southeast Asia",
    excerpt:
      "Practical tips on respecting local cultures, protecting the environment, and supporting communities while traveling through Vietnam, Cambodia, and Laos.",
    category: "Sustainable Travel",
    author: "Nancy Nguyen",
    date: "2025-10-20",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=600&q=80",
  },
  {
    slug: "ha-long-bay-cruise-comparison",
    title: "Ha Long Bay Cruises: Budget vs. Luxury — Which Is Right for You?",
    excerpt:
      "A detailed comparison of Ha Long Bay cruise options, from budget junk boats to luxury floating hotels, to help you choose the perfect experience.",
    category: "Travel Experience",
    author: "Sue Ngo",
    date: "2025-10-05",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=600&q=80",
  },
  {
    slug: "luang-prabang-hidden-gems",
    title: "Luang Prabang Beyond the Temples: 5 Hidden Gems",
    excerpt:
      "While the temples are magnificent, Luang Prabang has so much more to offer. Discover our local team's favorite off-the-beaten-path experiences.",
    category: "Destinations",
    author: "Jenny Hong",
    date: "2025-09-18",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1557750255-c76072572add?w=600&q=80",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Insights & Inspiration
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Travel Blog
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Stories, guides, and local tips from our team of travel experts
            across Vietnam, Cambodia, and Laos.
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
      </Container>

      <Container className="pb-20">
        {/* Blog Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="rounded-full bg-brand-mint px-3 py-1 font-ui text-xs font-semibold text-brand-primary">
                  {post.category}
                </span>
                <h2 className="mt-3 font-heading text-lg font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-brand-primary">
                  {post.title}
                </h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-3 text-muted">
                    <span className="flex items-center gap-1 font-ui text-xs">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1 font-ui text-xs">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-brand-primary opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
