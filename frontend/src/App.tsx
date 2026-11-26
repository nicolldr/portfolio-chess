import { useEffect, useRef } from "react";
import portfolioDocument from "./portfolioDocument";
import "./App.css";

/** React entry point for the original, self-contained portfolio document. */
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
        title="Portfolio de Nicoll Díaz Rendón"
        srcDoc={portfolioDocument}
      />
    </main>
  );
}

export default App;
