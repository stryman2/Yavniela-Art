import Image from "next/image";

const bio = [
  "Yavniela Gross is an Israeli painter who completed her painting studies at the Kibbutz Artists Workshop between 1998 and 2001. She later studied classical painting with Noam Holdenberger, and today she continues to develop her art in the master classes of painter Bruria Hassner."
];

const exhibitions: { year: number; text: string }[] = [
  { year: 2023, text: 'Israeli Art Exhibition — Vilnius, Lithuania' },
  { year: 2023, text: 'Israeli Art Exhibition — L Art Pour La Vie, Paris, France' },
  { year: 2018, text: 'Israeli Art Exhibition — Williamsburg & Richmond, Virginia, U.S.A' },
  { year: 2016, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2015, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2014, text: "Israeli Art Exhibition — Shanghai, China" },
  { year: 2014, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2013, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2012, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2011, text: 'Group Exhibition "Matter of colour" — Hanger 2 at Jaffa Harbor, Tel Aviv' },
  { year: 2010, text: "Group Exhibition — Habima Theater, Tel Aviv" },
  { year: 2008, text: "Group Exhibition — Yahalom Theater, Ramat Gan" },
  { year: 2006, text: "Solo Exhibition — Tillies of Brooklyn, New York, U.S.A" },
  { year: 2006, text: "Group Exhibition — Sharet House, Givatayim" },
  { year: 2005, text: "Group Exhibition — Sharet House, Givatayim" },
  { year: 2005, text: "Group Exhibition — the Workers Council of Givatayim" },
  { year: 2005, text: 'Solo Exhibition "Colors" — Kotar Pais, Kiryat Ono' },
  { year: 2003, text: "Group Exhibition — the Workers Council of Givatayim" },
  { year: 2003, text: "Solo Exhibition — The Workers Council of Givatayim" },
  { year: 2003, text: 'Solo Exhibition "Works" — Kotar Pais House, Rehovot' },
  { year: 2002, text: "Group Exhibition — The Workers Council of Givatayim" },
  { year: 2002, text: "Solo Exhibition — The Workers Council of Givatayim" },
];

export default function AboutPage() {
  return (
    <main className="flex-1 px-6 py-16 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left: text */}
        <div>
          {/* Bio */}
          <section className="mb-14">
            <h2 className="text-sm tracking-[0.2em] uppercase text-black mb-6">
              Biography
            </h2>
            <ul className="space-y-3">
              {bio.map((line) => (  
                <li key={line} className="text-lg font-medium leading-relaxed text-black ">
                  {line}
                </li>
              ))}
            </ul>
          </section>

          {/* Exhibitions */}
          <section>
            <h2 className="text-sm tracking-[0.2em] uppercase text-stone-800 mb-6">
              Exhibitions
            </h2>
            <ul className="space-y-3">
              {exhibitions.map((ex, i) => (
                <li key={i} className="grid grid-cols-[3.5rem_1fr] gap-4 text-base font-medium leading-relaxed">
                  <span className="text-stone-900 tabular-nums text-lg font-bold">{ex.year}</span>
                  <span>{ex.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right: image */}
        <div className="relative w-3/4 max-w-sm mx-auto aspect-[3/4] md:sticky md:top-24">          <Image
            src="/images/artist.webp"
            alt="Yavniela"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

      </div>
    </main>
  );
}
