import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Mail } from "lucide-react";

const TEAM_MEMBERS = [
  {
    name: "Nancy — Nguyen Thi Thu Phuong",
    role: "Founder & General Manager",
    bio: "Studied economics at the National Economics University in Hanoi and entered the tourism industry in 2009 as an operator and sales executive. After 6+ years mastering operations and MICE coordination, Nancy founded Asia Creative Travel with the philosophy: \"Life is a journey — not the destination but the experience.\" Her mission is to create meaningful itineraries that forge lasting memories for every traveler.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    name: "Daisy — Nguyen Thi Ngan",
    role: "CEO / Operations Director",
    bio: "Graduated from the Banking Academy with a finance degree. Progressed through various financial and office management positions before overseeing daily tour coordination at ACT. Lives by three principles: Put one's feet up, Go the extra mile, and Try to take advantage of every opportunity.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
  },
  {
    name: "Vivian — Bui Van Anh",
    role: "Operations Manager",
    bio: "Manages all ground operations ensuring every client's holiday runs smoothly from start to finish. Known for her realistic approach and great sense of humor. Motto: \"Don't be a tourist, Be a Traveler.\"",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "David — Truong Hoang Hieu",
    role: "Marketing Manager",
    bio: "Graduated from Hanoi Architectural University and brings a well-rounded marketing background across various industries. Drives the creative direction and brand visibility of Asia Creative Travel across all channels.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
  {
    name: "Sanjeev Kumar Sanju",
    role: "Director of Sales — India",
    bio: "Handles Prime Geo Leisurecorp operations and leads our India market presence. Offers tailored tour packages for FITs and groups across Indochina, operating exclusively in the B2B market to serve Indian travel agents and operators.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
  {
    name: "Retno Suratri",
    role: "Director of Sales — Indonesia",
    bio: "Holds a Tourism Management degree and leads our Indonesian market operations from Jakarta. A strong advocate for eco-friendly and cultural tourism initiatives, Retno promotes responsible tourism practices in everything she does.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
  },
  {
    name: "Jenny — Hong Hoa",
    role: "Director of Sales",
    bio: "Graduated from the Foreign Trade University and Hanoi Foreign Language University. Brings extensive experience in business development to ACT, forging strong partnerships and expanding our global network of travel partners.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80",
  },
  {
    name: "Sue — Ngo Thi Anh Tu",
    role: "Sales Manager",
    bio: "Specializes in crafting unique travel experiences with a deep understanding of Vietnam's cultural and natural landscapes. Sue ensures every client receives personalized attention and an itinerary that exceeds expectations.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Young, Dynamic & Passionate
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Our Management Board
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            The people behind every journey — a team of travel experts, creative
            minds, and local specialists across Vietnam, India, and Indonesia.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Our Story", href: "/about" },
            { label: "Management Board", href: "/about/team" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        {/* Team Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="group rounded-2xl border border-border bg-white p-6 transition-all hover:shadow-lg"
            >
              <div className="mx-auto h-28 w-28 overflow-hidden rounded-full">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 className="mt-4 text-center font-heading text-lg font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-center font-ui text-xs font-semibold uppercase tracking-wider text-brand-amber">
                {member.role}
              </p>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Join Us CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary">
            Want to Join Our Team?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            We&apos;re always looking for passionate people who love travel and
            want to make a difference in the tourism industry.
          </p>
          <a
            href="mailto:info@asiacreativetravel.com"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-ui text-sm font-bold text-white hover:brightness-110"
          >
            <Mail className="h-4 w-4" />
            info@asiacreativetravel.com
          </a>
        </div>
      </Container>
    </>
  );
}
