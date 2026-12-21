import { useEffect, useState } from "react";

function current(): string {
  return window.location.hash.replace(/^#\/?/, "");
}

/** Hash routing keeps every page reachable on GitHub Pages without a 404 fallback. */
export function useRoute(): string {
  const [route, setRoute] = useState(current);

  useEffect(() => {
    const onChange = () => {
      setRoute(current());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
