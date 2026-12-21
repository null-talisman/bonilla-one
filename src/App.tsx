import { Fragment } from "react";
import { useRoute } from "./lib/route";
import { EMAIL, LINKS } from "./content";
import { Home } from "./pages/Home";
import { Resume } from "./pages/Resume";
import { Coaching } from "./pages/Coaching";
import { Wssop } from "./pages/Wssop";
import { Sprite } from "./components/Sprite";

const NAV = [
  { href: "#/", label: "Home", section: "" },
  { href: "#/resume", label: "Resume", section: "resume" },
  { href: "#/coaching", label: "Coaching", section: "coaching" },
  { href: "#/wssop", label: "WSSOP", section: "wssop" },
];

function Page({ route }: { route: string }) {
  if (route === "resume") {
    return <Resume />;
  }
  if (route === "coaching") {
    return <Coaching />;
  }
  if (route === "wssop") {
    return <Wssop />;
  }
  return <Home />;
}

export default function App() {
  const route = useRoute();
  const section = route.split("/")[0];
  const active = NAV.some((item) => item.section === section) ? section : "";

  return (
    <div className="page">
      <nav className="topbar" aria-label="Site">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={item.section === active ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <header className="masthead">
        <h1>Hello, I'm Tyler.</h1>
        <Sprite />
        <p className="tagline">Coach, Engineer, Musician, and Uncle.</p>
      </header>
      <main>
        <Page route={route} />
      </main>
      <footer className="colophon">
        <nav className="contact" aria-label="Contact">
          <a href={`mailto:${EMAIL}`}>Email Me</a>
          {LINKS.map((link) => (
            <Fragment key={link.url}>
              <span aria-hidden="true">|</span>
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </Fragment>
          ))}
        </nav>
        <p>Built and maintained by Tyler Bonilla</p>
      </footer>
    </div>
  );
}
