import { useEffect, useRef } from "react";
import "./App.css";

/** React entry point for the portfolio document served from public. */
function App() {
  const hostRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    const updateViewportHeight = () => {
      const height = viewport?.height ?? window.innerHeight;
      hostRef.current?.style.setProperty("--visual-viewport-height", `${height}px`);
    };

    updateViewportHeight();
    viewport?.addEventListener("resize", updateViewportHeight);
    window.addEventListener("resize", updateViewportHeight);
    return () => {
      viewport?.removeEventListener("resize", updateViewportHeight);
      window.removeEventListener("resize", updateViewportHeight);
    };
  }, []);

  return (
    <main ref={hostRef} className="portfolio-host">
      <iframe
        className="portfolio-frame"
        title="Portfolio de Nicoll Diaz Rendon"
        src={import.meta.env.BASE_URL + "portfolio/index.html"}
      />
    </main>
  );
}

export default App;