import portfolioDocument from "./portfolioDocument";
import "./App.css";

/** React entry point for the original, self-contained portfolio document. */
function App() {
  return (
    <main className="portfolio-host">
      <iframe
        className="portfolio-frame"
        title="Portfolio de Nicoll Díaz Rendón"
        srcDoc={portfolioDocument}
      />
    </main>
  );
}

export default App;
