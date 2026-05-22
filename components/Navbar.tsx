import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
<header className="pt-10 pb-6 text-center">
      <Link href="/" className="inline-block mb-5">
        <Image
          src="/images/signature.png"
          alt="Yavniela Gross Signature"
          width={170}
          height={57}
          className="w-[170px] h-auto max-w-full"
        />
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
