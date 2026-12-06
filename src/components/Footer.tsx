import { links, footer } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-site flex flex-wrap items-center justify-between gap-3 py-4">
        <p className="text-[0.95rem] font-bold uppercase tracking-[0.16em] text-dim">{footer.line}</p>
        <div className="flex items-center gap-4 text-[0.95rem] font-bold uppercase tracking-[0.12em]">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aditya Deshpande on GitHub"
            className="footer-link"
          >
            [gh]
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aditya Deshpande on LinkedIn"
            className="footer-link"
          >
            [in]
          </a>
        </div>
      </div>
    </footer>
  );
}
