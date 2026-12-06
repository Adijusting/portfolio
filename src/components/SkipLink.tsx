/**
 * First focusable element on the page. The click is intercepted because the app
 * uses HashRouter: following "#main" would be read as a route change.
 */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="skip-link"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main");
        if (!main) return;
        main.focus();
        main.scrollIntoView({ block: "start" });
      }}
    >
      Skip to content
    </a>
  );
}
