import Image from "next/image";

const PHOTOS = [
  {
    src: "/images/family-home.jpg",
    alt: "A father works on a laptop while his son plays on the rug in a living room decorated for Eid",
    caption: "A home for your family to grow in",
    position: "object-[50%_62%]",
  },
  {
    src: "/images/keys.jpg",
    alt: "A hand holding house keys in front of an entrance",
    caption: "Keys in hand, conscience clear",
    position: "object-center",
  },
] as const;

export function HomeGallery() {
  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-emerald">
          A home you can be at peace in
        </h2>
        <p className="mt-3 text-ink/70">
          The goal is simple: a front door that is yours, bought in a way you
          can stand behind.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {PHOTOS.map((p) => (
          <figure
            key={p.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-soft"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className={`object-cover ${p.position} transition duration-500 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 p-6 font-serif text-lg font-bold text-white">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
