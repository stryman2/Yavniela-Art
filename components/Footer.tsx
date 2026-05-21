export default function Footer() {
  return (
    <footer className="py-10 text-center">
      <ul className="flex justify-center gap-8 list-none">
        {[
          { label: "Instagram", href: "https://www.instagram.com" },
          { label: "Pinterest", href: "https://www.pinterest.com" },
        ].map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="italic text-xs tracking-widest opacity-40 hover:opacity-80 transition-opacity duration-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
