import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-gold/20 blur-3xl"
      />
      <div className="container-page relative grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald shadow-soft">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Free community for American Muslim homebuyers
          </span>
          <h1 className="mt-6 font-serif text-4xl font-extrabold leading-[1.1] tracking-tight text-emerald sm:text-5xl lg:text-6xl">
            Own your home without riba.
            <span className="block text-emerald-light">The halal way, done right.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            You have been told to choose between a mortgage full of interest and
            renting forever. There is a third way. This community teaches
            American Muslims how to structure owner financing correctly, so the
            deal is halal and the paperwork holds up, led by an Imam who is
            also a real estate investor.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup" className="btn-primary">
              Join the community (free)
            </Link>
            <a href="#how-it-works" className="btn-secondary">
              See how it works
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/hero-home.jpg"
              alt="A welcoming two-story family home with a covered porch"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/50 via-transparent to-transparent" />
          </div>
          <figure className="relative -mt-14 ml-4 mr-4 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-lift backdrop-blur sm:absolute sm:-bottom-6 sm:-left-6 sm:right-auto sm:mt-0 sm:ml-0 sm:max-w-xs">
            <blockquote className="font-serif text-sm font-semibold leading-snug text-emerald">
              &ldquo;Every family deserves a path to owning a home that does
              not ask them to compromise their Deen to get there.&rdquo;
            </blockquote>
            <figcaption className="mt-2 text-xs text-ink/60">
              Imam Adil, founder
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
