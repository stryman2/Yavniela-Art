import Link from "next/link";

export default function Navbar() {
  return (
    <header className="pt-10 pb-6 text-center">
      <Link href="/" className="inline-block mb-5">
        <h1 className="text-2xl tracking-[0.3em] uppercase font-normal">
          Yavniela Gross
        </h1>
      </Link>
      <nav>
        <ul className="flex justify-center gap-10 list-none">
          {[
            { label: "Home", href: "/" },
            { label: "Paintings", href: "/paintings" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="italic text-base tracking-widest hover:opacity-50 transition-opacity duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
