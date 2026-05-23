import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4 pb-16">
      <h1 className="text-2xl tracking-[0.5em] uppercase font-normal mb-6 text-center">
        Abstract Paintings
      </h1>
      <div className="relative w-full">
        <Image
          src="/images/home-hero.webp"
          alt="Abstract paintings by Yavniela" 
          width={1920}
          height={1080}
          priority
          className="relative w-full max-w-5xl mx-auto object-cover object-center"
        />
      </div>
      <Link
        href="/paintings"
        className="px-8 py-3 bg-[#A8C383] text-sm tracking-[0.2em] uppercase text-white font-black hover:bg-[#A8E0A9] transition-colors duration-200 mt-4 [-webkit-text-stroke:0.5px_white]"
      >
        Explore the Collection
      </Link>
    </main>
  );
}