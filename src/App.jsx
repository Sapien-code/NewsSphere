
import { useEffect, useState } from "react";
import "./App.css";

const categories = [
  "All",
  "India",
  "World",
  "Technology",
  "Business",
  "Sports",
  "Entertainment",
];

const categoryMap = {
  India: "india",
  World: "world",
  Technology: "technology",
  Business: "business",
  Sports: "sports",
  Entertainment: "entertainment",
};

function formatDate(date) {
  if (!date) return "Latest news";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      setLoading(true);
      setError("");

      try {
        const sections =
          activeCategory === "All"
            ? ["india", "world"]
            : [categoryMap[activeCategory]];

        const responses = await Promise.all(
          sections.map(async (section) => {
            const response = await fetch(
              `/api/news?section=${section}`,
              { signal: controller.signal }
            );

            if (!response.ok) {
              const result = await response.json();
              throw new Error(result.error || "Could not load news.");
            }

            return {
              section,
              data: await response.json(),
            };
          })
        );

        const combinedArticles = responses.flatMap(
          ({ section, data }) =>
            (data.articles || []).map((article) => ({
              ...article,
              category:
                section === "india"
                  ? "INDIA"
                  : section.toUpperCase(),
              sourceName: article.source?.name || "News source",
            }))
        );

        setArticles(combinedArticles);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setArticles([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadNews();

    return () => controller.abort();
  }, [activeCategory]);

  const filteredArticles = articles.filter((article) => {
    const text = (
      article.title +
      " " +
      (article.description || "") +
      " " +
      article.sourceName
    ).toLowerCase();

    return text.includes(search.toLowerCase());
  });

  const toggleSaved = (url) => {
    setSaved((previous) =>
      previous.includes(url)
        ? previous.filter((item) => item !== url)
        : [...previous, url]
    );
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">N</span>
          <span>
            NEWS<span className="brand-light">SPHERE</span>
          </span>
        </div>

        <div className="top-actions">
          <input
            className="search"
            placeholder="Search stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <div className="date-strip">
        <span>THE DAILY NEWS DESK</span>
        <span>INDIA & THE WORLD</span>
        <span>INDEPENDENT. INFORMATIVE. INSTANT.</span>
      </div>

      <nav className="navigation">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">
              YOUR WORLD. YOUR NEWS. ONE PLACE.
            </p>
            <h1>
              Stories that
              <br />
              matter today.
            </h1>
            <p className="welcome-text">
              Stay informed with the latest stories from India
              and around the world.
            </p>
          </div>
          <div className="welcome-mark">NS.</div>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EDITOR'S SELECTION</p>
            <h2>
              {activeCategory === "All"
                ? "Latest Headlines"
                : activeCategory + " News"}
            </h2>
          </div>
          <span className="section-note">
            NEWS FROM AROUND THE WORLD
          </span>
        </div>

        {loading && (
          <div className="empty-state">
            <h3>Loading the latest headlines...</h3>
            <p>Please wait while we fetch the news.</p>
          </div>
        )}

        {!loading && error && (
          <div className="empty-state">
            <h3>Unable to load news</h3>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {filteredArticles.length > 0 ? (
              <section className="article-grid">
                {filteredArticles.map((article, index) => (
                  <article
                    className={
                      index === 0 && !search
                        ? "article-card featured"
                        : "article-card"
                    }
                    key={article.url}
                  >
                    <div className="image-wrap">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                      />
                      <span className="category-tag">
                        {article.category}
                      </span>
                    </div>

                    <div className="article-content">
                      <p className="article-time">
                        {formatDate(article.publishedAt)}
                      </p>

                      <h3>{article.title}</h3>

                      <p className="article-description">
                        {article.description ||
                          "Read the full story from the original publisher."}
                      </p>

                      <div className="article-footer">
                        <span>{article.sourceName}</span>

                        <button
                          className="save-button"
                          onClick={() => toggleSaved(article.url)}
                        >
                          {saved.includes(article.url)
                            ? "♥ Saved"
                            : "♡ Save"}
                        </button>
                      </div>

                      <a
                        className="read-link"
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Read full story ↗
                      </a>
                    </div>
                  </article>
                ))}
              </section>
            ) : (
              <div className="empty-state">
                <h3>No stories found</h3>
                <p>Try another search or category.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}

        <section className="newsletter">
          <p className="eyebrow">THE DAILY BRIEFING</p>
          <h2>Stay curious. Stay informed.</h2>
          <p>
            One destination for the stories that shape our world.
          </p>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          NEWS<span className="brand-light">SPHERE</span>
        </div>
        <p>Bringing the world closer, one story at a time.</p>
        <p className="copyright">
          © 2026 NewsSphere · Independent News Aggregator
        </p>
      </footer>
    </div>
  );
}

export default App;
